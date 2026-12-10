// Roda uma vez quando o servidor sobe: liga o envio periódico das notificações push.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const g = globalThis as unknown as { __dqPushTimer?: ReturnType<typeof setInterval> };
  if (g.__dqPushTimer) return;
  const tick = async () => {
    try {
      const { pushTick } = await import("./lib/push");
      const r = await pushTick();
      if (r.sent) console.log(`push: ${r.sent} aviso(s) enviado(s)`);
    } catch (e) {
      console.error("push", (e as Error).message);
    }
  };
  g.__dqPushTimer = setInterval(tick, 10 * 60_000);
  setTimeout(tick, 60_000);
  console.log("push: envio de avisos agendado");
}
