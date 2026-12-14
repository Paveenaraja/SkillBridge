import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", name: "SkillBridge Edge API", version: "2.0.0" });
  });

  // Edge AI TinyML Simulated Inference API
  app.post("/api/edge/infer", (req, res) => {
    const { answers } = req.body;
    // Simulate lightweight TinyML feature vector classification
    const latency = Math.floor(Math.random() * 8) + 8; // 8-16ms
    const ramUsed = "24.2 KB / 64 KB SRAM";

    // Standard baseline scores derived from answer inputs
    let techScore = 85;
    let dataScore = 78;
    let engScore = 64;
    let designScore = 52;

    if (Array.isArray(answers) && answers.length > 0) {
      // tweak scores based on answer choices
      const answersStr = JSON.stringify(answers).toLowerCase();
      if (answersStr.includes("code") || answersStr.includes("mobile") || answersStr.includes("software")) {
        techScore += 5;
      }
      if (answersStr.includes("analys") || answersStr.includes("data") || answersStr.includes("math")) {
        dataScore += 8;
      }
      if (answersStr.includes("design") || answersStr.includes("poster") || answersStr.includes("ui")) {
        designScore += 20;
      }
    }

    res.json({
      device: "VEGA ARIES V2 (RISC-V)",
      model: "TinyML Edge Classifier v1.4",
      executionMode: "On-Device Hardware Inference (Simulated)",
      metrics: {
        inferenceLatencyMs: latency,
        sramMemoryUsed: ramUsed,
        flashFootprint: "128 KB",
        powerUsageMw: 1.8
      },
      result: {
        primaryInterest: "Technology & Computing",
        confidence: Math.min(techScore, 98),
        breakdown: [
          { category: "Technology & Computing", score: Math.min(techScore, 98) },
          { category: "Data & Analytics", score: Math.min(dataScore, 95) },
          { category: "Engineering & Hardware", score: Math.min(engScore, 90) },
          { category: "UI/UX & Creative Design", score: Math.min(designScore, 88) }
        ],
        explainableFactors: [
          "High score in systematic problem-solving and algorithmic logic",
          "Strong affinity toward building digital and web solutions",
          "Aptitude for structured data and quantitative reasoning"
        ],
        recommendedCourseAreas: [
          "B.Tech Artificial Intelligence & Data Science",
          "B.Tech Computer Science & Engineering",
          "B.Tech Cybersecurity & Digital Forensics",
          "B.Tech Electronics & Embedded IoT Systems"
        ]
      }
    });
  });

  // Gemini AI Assistant endpoint
  app.post("/api/ai/chat", async (req, res) => {
    const { message, context } = req.body;

    if (!message) {
      res.status(400).json({ error: "Message is required" });
      return;
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (apiKey) {
        const ai = new GoogleGenAI({ apiKey });
        const systemPrompt = `You are SkillBridge AI, an expert AI Career Discovery & Skill Intelligence Assistant for the SkillBridge Edge platform.
Your role is to help Indian students, job seekers, recruiters, and institutions with career recommendations, skill roadmaps, course selection, real-world project advice, and job matching.
Be encouraging, structured, practical, and highly relevant to Indian tech/engineering/career contexts. Use concise formatting with bullet points and bold highlights.
User Context: ${JSON.stringify(context || {})}`;

        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: [
            { role: "user", parts: [{ text: `${systemPrompt}\n\nUser Question: ${message}` }] }
          ]
        });

        res.json({ reply: response.text || "I am here to guide your career path and skill development!" });
        return;
      }
    } catch (err) {
      console.error("Gemini API error, falling back to rule-based assistant:", err);
    }

    // Smart rule-based fallback response if API key is not present or fails
    let fallbackReply = "I am SkillBridge AI, your Career & Skill Intelligence guide! ";
    const lower = message.toLowerCase();

    if (lower.includes("data analyst") || lower.includes("analytics")) {
      fallbackReply = `To become a **Data Analyst**, here is your recommended 6-step skill roadmap:\n\n1. **Python**: Fundamentals, Pandas & NumPy for data manipulation.\n2. **SQL**: Joins, Group By, Subqueries, and Data Cleaning.\n3. **Statistics**: Probability, Hypothesis testing, and Variance.\n4. **Power BI / Tableau**: Interactive dashboards & visual storytelling.\n5. **Real-World Project**: Build a Retail Sales Intelligence dashboard.\n6. **Skill Passport**: Verify your SQL & Python scores to match with top recruiters!`;
    } else if (lower.includes("software") || lower.includes("developer") || lower.includes("web")) {
      fallbackReply = `For **Software Engineering**, focus on these core pillars:\n\n1. **Data Structures & Algorithms** (Arrays, Trees, Graphs).\n2. **Full-Stack Frameworks** (React, TypeScript, Express, Node.js).\n3. **Database Systems** (PostgreSQL / MongoDB).\n4. **System Design & Git**: Version control, RESTful APIs.\n5. **Hands-on Projects**: Build real microservices and deploy them to cloud platforms!`;
    } else if (lower.includes("vega") || lower.includes("edge") || lower.includes("tinyml")) {
      fallbackReply = `**SkillBridge Edge AI Architecture**:\n\n- **Device**: VEGA ARIES V2 (RISC-V Microcontroller).\n- **Model**: Lightweight TinyML Edge Classifier (128KB Flash, 24KB SRAM).\n- **Latency**: ~12ms instant local inference without cloud dependency.\n- **Privacy**: Student assessment features remain on-device for initial interest clustering!`;
    } else if (lower.includes("job") || lower.includes("hired") || lower.includes("match")) {
      fallbackReply = `Our **AI Job Matching Engine** evaluates candidate profile compatibility based on:\n\n- **Verified Skills**: 50% weightage\n- **Assessment Scores**: 20% weightage\n- **Project Evidence**: 15% weightage\n- **Experience / Education**: 15% weightage\n\nCheck out the **/jobs** page to view live matches and see 'Why You Match' each position!`;
    } else {
      fallbackReply = `Thank you for reaching out! To accelerate your career journey on **SkillBridge Edge**:\n\n1. Take the **Career Assessment** (powered by TinyML Edge classification).\n2. Review your **Skill Gap Analysis** against target industry roles.\n3. Complete **Practice Challenges & Real-World Projects**.\n4. Mint your verified **Skill Passport** to get matched directly with hiring recruiters!`;
    }

    res.json({ reply: fallbackReply });
  });

  // Vite middleware setup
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
    console.log(`SkillBridge Edge Server running on http://localhost:${PORT}`);
  });
}

startServer();
