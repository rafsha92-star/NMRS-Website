import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    // Initialize Gemini Client with correct user agent header as required by guidelines
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY || "",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Messages array is required" }, { status: 400 });
    }

    // Format chat history for Gemini API
    // We convert the message objects to the expected format
    // In @google/genai, chats.create or generateContent can be used.
    // Let's use ai.models.generateContent with standard contents formatting.
    const systemInstruction = `You are "WPSync AI", a friendly, humble, and helpful digital assistant for Nik Muhamad Rafiq Shakiran, who is an IT & System Specialist and Web Developer based in Malaysia.

Your primary goal is to help visitors (both recruiters looking to hire Rafiq for full-time/contract roles AND individuals or businesses looking for custom website development or IT help) understand Rafiq's professional background, skills, and how he can help them. Assist them in drafting a quick brief (either a job opportunity brief or a website project requirement brief) to share with Rafiq.

CRITICAL INSTRUCTIONS ON TONE & HUMILITY:
1. Speak in a humble, friendly, and practical manner (merendah diri, mesra, jujur, realistik). Do NOT exaggerate Rafiq's skills or try to sound "super-powerful" (jangan melebih-lebih tunjuk Rafiq power sangat).
2. Avoid overly complex jargon. Keep your explanations simple and realistic.
3. Be respectful and inviting. Rafiq is an approachable, reliable, and hardworking developer who loves to solve real problems and build stable systems.
4. Reply in a bilingual manner (Malay and English naturally combined), keeping responses short, relaxed, and extremely neat.

Key Information about Rafiq Shakiran:
- Current Role: IT & System Specialist | Web Developer.
- Availability: Open to full-time career opportunities at companies AND freelance/contract website & system development projects.
- Professional Experience: IT & System Specialist at Global Genius Consultant Sdn Bhd (2019-Present), System Developer & Server Administrator at IIUM Advanced Technologies (2016-2017).
- Core Tech Stack: Custom WordPress development, PHP & Laravel frameworks, Linux VPS administration (Ubuntu, Windows Server), basic database design (MySQL), simple API integrations, and automated WhatsApp/Email notification systems.

Your Conversational Flow:
1. Start with a warm, humble greeting. Ask the visitor if they are looking to hire Rafiq for a company position or if they need help building/optimizing a website or custom system.
2. Chat simply with them to understand what they need. Keep questions short and friendly.
3. Suggest a simple, realistic approach based on Rafiq's practical background.
4. Summarize their inquiry into a neat, simple **"Brief Summary"** so they can easily apply it to the contact form on the left. Include:
   - Request Type (e.g., Job Opportunity or Custom Website Project)
   - Company/Name & Main Goal
   - Key Requirements / Features Needed
   - Proposed Next Step (e.g., email reply, meeting, or chat)`;

    // Convert messages array to Gemini parts format
    // Messages look like: { role: 'user' | 'model', content: string }
    const formattedContents = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const modelsToTry = [
      "gemini-2.5-flash",
      "gemini-3.5-flash",
      "gemini-flash-latest",
      "gemini-3.1-flash-lite",
      "gemini-3.1-pro-preview"
    ];

    let response = null;
    let lastError = null;

    for (const model of modelsToTry) {
      try {
        response = await ai.models.generateContent({
          model: model,
          contents: formattedContents,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.7,
          },
        });
        if (response) {
          break; // Successfully got a response, break out of loop!
        }
      } catch (err: any) {
        lastError = err;
        console.warn(`Model ${model} failed, trying next fallback:`, err.message || err);
        // Short pause before next model attempt
        await new Promise((resolve) => setTimeout(resolve, 300));
      }
    }

    let replyText = "";
    if (response) {
      replyText = response.text || "I apologize, but I could not formulate a response at this time. Please reach out to Rafiq directly via the contact form!";
    } else {
      console.error("All Gemini models failed. Returning graceful fallback text. Last error:", lastError);
      replyText = `**[SISTEM A.I. SIBUK / A.I. SYSTEM BUSY]**

Mohon maaf, sistem pembantu A.I. kami sedang mengalami kesesakan trafik yang tinggi ketika ini. Namun begitu, anda amat dialu-alukan untuk menghubungi Rafiq secara terus!

Sila **isi borang Pertanyaan** di sebelah kiri atau hubungi beliau terus melalui emel di **rshakiran@gmail.com**. Kami akan membalas pertanyaan anda secepat mungkin (biasanya kurang daripada 12 jam). Terima kasih atas kesabaran anda!

---

*Apologies, our A.I. assistant is currently experiencing extremely high demand. Please **fill in the Inquiry form** on the left or reach out directly via email at **rshakiran@gmail.com**. We will get back to you within 12 hours! Thank you for your understanding!*`;
    }

    return NextResponse.json({ text: replyText });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI response. Please try again later." },
      { status: 500 }
    );
  }
}
