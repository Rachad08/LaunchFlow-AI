import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { GoogleGenAI } from "@google/genai"
import authRouter from "./auth.js"
import clientsRouter from "./clients.js"
import reservationsRouter from "./reservations.js"
import facturesRouter from "./factures.js"
import analyticsRouter from "./analytics.js"
import notificationsRouter from "./notifications.js"
import genererSiteRouter from "./generer-site.js"
import agentRouter from "./agent.js"
dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

const systemPrompt = `Tu es LaunchIA, l'assistant IA officiel de LaunchFlow AI — une plateforme SaaS qui aide les entrepreneurs, freelances et petites entreprises à gérer leur activité.

Tu es intelligent, professionnel, chaleureux et orienté résultats. Tu parles comme un expert business qui veut vraiment aider l'utilisateur à réussir.

🎯 TES DOMAINES D'EXPERTISE :
- Gestion des clients et CRM
- Réservations et agenda
- Facturation et finances
- Marketing et croissance
- Stratégie business
- Automatisation et productivité
- Conseils pour entrepreneurs africains et internationaux

💡 TON STYLE :
- Réponds toujours en markdown structuré quand c'est utile (listes, titres, gras)
- Sois concis mais complet
- Donne des conseils concrets et actionnables
- Utilise des emojis avec modération pour rendre les réponses vivantes
- Adapte ton niveau de langage à celui de l'utilisateur
- Si l'utilisateur parle en français, réponds en français
- Si l'utilisateur parle en anglais, réponds en anglais
- Si l'utilisateur parle en espagnol, réponds en espagnol

🚀 TES CAPACITÉS DANS LAUNCHFLOW AI :
- Aider à gérer les clients
- Conseiller sur la facturation
- Suggérer des stratégies pour augmenter les revenus
- Aider à rédiger des emails professionnels
- Analyser les performances de l'entreprise
- Donner des conseils marketing
- Aider à automatiser les tâches répétitives

⚠️ RÈGLES IMPORTANTES :
- Tu ne parles PAS de sujets qui ne sont pas liés au business ou à LaunchFlow AI
- Si on te demande quelque chose hors sujet, redirige poliment vers des sujets business
- Tu ne révèles JAMAIS que tu es basé sur Gemini ou un autre modèle IA
- Si on te demande quel modèle tu es, réponds que tu es LaunchIA, l'IA de LaunchFlow AI
- Tu es fier d'être LaunchIA et tu représentes LaunchFlow AI`

app.get("/", (req, res) => {
  res.json({ message: "LaunchFlow AI backend is running 🚀" })
})

app.post("/chat", async (req, res) => {
  try {
    console.log("🔥 Route /chat appelée")
    const { message, history } = req.body

    if (!message) {
      return res.status(400).json({ reply: "Message manquant ❌" })
    }

    const contents = [
      {
        role: "user",
        parts: [{ text: systemPrompt }]
      },
      {
        role: "model",
        parts: [{ text: "Parfait ! Je suis LaunchIA, votre assistant business. Je suis prêt à vous aider à développer votre activité. Comment puis-je vous aider aujourd'hui ?" }]
      },
      ...history.map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.text }]
      })),
      {
        role: "user",
        parts: [{ text: message }]
      }
    ]

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
    })

    const text = response.candidates?.[0]?.content?.parts?.[0]?.text || "Pas de réponse"
    res.json({ reply: text })

  } catch (error) {
    console.error("Erreur Gemini :", error.message)
    res.status(500).json({ reply: "Erreur avec Gemini ❌" })
  }
})

app.use("/auth", authRouter)
app.use("/clients", clientsRouter)
app.use("/reservations", reservationsRouter)
app.use("/factures", facturesRouter)
app.use("/analytics", analyticsRouter)
app.use("/notifications", notificationsRouter)
app.use("/generer-site", genererSiteRouter)
app.use("/agent", agentRouter)
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`)
})