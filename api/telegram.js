
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  const token = process.env.9282798997:AAH1i6k5_ixutY9Pb_hFwwC__z6bDXMN0zA;
  const chatId = process.env.7943962299;

  if (!token || !chatId) {
    return res.status(500).json({
      error: "Telegram environment variables are missing",
    });
  }

  try {
    const { name, phone, service, area, price } = req.body || {};

    if (!name || !phone) {
      return res.status(400).json({
        error: "Name and phone are required",
      });
    }

    const safe = (value) =>
      String(value ?? "Не указано")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    const message = [
      "🔔 <b>Новая заявка с сайта!</b>",
      "",
      `👤 Имя: ${safe(name)}`,
      `📞 Телефон: ${safe(phone)}`,
      `🛠 Тип ремонта: ${safe(service)}`,
      `📐 Площадь: ${safe(area)} м²`,
      `💰 Стоимость: ${safe(price)}`,
    ].join("\n");

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "HTML",
        }),
      }
    );

    const result = await telegramResponse.json();

    if (!telegramResponse.ok || !result.ok) {
      console.error("Telegram API error:", result);

      return res.status(502).json({
        error: "Telegram delivery failed",
      });
    }

    return res.status(200).json({
      success: true,
    });
  } catch (error) {
    console.error("Telegram function error:", error);

    return res.status(500).json({
      error: "Internal server error",
    });
  }
}
