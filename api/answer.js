
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({
      ok: false,
      error: "Не заданы переменные Telegram в Vercel"
    });
  }

  try {
    const tg = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: "💘 Она сказала ДА!\n19-го декабря у вас свидание! ❤️"
        })
      }
    );

    const result = await tg.json();

    if (!tg.ok || !result.ok) {
      return res.status(502).json({
        ok: false,
        error: result.description || "Telegram error"
      });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: "Ошибка отправки сообщения"
    });
  }
}
