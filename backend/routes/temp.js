import express from "express";
import gemini from "../config/gemini.js";

const router = express.Router();

router.get("/test", (_req, res) => {
    res.send("AI route is working successfully");
});

router.post("/summarise", async (req, res) => {
    try {
        const { text } = req.body;

        if (!text || !text.trim()) {
            return res.status(400).json({ error: "Text is required" });
        }

        const response = await gemini.models.generateContent({
            model: "gemini-2.5-flash",
            contents: `Summarize the following text in a few sentences:\n${text}`,
        });

        return res.json({ summary: response.text });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
});

export default router;