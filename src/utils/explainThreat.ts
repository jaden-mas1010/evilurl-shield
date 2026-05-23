export function explainThreat(input: {
  domain: string;
  indicators: string[];
  domainAgeDays: number | null;
  score: number;
}) {
  const { domain, indicators, domainAgeDays, score } = input;

  const reasons: string[] = [];

  // 1. Indicator-based reasoning
  for (const i of indicators) {
    switch (i) {
      case "Unicode Homograph Attack detected":
        reasons.push(
          "The domain uses visually similar Unicode characters to impersonate legitimate websites."
        );
        break;

      case "Mixed Script attack detected":
        reasons.push(
          "The domain mixes different writing systems, a common phishing technique."
        );
        break;

      case "Punycode / IDN spoof detected":
        reasons.push(
          "The domain is using encoded characters (Punycode), often used to disguise malicious URLs."
        );
        break;

      case "Very new domain (high risk)":
        reasons.push(
          "The domain was registered recently, which is common in phishing campaigns."
        );
        break;

      default:
        reasons.push(`Detected issue: ${i}`);
    }
  }

  // 2. Risk-based summary
  let summary = "";

  if (score >= 70) {
    summary =
      "This domain is HIGH RISK and may be used for phishing or impersonation attacks.";
  } else if (score >= 40) {
    summary =
      "This domain shows suspicious patterns and should be treated with caution.";
  } else {
    summary =
      "No strong malicious indicators detected in this scan.";
  }

  // 3. WHOIS reasoning
  if (domainAgeDays !== null && domainAgeDays < 30) {
    reasons.push(
      "The domain is very recently registered, which increases phishing likelihood."
    );
  }

  return {
    domain,
    summary,
    reasons
  };
}