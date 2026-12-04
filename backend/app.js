import express from "express";
import cors from "cors";
import OpenAI from "openai";
import * as dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const envPath = path.resolve(__dirname, "../.env");

dotenv.config({ path: envPath });

// Only create the client when there's a key, so the server still starts and
// can tell the page what's missing.
const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

const app = express();
const port = process.env.PORT || 5000;
const model = process.env.OPENAI_MODEL || "gpt-4o-mini";

app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
  // console.log("called");
  res.send({ message: "API is running" });
});
app.post("/", async (req, res) => {
  try {
    const prompt = (req.body.prompt || "").trim();
    if (!prompt) {
      return res.status(400).send({ error: "Please type a question first." });
    }
    if (!openai) {
      return res.status(500).send({
        error: "OPENAI_API_KEY is not set. Add it to the .env file and restart the server.",
      });
    }
    const completion = await openai.chat.completions.create({
      model,
      messages: [
        {
          role: "system",
          content: "You are a helpful coding assistant. Keep answers clear and short.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.2,
      max_tokens: 1000,
    });
    res.status(200).send({
      bot: completion.choices[0].message.content,
    });
  } catch (err) {
    console.log(err);
    res.status(err.status || 500).send({
      error: err.message || "Something went wrong talking to OpenAI.",
    });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
