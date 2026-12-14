export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Метод не поддерживается" });
  }
  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  if (body.answer !== "yes") {
    return res.status(400).json({ ok: false, error: "Некорректный ответ" });
  }

  const token = process.env.9000385518:AAHORiAD_BSUVAEYL_dyI5I3Tsu-QJLZJLo;
  const chatId = process.env.-6085175404;
  if (!token || !chatId) {
    return res.status(500).json({ ok: false, error: "На сервере не заданы TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID" });
  }

  try {
    const tg = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: "💘 Она сказала ДА!\\n19-го декабря у вас свидание! ❤️"
      })
    });
    const result = await tg.json();
    if (!tg.ok || !result.ok) {
      console.error("Telegram API error:", result);
      return res.status(502).json({
        ok: false,
        error: result.description || "Telegram отклонил отправку. Проверьте chat ID и токен."
      });
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("Notification error:", error);
    return res.status(502).json({ ok: false, error: "Не удалось связаться с Telegram API" });
  }
}