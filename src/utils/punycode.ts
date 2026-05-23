import * as idna from "idna-uts46-hx";

export function toPunycode(domain: string) {
  try {
    return idna.toAscii(domain);
  } catch {
    return "invalid";
  }
}