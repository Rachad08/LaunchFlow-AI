import dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";

console.log("Début du test...");

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

try {
  const response = await client.responses.create({
    model: "gpt-4.1-mini",
    input: "Dis simplement : Bonjour",
  });

  console.log("Réponse :", response.output_text);
} catch (err) {
  console.error("Erreur complète :");
  console.error(err);
}