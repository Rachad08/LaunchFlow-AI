import express from "express"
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

// GET — toutes les réservations
router.get("/", auth, async (req, res) => {
  try {
    const [reservations] = await db.execute(
      `SELECT r.*, c.name as client_name 
       FROM reservations r 
       LEFT JOIN clients c ON r.client_id = c.id 
       WHERE r.user_id = ? 
       ORDER BY r.date ASC, r.time ASC`,
      [req.user.id]
    )
    res.json(reservations)
  } catch (error) {
    console.error("Erreur get reservations :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// POST — ajouter une réservation
router.post("/", auth, async (req, res) => {
  try {
    const { title, description, date, time, duration, status, client_id } = req.body

    if (!title || !date || !time) {
      return res.status(400).json({ message: "Titre, date et heure sont requis" })
    }

    await db.execute(
      `INSERT INTO reservations (user_id, client_id, title, description, date, time, duration, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, client_id || null, title, description || null, date, time, duration || 60, status || "en attente"]
    )

    res.json({ message: "Réservation ajoutée ✅" })
  } catch (error) {
    console.error("Erreur add reservation :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// PUT — modifier une réservation
router.put("/:id", auth, async (req, res) => {
  try {
    const { title, description, date, time, duration, status, client_id } = req.body

    await db.execute(
      `UPDATE reservations SET title=?, description=?, date=?, time=?, duration=?, status=?, client_id=? 
       WHERE id=? AND user_id=?`,
      [title, description || null, date, time, duration || 60, status, client_id || null, req.params.id, req.user.id]
    )

    res.json({ message: "Réservation modifiée ✅" })
  } catch (error) {
    console.error("Erreur update reservation :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// DELETE — supprimer une réservation
router.delete("/:id", auth, async (req, res) => {
  try {
    await db.execute(
      "DELETE FROM reservations WHERE id=? AND user_id=?",
      [req.params.id, req.user.id]
    )
    res.json({ message: "Réservation supprimée ✅" })
  } catch (error) {
    console.error("Erreur delete reservation :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

export default router