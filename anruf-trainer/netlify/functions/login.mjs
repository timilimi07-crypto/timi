// Prüft nur das Passwort. Die App ruft das beim Anmelden auf.
import { checkPassword, json } from "../lib/shared.mjs";

export default async (req) => {
  if (req.method !== "POST") return json({ error: "Nur POST erlaubt." }, 405);
  const denied = checkPassword(req);
  if (denied) return denied;
  return json({ ok: true });
};

export const config = { path: "/api/login" };
