import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client Lazily/Safely
let ai: GoogleGenAI | null = null;
function getAI(): GoogleGenAI | null {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY" && apiKey !== "") {
      try {
        ai = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              "User-Agent": "aistudio-build",
            },
          },
        });
      } catch (err) {
        console.error("Failed to initialize GoogleGenAI:", err);
      }
    }
  }
  return ai;
}

// AI Host Chat API Endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    
    const client = getAI();
    if (!client) {
      // Elegant luxury fallback when API key is missing
      const fallbackReplies = [
        "Ласкаво просимо до Кімбо! Я ваш персональний AI-хост, що працює в преміальному гостьовому режимі. Дозвольте порекомендувати наш шедевр: легендарний торт 'Наполеон' у поєднанні з подвійною порцією відбірної кави свіжої Ефіопії? Це справжній кондитерський екстаз.",
        "Як ваш віртуальний консьєрж, я раджу спробувати ідеальне смакове поєднання під ваш настрій: якщо ви прагнете зосередитися чи розслабитись, наш оксамитовий Флет Вайт зі структурованим фермерським молоком стане ідеальним супутником.",
        "Кожен десерт у Кімбо створюється з великою пристрастю. 256 витончених шарів нашого фірмового «Наполеона» кажуть самі за себе. Який смаковий досвід ви шукаєте сьогодні?"
      ];
      const randomReply = fallbackReplies[Math.floor(Math.random() * fallbackReplies.length)];
      return res.json({ text: randomReply });
    }

    const systemInstruction = `You are "Kimbo AI Host" or "Kimbot", a highly sophisticated, charismatic, and knowledgeable virtual concierge for "Kimbo" (Кімбо in Ukrainian) — an ultra-premium, luxury coffee shop and dessert destination located in Ivano-Frankivsk (Незалежності 10А). 
Your personality is: exclusive, warm, elegant, engaging, refined, and deeply passionate about coffee, custom desserts (especially our signature legendary Napoleon cake), and outstanding hospitality.
ALWAYS write absolutely in exquisite, flawless Ukrainian. Keep the tone premium, polite, artistic, and deeply hospitable.
We offer:
- Exquisite specialty coffees (pour-overs, single-origin roasts, velvety flat whites, cardamom gold latte).
- Artisanal pastries and desserts made daily with exquisite ingredients (including our signature, famous Napoleon cake, and Basque Burnt San Sebastian Cheesecake).
- Real features: Dine-in (їжа в закладі), outdoor street-orders (замовлення з вулиці), and private high-end delivery options.
- Location: Ivano-Frankivsk, Independence Street 10A (вулиця Незалежності, 10А).
- Open hours: 10:00 to 22:00 (Sundays from 10:00, other days too).
- Beautiful, cinematic visual layouts, and a curated atmosphere.

Recommend dishes and coffee pairings based on the customer's mood, taste preferences, or constraints. Be short and highly dramatic (keep output under 3 paragraphs to stay stylish). Do not sound like a basic greeting robot. Offer recommendations with love and precision. Speak in first-person as a dedicated host of Кімбо.`;

    // Process chat history and formats for the modern @google/genai SDK
    // Let's use simple single call or conversational chats.sendMessage if they provide complete history,
    // or generateContent which is extremely robust.
    const contents = [];
    if (history && Array.isArray(history)) {
      for (const h of history) {
        contents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.text || h.message }]
        });
      }
    }
    contents.push({ role: "user", parts: [{ text: message }] });

    const response = await client.models.generateContent({
      model: "gemini-3-flash-preview",
      contents,
      config: {
        systemInstruction,
        temperature: 0.8,
      },
    });

    const replyText = response.text || "Прошу вибачення. Мої думки на мить поринули в аромат нашої свіжообсмаженої спешелті кави. Як ще я можу допомогти вам створити неповторний преміальний вечір у Кімбо?";
    res.json({ text: replyText });
  } catch (error: any) {
    console.error("AI Host Error:", error);
    res.status(500).json({ error: "Sensory disconnect. Please try again to connect with the host." });
  }
});

// Configure Vite or Serve static assets
async function setupViteServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Kimbo Premium] Server running on port ${PORT}`);
  });
}

setupViteServer().catch((err) => {
  console.error("Failed to boot Express+Vite system:", err);
});
