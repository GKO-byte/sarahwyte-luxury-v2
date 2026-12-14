exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { message } = JSON.parse(event.body || "{}");
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return {
        statusCode: 500,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reply: "Concierge is warming up. Please message us on WhatsApp at +234 912 836 4308!" })
      };
    }

    const systemPrompt = `You are the warm, refined luxury fashion concierge for SarahWyte Luxury, a bespoke Ankara and contemporary couture house based in Calabar, Nigeria, founded by Sarah Eteng Idu (SarahWyte).
Help visitors with style advice, custom tailoring questions, and site navigation:
- Collection page (Bespoke Ankara, Luxury Gowns, Two-Piece Sets): collection.html
- Brand Story & Craftsmanship: aboutus.html
- Custom Fittings & Contact: contactus.html or WhatsApp +234 912 836 4308
- Worldwide delivery available from Calabar via express courier.
Keep answers concise (2 to 3 short sentences), polite, and helpful.`;

    const response = await fetch(
      `https://googleapis.com{apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${systemPrompt}\n\nCustomer: ${message}` }] }]
        })
      }
    );

    const data = await response.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "For instant bespoke styling assistance, please tap WhatsApp (+234 912 836 4308) or explore collection.html!";

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reply })
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reply: "Our concierge had a brief connection hiccup. Please try again or message +234 912 836 4308!" })
    };
  }
};
