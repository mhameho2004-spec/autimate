import express from "express";
import axios from "axios";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
const app = express();
app.use(express.json());

// CORS configuration
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// Default routine suggestions database
const defaultRoutineSuggestions = {
  ar: [
    { id: 1, name: "غسل الأسنان", duration: 15, category: "hygiene", icon: "🪥" },
    { id: 2, name: "الإفطار", duration: 30, category: "eating", icon: "🍽️" },
    { id: 3, name: "اللعب والترفيه", duration: 60, category: "play", icon: "🎮" },
    { id: 4, name: "الدراسة والتعليم", duration: 45, category: "education", icon: "📚" },
    { id: 5, name: "الغداء", duration: 45, category: "eating", icon: "🍝" },
    { id: 6, name: "الراحة والنوم", duration: 90, category: "rest", icon: "😴" },
    { id: 7, name: "الاستحمام", duration: 30, category: "hygiene", icon: "🚿" },
    { id: 8, name: "المساعدة في المنزل", duration: 30, category: "chores", icon: "🧹" },
    { id: 9, name: "الأنشطة الحسية", duration: 45, category: "sensory", icon: "🎨" },
    { id: 10, name: "وقت العائلة", duration: 60, category: "family", icon: "👨‍👩‍👧‍👦" },
    { id: 11, name: "تناول الوجبات الخفيفة", duration: 15, category: "eating", icon: "🥗" },
    { id: 12, name: "التمرينات والرياضة", duration: 30, category: "exercise", icon: "🏃" }
  ],
  en: [
    { id: 1, name: "Brushing teeth", duration: 15, category: "hygiene", icon: "🪥" },
    { id: 2, name: "Breakfast", duration: 30, category: "eating", icon: "🍽️" },
    { id: 3, name: "Play and recreation", duration: 60, category: "play", icon: "🎮" },
    { id: 4, name: "Learning and education", duration: 45, category: "education", icon: "📚" },
    { id: 5, name: "Lunch", duration: 45, category: "eating", icon: "🍝" },
    { id: 6, name: "Rest and sleep", duration: 90, category: "rest", icon: "😴" },
    { id: 7, name: "Taking a shower", duration: 30, category: "hygiene", icon: "🚿" },
    { id: 8, name: "Helping at home", duration: 30, category: "chores", icon: "🧹" },
    { id: 9, name: "Sensory activities", duration: 45, category: "sensory", icon: "🎨" },
    { id: 10, name: "Family time", duration: 60, category: "family", icon: "👨‍👩‍👧‍👦" },
    { id: 11, name: "Snack time", duration: 15, category: "eating", icon: "🥗" },
    { id: 12, name: "Exercise and sports", duration: 30, category: "exercise", icon: "🏃" }
  ]
};

/**
 * POST /chat
 * Main chat endpoint with AI
 * Detects routine requests and provides smart suggestions
 */
