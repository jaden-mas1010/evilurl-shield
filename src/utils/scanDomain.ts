import { saveScan } from "./history";
import { explainThreat } from "./explainThreat";
import { toPunycode } from "./punycode";
import { realWhois } from "./intel";

type RiskFactor = {
  name: string;
  weight: number;
  triggered: boolean;
};

export async function scanDomain(domain: string) {
  const indicators: string[] = [];
  const unicodeChars: string[] = [];

  let latin = false;
  let cyrillic = false;

  // 1. Unicode detection
  for (const c of domain) {
    if (c.charCodeAt(0) > 127) {
      unicodeChars.push(`${c} (U+${c.charCodeAt(0).toString(16)})`);
    }
  }

  if (unicodeChars.length > 0) {
    indicators.push("Unicode Homograph Attack detected");
  }

  // 2. Mixed script detection
  for (const c of domain) {
    const code = c.charCodeAt(0);

    if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
      latin = true;
    }

    if (code >= 0x0400 && code <= 0x04ff) {
      cyrillic = true;
    }
  }

  if (latin && cyrillic) {
    indicators.push("Mixed Script attack detected");
  }

  // 3. Punycode detection
  let punycode = "";

  try {
    punycode = toPunycode(domain);

    if (punycode.startsWith("xn--")) {
      indicators.push("Punycode / IDN spoof detected");
    }
  } catch {
    punycode = "invalid";
    indicators.push("Invalid domain encoding");
  }

  // 4. Brand spoof detection (FIXED)
  const brands = [
    "google",
    "instagram",
    "paypal",
    "github",
    "apple",
    "amazon"
  ];

  const lower = domain.toLowerCase();

  const spoofMatch = brands.find(b => lower.includes(b));

  if (spoofMatch) {
    indicators.push(`Possible spoof of ${spoofMatch}`);
  }

  // 5. WHOIS intelligence
  const whois = await realWhois(domain);

  let domainAgeDays: number | null = null;

  if (whois.createdDate) {
    const created = new Date(Date.parse(whois.createdDate));

    if (!isNaN(created.getTime())) {
      const now = new Date();

      domainAgeDays = Math.floor(
        (now.getTime() - created.getTime()) / (1000 * 60 * 60 * 24)
      );
    }
  }

  // 6. FAANG-STYLE RISK FACTORS (IMPORTANT UPGRADE)
  const factors: RiskFactor[] = [
    {
      name: "Unicode Homograph",
      weight: 40,
      triggered: unicodeChars.length > 0
    },
    {
      name: "Mixed Script",
      weight: 30,
      triggered: latin && cyrillic
    },
    {
      name: "Punycode / IDN",
      weight: 20,
      triggered: punycode.startsWith("xn--")
    },
    {
      name: "Brand Spoof",
      weight: 20,
      triggered: !!spoofMatch
    },
    {
      name: "New Domain",
      weight: 25,
      triggered: domainAgeDays !== null && domainAgeDays < 30
    }
  ];

  const score = factors.reduce(
  (sum, f) => sum + (f.triggered ? f.weight : 0),
  0
);

let level = "LOW 🟢";
if (score >= 70) level = "HIGH 🔴";
else if (score >= 40) level = "MEDIUM 🟠";

const explanation = explainThreat({
  domain,
  indicators,
  domainAgeDays,
  score
});
saveScan({
  domain,
  score,
  level,
  time: new Date().toISOString()
});
return {
  domain,
  score,
  level,
  indicators,
  unicodeChars,
  punycode,
  whois,
  domainAgeDays,
  explanation
};
}