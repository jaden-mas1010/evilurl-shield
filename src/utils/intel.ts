export async function realWhois(domain: string) {
  try {
    const res = await fetch(
      `https://api.hackertarget.com/whois/?q=${domain}`
    );

    const text = await res.text();

    // detect API failure / rate limit responses
    if (
      !text ||
      text.toLowerCase().includes("error") ||
      text.toLowerCase().includes("rate limit")
    ) {
      return {
        domain,
        raw: text,
        createdDate: null,
        domainAgeDays: null,
        error: true
      };
    }

    // multi-pattern WHOIS parsing
    const patterns = [
      /Creation Date:\s*(.*)/i,
      /Created On:\s*(.*)/i,
      /Registered On:\s*(.*)/i,
      /Domain Registration Date:\s*(.*)/i,
      /Creation Time:\s*(.*)/i
    ];

    let createdDate: string | null = null;

    for (const p of patterns) {
      const match = text.match(p);
      if (match) {
        createdDate = match[1].trim();
        break;
      }
    }

    let domainAgeDays: number | null = null;

    if (createdDate) {
      const parsed = new Date(Date.parse(createdDate));

      if (!isNaN(parsed.getTime())) {
        const now = new Date();

        domainAgeDays = Math.floor(
          (now.getTime() - parsed.getTime()) / (1000 * 60 * 60 * 24)
        );
      }
    }

    return {
      domain,
      raw: text,
      createdDate,
      domainAgeDays,
      error: false
    };
  } catch (err) {
    return {
      domain,
      raw: "",
      createdDate: null,
      domainAgeDays: null,
      error: true
    };
  }
}