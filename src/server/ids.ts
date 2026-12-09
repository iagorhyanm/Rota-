import { randomBytes, randomUUID } from "node:crypto";

export const newId = () => randomUUID();

/** Token curto e seguro para URLs (convites, caixa de e-mail). */
export function token(bytes = 12) {
  return randomBytes(bytes).toString("base64url");
}
