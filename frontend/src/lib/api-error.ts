/** Turn FastAPI / proxy error payloads into a user-facing French string. */
export function formatApiErrorDetail(detail: unknown): string {
  if (typeof detail === "string" && detail.trim()) {
    const lower = detail.toLowerCase();
    if (detail.includes("Field required") || lower.includes("internal server error")) {
      return "Le service de commande est momentanément indisponible. Réessayez dans un instant.";
    }
    return detail;
  }

  if (Array.isArray(detail)) {
    const msgs = detail
      .map((item) => {
        if (typeof item === "string") return item;
        if (item && typeof item === "object" && "msg" in item) {
          return String((item as { msg?: string }).msg ?? "");
        }
        return "";
      })
      .filter(Boolean);

    if (msgs.every((m) => m === "Field required")) {
      return "Le service de commande est momentanément indisponible. Réessayez dans un instant.";
    }

    if (msgs.length) return msgs.join(" · ");
  }

  return "Impossible d'envoyer la commande. Merci de réessayer.";
}
