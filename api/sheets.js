
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      success: false,
      error: "Method not allowed",
    });
  }

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  const secret = process.env.GOOGLE_SCRIPT_SECRET;

  if (!scriptUrl || !secret) {
    return res.status(500).json({
      success: false,
      error: "Google Sheets settings are missing",
    });
  }

  try {
    const { name, phone, service, area, price } = req.body || {};

    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        error: "Name and phone are required",
      });
    }

    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        secret,
        name,
        phone,
        service,
        area,
        price,
      }),
      redirect: "follow",
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      console.error("Google Sheets error:", result);

      return res.status(502).json({
        success: false,
        error: "Google Sheets delivery failed",
      });
    }

    return res.status(200).json({
      success: true,
    });
  } catch (error) {
    console.error("Sheets function error:", error);

    return res.status(500).json({
      success: false,
      error: "Internal server error",
    });
  }
}
