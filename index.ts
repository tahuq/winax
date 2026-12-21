// Suffix plus checks for media types (typescript, single file, no dependencies)
import { readFileSync } from "node:fs";

export interface Finding {
  line: number;
  type: string;
  message: string;
}

const TOKEN = "[A-Za-z0-9][A-Za-z0-9!#$&^_.+-]*";
const MEDIA_TYPE = new RegExp(`^(${TOKEN})/(${TOKEN})\\s*(;.*)?$`);

export function check(text: string): Finding[] {
  const findings: Finding[] = [];
  text.split(/\r?\n/).forEach((raw, i) => {
    const line = raw.trim();
    if (line === "" || line.startsWith("#")) return;
    const m = MEDIA_TYPE.exec(line);
    if (!m) {
      findings.push({ line: i + 1, type: line, message: "not a type/subtype media type" });
    } else if (m[2].endsWith("+")) {
      findings.push({ line: i + 1, type: line, message: "subtype ends in + with no structured-syntax suffix" });
    }
  });
  return findings;
}

export function run(args: string[]): number {
  const source = args[0];
  if (source === undefined) {
    console.error("winax: no input file given");
    return 2;
  }
  let text: string;
  try {
    text = readFileSync(source === "-" ? 0 : source, "utf8");
  } catch {
    console.error(`winax: cannot read ${source}`);
    return 2;
  }
  const findings = check(text);
  for (const f of findings) console.log(`${source}:${f.line}: ${f.message}: ${f.type}`);
  return findings.length > 0 ? 1 : 0;
}
