// Roda uma vez quando o servidor Node sobe: aplica as migrações do banco.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  if (!process.env.DB_NAME) {
    console.warn("[rota] DB_NAME não definido: banco desligado. Veja .env.example.");
    return;
  }
  const { migrate } = await import("./server/schema");
  try {
    await migrate();
  } catch (e) {
    console.error("[rota] falha ao migrar o banco", e);
  }
}