app.post("/chat", async (req, res) => {
  try {
    const { message, language = "ar" } = req.body;

    // Validate input
    if (!message || message.trim() === "") {
      return res.status(400).json({ error: "Message is required" });
    }

    if (!process.env.GROQ_API_KEY) {
      console.error("Missing GROQ_API_KEY");
      return res.status(500).json({ error: "API key not configured" });
    }

    // Set system prompt based on language
    const systemPrompt = language === "ar"
      ? "أنت مساعد ودود وصبور لمساعدة متابعي الأطفال ذوي التوحد. استخدم لغة بسيطة وتشجيعية."
      : "You are a friendly and patient assistant for caregivers of children with autism. Use simple, encouraging language.";

    // Check if user is asking for routine suggestions
    const routineKeywords = language === "ar"
      ? ["روتين", "برنامج يومي", "مهام يومية", "جدول", "برنامج", "اقترح"]
      : ["routine", "daily routine", "schedule", "tasks", "organize", "plan", "suggest"];

    const isRoutineRequest = routineKeywords.some(keyword =>
      message.toLowerCase().includes(keyword.toLowerCase())
    );

    let response;

    if (isRoutineRequest) {
      // Generate routine suggestions with AI
      const tasksList = language === "ar"
        ? defaultRoutineSuggestions.ar.map(s => `${s.icon} ${s.name} (${s.duration} دقيقة)`).join(', ')
        : defaultRoutineSuggestions.en.map(s => `${s.icon} ${s.name} (${s.duration} min)`).join(', ');

      const suggestionsPrompt = language === "ar"
        ? `اقترح على الوالد روتين يومي مناسب للطفل ذو التوحد. يمكنك اختيار من هذه المهام: ${tasksList}. اكتب الرد بصيغة ودية وشجعهم.`
        : `Suggest a daily routine suitable for a child with autism. You can choose from these tasks: ${tasksList}. Write the response in a friendly way.`;

      response = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message + "\n\n" + suggestionsPrompt }
          ],
          temperature: 0.5,
          max_tokens: 300
        },
        {
          headers: {
            "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
            "Content-Type": "application/json"
          },
          timeout: 15000
        }
      );
    } else {
      // Regular chat
      response = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: "llama-3.1-8b-instant",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message }
          ],
          temperature: 0.5,
          max_tokens: 200
        },
        {
          headers: {
            "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
            "Content-Type": "application/json"
          },
          timeout: 15000
        }
      );
    }

    const reply = response.data.choices[0].message.content;
    
    // If routine request, include suggestions in response
    const responseData = { 
      reply, 
      isRoutineRequest, 
      success: true 
    };
    
    if (isRoutineRequest) {
      responseData.suggestions = defaultRoutineSuggestions[language];
    }
    
    res.json(responseData);

  } catch (err) {
    console.error("Chat Error:", err.response?.data || err.message);
    const errorMessage = err.response?.data?.error?.message || "An error occurred";
    res.status(500).json({ 
      error: errorMessage,
      success: false 
    });
  }
});

/**
 * GET /api/routine-suggestions
 * Returns predefined routine suggestions
 */
app.get("/api/routine-suggestions", (req, res) => {
  try {
    const language = req.query.language || "ar";
    const suggestions = defaultRoutineSuggestions[language] || defaultRoutineSuggestions.ar;
    res.json({ suggestions, success: true });
  } catch (err) {
    console.error("Suggestions Error:", err);
    res.status(500).json({ error: "Failed to fetch suggestions", success: false });
  }
});

/**
 * POST /api/save-routine
 * Saves user's routine (will be stored in database in production)
 */
app.post("/api/save-routine", (req, res) => {
  try {
    const { userId, tasks, date } = req.body;

    // Validate input
    if (!tasks || !Array.isArray(tasks) || tasks.length === 0) {
      return res.status(400).json({
        success: false,
        error: "Tasks array is required"
      });
    }

    // Log the routine (in production, this would be saved to database)
    const totalDuration = tasks.reduce((sum, t) => sum + (t.duration || 0), 0);
    console.log(`✅ Routine saved for user ${userId}:`, {
      tasksCount: tasks.length,
      totalDuration: `${totalDuration} minutes`,
      savedAt: date
    });

    res.json({
      success: true,
      message: "تم حفظ الروتين بنجاح",
      messageEn: "Routine saved successfully",
      id: Date.now()
    });
  } catch (err) {
    console.error("Save Routine Error:", err);
    res.status(500).json({
      success: false,
      error: "Failed to save routine"
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "AutiMate Backend is running",
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    error: "Endpoint not found",
    path: req.path,
    method: req.method
  });
});

// Error handler middleware
app.use((err, req, res, next) => {
  console.error("Unhandled Error:", err);
  res.status(500).json({
    error: "Internal server error",
    message: process.env.NODE_ENV === "development" ? err.message : "An error occurred"
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 AutiMate Backend Server`);
  console.log(`📌 Running on http://localhost:${PORT}`);
  console.log(`\n📍 Available Endpoints:`);
  console.log(`   POST  /chat - Chat with AI (supports routine detection)`);
  console.log(`   GET   /api/routine-suggestions - Get suggested tasks`);
  console.log(`   POST  /api/save-routine - Save user's routine`);
  console.log(`   GET   /api/health - Health check`);
  console.log(`\n⚙️  Configuration:`);
  console.log(`   Language: Arabic & English`);
  console.log(`   AI Model: Llama 3.1 8B`);
  console.log(`   CORS Origin: http://localhost:5173\n`);
});




