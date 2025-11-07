export function formatErrorMessage(msg: string | undefined): string {
  if (!msg) return "Something went wrong";
  return msg
    .replace(/^✖\s*/, "") // rimuove il simbolo iniziale
    .replace(/\n.*$/, "") // rimuove tutto dopo una nuova linea
    .replace(/→.*$/, "") // rimuove “→ at …”
    .trim();
}
