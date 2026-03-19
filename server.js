const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

// 🔑 PASTE YOUR KEY HERE (Starts with AIza...)
const API_KEY = "AIzaSyD6DxqI5On96MAglB6tkfURuf5zlJoW02M"; 

app.post("/chat", async (req, res) => {
  const userMessage = req.body.message;

  try {
    // 🚀 Updated to the latest 2026 stable endpoint and model
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${API_KEY}`,
      {
        contents: [{
          parts: [{ text: userMessage }]
        }]
      },
      {
        headers: { 'Content-Type': 'application/json' }
      }
    );

    // 🧠 Extracting the text from the AI response
    if (response.data.candidates && response.data.candidates[0].content) {
      const reply = response.data.candidates[0].content.parts[0].text;
      res.json({ reply });
    } else {
      res.json({ reply: "The AI didn't return a text response. Please try again." });
    }

  } catch (error) {
    // 🔍 THIS IS THE DEBUG SECTION - Check your terminal/CMD for this!
    console.log("\n--- ERROR DETECTED ---");
    if (error.response) {
      console.log("Status Code:", error.response.status);
      console.log("Details:", JSON.stringify(error.response.data, null, 2));
      
      if (error.response.status === 403) {
        console.log("💡 HINT: Your API Key is likely invalid or restricted.");
      } else if (error.response.status === 404) {
        console.log("💡 HINT: The model name 'gemini-2.0-flash' might be wrong for your region.");
      }
    } else {
      console.log("Message:", error.message);
    }
    console.log("----------------------\n");

    res.json({ reply: "Error: Could not reach the AI. Check your terminal for details." });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server is running!`);
  console.log(`🔗 Local URL: http://localhost:${PORT}`);
  console.log(`👉 Keep this terminal open.`);
});