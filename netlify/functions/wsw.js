// ══════════════════════════════════════════
//   FINANCE REPUBLIC — WSW PROXY FUNCTION
//   Netlify Serverless Function
//   Keeps your Anthropic API key secure
//   Route: /.netlify/functions/wsw
// ══════════════════════════════════════════

exports.handler = async (event) => {
  // Only allow POST
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method Not Allowed" })
    };
  }

  // CORS headers — update origin to your actual domain when live
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json"
  };

  // Handle preflight
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  try {
    const { topic } = JSON.parse(event.body || "{}");

    if (!topic || !topic.trim()) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "Topic is required" })
      };
    }

    // Sanitize input — strip anything over 300 chars
    const cleanTopic = topic.trim().slice(0, 300);

    const systemPrompt = `You are a sharp Indian equity research analyst assistant embedded in a finance news aggregator called Finance Republic.
Your job is to synthesize analyst views, highlight key signals, and surface variant perspectives on any Indian stock, sector, or macro theme the user asks about.

Format your response with clear sections:
- **Bull Case / Consensus View** — what the street thinks
- **Bear Case / Key Risks** — what could go wrong
- **Variant Perception** — where the smart money or contrarians disagree
- **Key Monitorables** — 3-4 specific metrics/events to watch
- **Bottom Line** — one crisp sentence verdict

Keep your tone precise and analytical. Use INR figures where relevant. Reference real company names, sector dynamics, and macro factors specific to India.
Avoid generic statements. Be specific, directional, and useful to a serious investor.`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,  // Set this in Netlify dashboard
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        system: systemPrompt,
        messages: [
          {
            role: "user",
            content: `Synthesize current analyst views and key investment debate on: ${cleanTopic}`
          }
        ]
      })
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error?.message || "Anthropic API error");
    }

    const data = await response.json();
    const text = data.content?.map(c => c.text || "").join("") || "No response.";

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ result: text })
    };

  } catch (err) {
    console.error("WSW proxy error:", err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: err.message || "Internal server error" })
    };
  }
};
