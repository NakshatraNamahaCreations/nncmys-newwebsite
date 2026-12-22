import { readFileSync } from "fs";
import { join } from "path";

// In a .env file, an unquoted "#" starts a comment, so a password containing "#" arrives cut short.
// If that happened, take the complete SMTP_PASS value from the server's own .env file.
export function smtpPassword(dir = process.cwd()) {
  const loaded = process.env.SMTP_PASS || "";
  for (const name of [".env.production.local", ".env.local", ".env.production", ".env"]) {
    let text;
    try {
      text = readFileSync(join(dir, name), "utf8");
    } catch {
      continue;
    }
    const match = text.match(/^[ \t]*(?:export[ \t]+)?SMTP_PASS[ \t]*=[ \t]*(.*)$/m);
    if (!match) continue;
    const full = match[1].trim();
    const wasCut = !/^["'`]/.test(full) && full.startsWith(loaded) && full[loaded.length] === "#";
    return wasCut ? full : loaded;
  }
  return loaded;
}
