import express, { Router } from "express"
import jwt from "jsonwebtoken"
import db from "./db.js"

const router = express.Router()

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

// GET — toutes les notifications
router.get("/", auth, async (req, res) => {
  try {
    const [notifications] = await db.execute(
      "SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 50",
      [req.user.id]
    )
    res.json(notifications)
  } catch (error) {
    console.error("Erreur get notifications :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// GET — nombre de notifications non lues
router.get("/unread", auth, async (req, res) => {
  try {
    const [result] = await db.execute(
      "SELECT COUNT(*) as total FROM notifications WHERE user_id = ? AND lu = FALSE",
      [req.user.id]
    )
    res.json({ total: result[0].total })
  } catch (error) {
    console.error("Erreur unread :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// PUT — marquer une notification comme lue
router.put("/:id/lu", auth, async (req, res) => {
  try {
    await db.execute(
      "UPDATE notifications SET lu = TRUE WHERE id = ? AND user_id = ?",
      [req.params.id, req.user.id]
    )
    res.json({ message: "Notification lue ✅" })
  } catch (error) {
    console.error("Erreur lu :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// PUT — marquer toutes comme lues
router.put("/lire-tout", auth, async (req, res) => {
  try {
    await db.execute(
      "UPDATE notifications SET lu = TRUE WHERE user_id = ?",
      [req.user.id]
    )
    res.json({ message: "Toutes lues ✅" })
  } catch (error) {
    console.error("Erreur lire-tout :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// DELETE — supprimer une notification
router.delete("/:id", auth, async (req, res) => {
  try {
    await db.execute(
      "DELETE FROM notifications WHERE id = ? AND user_id = ?",
      [req.params.id, req.user.id]
    )
    res.json({ message: "Notification supprimée ✅" })
  } catch (error) {
    console.error("Erreur delete notification :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// POST — créer une notification (usage interne)
router.post("/", auth, async (req, res) => {
  try {
    const { titre, message, type } = req.body
    await db.execute(
      "INSERT INTO notifications (user_id, titre, message, type) VALUES (?, ?, ?, ?)",
      [req.user.id, titre, message, type || "info"]
    )
    res.json({ message: "Notification créée ✅" })
  } catch (error) {
    console.error("Erreur create notification :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

export default router