import express from "express"
import jwt from "jsonwebtoken"
import db from "./db.js"

const router = express.Router()

// Middleware pour vérifier le token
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

// GET — récupérer tous les clients
router.get("/", auth, async (req, res) => {
  try {
    const [clients] = await db.execute(
      "SELECT * FROM clients WHERE user_id = ? ORDER BY created_at DESC",
      [req.user.id]
    )
    res.json(clients)
  } catch (error) {
    console.error("Erreur get clients :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// POST — ajouter un client
router.post("/", auth, async (req, res) => {
  try {
    const { name, email, phone, company, status, notes } = req.body

    if (!name) return res.status(400).json({ message: "Le nom est requis" })

    await db.execute(
      "INSERT INTO clients (user_id, name, email, phone, company, status, notes) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [req.user.id, name, email || null, phone || null, company || null, status || "prospect", notes || null]
    )

    res.json({ message: "Client ajouté ✅" })
  } catch (error) {
    console.error("Erreur add client :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// PUT — modifier un client
router.put("/:id", auth, async (req, res) => {
  try {
    const { name, email, phone, company, status, notes } = req.body

    await db.execute(
      "UPDATE clients SET name=?, email=?, phone=?, company=?, status=?, notes=? WHERE id=? AND user_id=?",
      [name, email || null, phone || null, company || null, status, notes || null, req.params.id, req.user.id]
    )

    res.json({ message: "Client modifié ✅" })
  } catch (error) {
    console.error("Erreur update client :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// DELETE — supprimer un client
router.delete("/:id", auth, async (req, res) => {
  try {
    await db.execute(
      "DELETE FROM clients WHERE id=? AND user_id=?",
      [req.params.id, req.user.id]
    )
    res.json({ message: "Client supprimé ✅" })
  } catch (error) {
    console.error("Erreur delete client :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

export default router