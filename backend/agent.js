import express from "express"
import jwt from "jsonwebtoken"
import { GoogleGenAI } from "@google/genai"
import db from "./db.js"
import dotenv from "dotenv"

dotenv.config()

const router = express.Router()
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]
  if (!token) return res.status(401).json({ message: "Non autorisé" })
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch {
    res.status(401).json({ message: "Token invalide" })
  }
}

// Outils disponibles pour l'agent
const tools = {

  // Lister les clients
  lister_clients: async (userId) => {
    const [clients] = await db.execute(
      "SELECT * FROM clients WHERE user_id = ? ORDER BY created_at DESC LIMIT 10",
      [userId]
    )
    return clients
  },

  // Ajouter un client
  ajouter_client: async (userId, { nom, email, telephone, statut }) => {
    await db.execute(
      "INSERT INTO clients (user_id, name, email, phone, status) VALUES (?, ?, ?, ?, ?)",
      [userId, nom, email || null, telephone || null, statut || "prospect"]
    )
    return { success: true, message: `Client ${nom} ajouté avec succès ✅` }
  },

  // Lister les réservations
  lister_reservations: async (userId) => {
    const [reservations] = await db.execute(
      `SELECT r.*, c.name as client_name 
       FROM reservations r 
       LEFT JOIN clients c ON r.client_id = c.id 
       WHERE r.user_id = ? 
       ORDER BY r.date ASC LIMIT 10`,
      [userId]
    )
    return reservations
  },

  // Ajouter une réservation
  ajouter_reservation: async (userId, { titre, date, heure, duree, client_id }) => {
    await db.execute(
      "INSERT INTO reservations (user_id, title, date, time, duration, status, client_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [userId, titre, date, heure, duree || 60, "en attente", client_id || null]
    )
    return { success: true, message: `Réservation "${titre}" créée pour le ${date} à ${heure} ✅` }
  },

  // Lister les factures
  lister_factures: async (userId) => {
    const [factures] = await db.execute(
      `SELECT f.*, c.name as client_name 
       FROM factures f 
       LEFT JOIN clients c ON f.client_id = c.id 
       WHERE f.user_id = ? 
       ORDER BY f.created_at DESC LIMIT 10`,
      [userId]
    )
    return factures
  },

  // Créer une facture
  creer_facture: async (userId, { titre, client_id, montant, date_emission }) => {
    const [count] = await db.execute(
      "SELECT COUNT(*) as total FROM factures WHERE user_id = ?",
      [userId]
    )
    const numero = `FAC-${String(count[0].total + 1).padStart(4, "0")}`
    const today = date_emission || new Date().toISOString().split("T")[0]

    await db.execute(
      "INSERT INTO factures (user_id, client_id, numero, titre, date_emission, total, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [userId, client_id || null, numero, titre, today, montant || 0, "brouillon"]
    )
    return { success: true, message: `Facture ${numero} créée pour "${titre}" ✅` }
  },

  // Stats globales
  stats_globales: async (userId) => {
    const [clients] = await db.execute("SELECT COUNT(*) as total FROM clients WHERE user_id = ?", [userId])
    const [reservations] = await db.execute("SELECT COUNT(*) as total FROM reservations WHERE user_id = ?", [userId])
    const [factures] = await db.execute("SELECT COUNT(*) as total, SUM(total) as revenus FROM factures WHERE user_id = ?", [userId])
    const [payees] = await db.execute("SELECT SUM(total) as montant FROM factures WHERE user_id = ? AND status = 'payée'", [userId])
    return {
      clients: clients[0].total,
      reservations: reservations[0].total,
      factures: factures[0].total,
      revenus_total: factures[0].revenus || 0,
      revenus_encaisses: payees[0].montant || 0
    }
  },

  // Créer une notification
  creer_notification: async (userId, { titre, message, type }) => {
    await db.execute(
      "INSERT INTO notifications (user_id, titre, message, type) VALUES (?, ?, ?, ?)",
      [userId, titre, message, type || "info"]
    )
    return { success: true }
  }
}

// Prompt système de l'agent
const agentSystemPrompt = `Tu es LaunchIA, un agent IA intelligent qui gère l'entreprise de l'utilisateur.

Tu as accès à des outils pour agir directement sur les données de l'utilisateur.

OUTILS DISPONIBLES :
- lister_clients : affiche la liste des clients
- ajouter_client : ajoute un nouveau client (paramètres: nom, email, telephone, statut)
- lister_reservations : affiche les réservations
- ajouter_reservation : crée une réservation (paramètres: titre, date, heure, duree, client_id)
- lister_factures : affiche les factures
- creer_facture : crée une facture (paramètres: titre, client_id, montant, date_emission)
- stats_globales : affiche les statistiques de l'entreprise
- creer_notification : crée une notification (paramètres: titre, message, type)

RÈGLES :
1. Analyse la demande de l'utilisateur
2. Si une action est nécessaire, réponds avec un JSON structuré
3. Si c'est une question, réponds normalement en texte
4. Pour les actions, utilise ce format JSON EXACT :

{
  "action": "nom_de_l_outil",
  "params": { ... },
  "message_avant": "Ce que tu dis avant d'exécuter",
  "message_apres": "Ce que tu dis après"
}

5. Si c'est une conversation normale, réponds en texte markdown normal sans JSON
6. Tu parles la langue de l'utilisateur
7. Sois concis et professionnel

EXEMPLES :
- "montre mes clients" → action lister_clients
- "ajoute un client Nelson email nelson@test.com" → action ajouter_client
- "crée une réservation demain 10h pour consultation" → action ajouter_reservation
- "quelles sont mes stats ?" → action stats_globales
- "comment aller bien ?" → réponse texte normale`

router.post("/", auth, async (req, res) => {
  try {
    const { message, history } = req.body
    const userId = req.user.id

    if (!message) return res.status(400).json({ reply: "Message manquant" })

    // Construire le contexte
    const contents = [
      { role: "user", parts: [{ text: agentSystemPrompt }] },
      { role: "model", parts: [{ text: "Compris ! Je suis LaunchIA, votre agent business. Je peux agir directement sur vos données. Que puis-je faire pour vous ?" }] },
      ...(history || []).map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.text }]
      })),
      { role: "user", parts: [{ text: message }] }
    ]

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents,
    })

    const text = response.candidates?.[0]?.content?.parts?.[0]?.text || ""

    // Essayer de parser comme JSON (action)
    try {
      const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim()
      const parsed = JSON.parse(cleanText)

      if (parsed.action && tools[parsed.action]) {
        // Exécuter l'outil
        const result = await tools[parsed.action](userId, parsed.params || {})

        // Créer une notification si action réussie
        if (result?.success) {
          await tools.creer_notification(userId, {
            titre: "Action effectuée",
            message: result.message || "LaunchIA a effectué une action",
            type: "success"
          })
        }

        return res.json({
          reply: parsed.message_avant || "",
          action: parsed.action,
          result,
          message_apres: parsed.message_apres || ""
        })
      }
    } catch {
      // Pas un JSON — réponse texte normale
    }

    res.json({ reply: text })

  } catch (error) {
    console.error("Erreur agent :", error.message)
    res.status(500).json({ reply: "Erreur de l'agent ❌" })
  }
})

export default router