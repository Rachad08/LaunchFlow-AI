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

// GET — toutes les factures
router.get("/", auth, async (req, res) => {
  try {
    const [factures] = await db.execute(
      `SELECT f.*, c.name as client_name 
       FROM factures f 
       LEFT JOIN clients c ON f.client_id = c.id 
       WHERE f.user_id = ? 
       ORDER BY f.created_at DESC`,
      [req.user.id]
    )
    res.json(factures)
  } catch (error) {
    console.error("Erreur get factures :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// GET — une facture avec ses items
router.get("/:id", auth, async (req, res) => {
  try {
    const [factures] = await db.execute(
      `SELECT f.*, c.name as client_name 
       FROM factures f 
       LEFT JOIN clients c ON f.client_id = c.id 
       WHERE f.id = ? AND f.user_id = ?`,
      [req.params.id, req.user.id]
    )
    if (factures.length === 0) return res.status(404).json({ message: "Facture introuvable" })

    const [items] = await db.execute(
      "SELECT * FROM facture_items WHERE facture_id = ?",
      [req.params.id]
    )

    res.json({ ...factures[0], items })
  } catch (error) {
    console.error("Erreur get facture :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// POST — créer une facture
router.post("/", auth, async (req, res) => {
  try {
    const { client_id, titre, date_emission, date_echeance, notes, items } = req.body

    if (!titre || !date_emission) {
      return res.status(400).json({ message: "Titre et date sont requis" })
    }

    // Générer numéro de facture
    const [count] = await db.execute(
      "SELECT COUNT(*) as total FROM factures WHERE user_id = ?",
      [req.user.id]
    )
    const numero = `FAC-${String(count[0].total + 1).padStart(4, "0")}`

    // Calculer total
    const total = items?.reduce((sum, item) => sum + (item.quantite * item.prix_unitaire), 0) || 0

    // Créer la facture
    const [result] = await db.execute(
      `INSERT INTO factures (user_id, client_id, numero, titre, date_emission, date_echeance, notes, total) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, client_id || null, numero, titre, date_emission, date_echeance || null, notes || null, total]
    )

    // Ajouter les items
    if (items && items.length > 0) {
      for (const item of items) {
        await db.execute(
          "INSERT INTO facture_items (facture_id, description, quantite, prix_unitaire, total) VALUES (?, ?, ?, ?, ?)",
          [result.insertId, item.description, item.quantite, item.prix_unitaire, item.quantite * item.prix_unitaire]
        )
      }
    }

    res.json({ message: "Facture créée ✅", numero })
  } catch (error) {
    console.error("Erreur create facture :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// PUT — modifier le statut
router.put("/:id/status", auth, async (req, res) => {
  try {
    const { status } = req.body
    await db.execute(
      "UPDATE factures SET status = ? WHERE id = ? AND user_id = ?",
      [status, req.params.id, req.user.id]
    )
    res.json({ message: "Statut mis à jour ✅" })
  } catch (error) {
    console.error("Erreur update status :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

// DELETE — supprimer une facture
router.delete("/:id", auth, async (req, res) => {
  try {
    await db.execute(
      "DELETE FROM factures WHERE id = ? AND user_id = ?",
      [req.params.id, req.user.id]
    )
    res.json({ message: "Facture supprimée ✅" })
  } catch (error) {
    console.error("Erreur delete facture :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

export default router