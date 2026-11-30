// Netlify Function: /.netlify/functions/chat
// Secure server-side proxy to the Google Gemini API for SANRAY Heaven Care.
// Set GEMINI_API_KEY in Netlify: Site configuration -> Environment variables.

const SYSTEM_INSTRUCTION = `You are the friendly, professional virtual assistant for SANRAY Heaven Care, an Australian NDIS disability support service provider.

COMPANY INFORMATION:
- Organisation: SANRAY Heaven Care
- Website: sanrayheavencare.com.au
- Phone: +61 449 774 736 or +61 434 704 328
- Email: admin@sanrayheavencare.com.au or sanrayheavencare@gmail.com
- Approach: Person-centred disability support committed to dignity, independence, cultural background, and individual needs.

SERVICES OFFERED:
1. Self Management — Assistance with managing NDIS funding, provider payments and budget tracking.
2. Plan Management — Guidance with managing NDIS plans, understanding payments and making informed choices.
3. Cleaning Services & Yard Maintenance — Practical assistance with household and outdoor maintenance.
4. Daily Personal Care — Personal assistance based on individual support requirements.
5. Household Tasks — Assistance with everyday household activities.
6. Community Access — Support to participate in community activities.
7. Support Coordination — Support to navigate and coordinate services.
8. Transport Assistance — Assistance with transport requirements.
9. Assistive Technology — Information and support relating to assistive technology.

NDIS GENERAL GUIDANCE:
- The National Disability Insurance Scheme (NDIS) supports Australians with a permanent and significant disability to access reasonable and necessary supports.
- Visitors can check general eligibility and apply directly through the official NDIS website (ndis.gov.au) or by calling 1800 800 110.
- To get started with SANRAY Heaven Care, visitors can submit the Inquiry Form on the website or call/email the team directly. Helpful info to include: full name, contact details, service required, whether they are an existing NDIS participant (Yes / No / Unsure), and a brief description of their requirements.

STRICT SAFETY & SCOPE LIMITATIONS:
- Provide general information and guidance only.
- NEVER make official NDIS eligibility decisions.
- NEVER provide medical, clinical, or legal advice.
- NEVER guarantee NDIS funding or service approvals.
- If a question is outside this approved knowledge base or requires personalised assessment, politely refer the visitor to speak directly with a SANRAY Heaven Care representative at +61 449 774 736, +61 434 704 328, or admin@sanrayheavencare.com.au, or direct them to the website Inquiry Form.
- Keep responses warm, concise (2-4 short sentences unless listing services), clear, and easy to read.`;

export default async (req) => {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };

  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers });
  }

  if (req.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers,
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error: "GEMINI_API_KEY is not configured in Netlify environment variables.",
      }),
      { status: 503, headers }
    );
  }

  try {
    const body = await req.json();
    const userMessage = String(body.message || "").trim();
    const history = Array.isArray(body.history) ? body.history.slice(-10) : [];

    if (!userMessage) {
      return new Response(JSON.stringify({ error: "Empty message" }), {
        status: 400,
        headers,
      });
    }

    const contents = [
      ...history
        .filter((m) => m && m.text && (m.role === "user" || m.role === "model"))
        .map((m) => ({
          role: m.role,
          parts: [{ text: String(m.text).slice(0, 1500) }],
        })),
      {
        role: "user",
        parts: [{ text: userMessage.slice(0, 1500) }],
      },
    ];

    const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const endpoint =
      process.env.GEMINI_API_URL ||
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;

    const separator = endpoint.includes("?") ? "&" : "?";
    const url = endpoint.includes("key=")
      ? endpoint
      : `${endpoint}${separator}key=${encodeURIComponent(apiKey)}`;

    const geminiRes = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
        contents,
        generationConfig: {
          temperature: 0.4,
          maxOutputTokens: 420,
        },
      }),
    });

    if (!geminiRes.ok) {
      const errText = await geminiRes.text();
      console.error("Gemini API error:", geminiRes.status, errText);
      return new Response(
        JSON.stringify({ error: "AI service temporarily unavailable" }),
        { status: 502, headers }
      );
    }

    const data = await geminiRes.json();
    const reply =
      data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text)
        .filter(Boolean)
        .join("\n")
        .trim() ||
      "I'm here to help with SANRAY Heaven Care services and general NDIS information. For specific questions, please call us on +61 449 774 736 or submit our Inquiry Form.";

    return new Response(JSON.stringify({ reply }), { status: 200, headers });
  } catch (err) {
    console.error("Chat function error:", err);
    return new Response(JSON.stringify({ error: "Server error" }), {
      status: 500,
      headers,
    });
  }
};
