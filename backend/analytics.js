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

// GET — statistiques globales
router.get("/stats", auth, async (req, res) => {
  try {
    const [clients] = await db.execute(
      "SELECT COUNT(*) as total FROM clients WHERE user_id = ?",
      [req.user.id]
    )
    const [reservations] = await db.execute(
      "SELECT COUNT(*) as total FROM reservations WHERE user_id = ?",
      [req.user.id]
    )
    const [factures] = await db.execute(
      "SELECT COUNT(*) as total, SUM(total) as revenus FROM factures WHERE user_id = ?",
      [req.user.id]
    )
    const [facturesPayees] = await db.execute(
      "SELECT SUM(total) as revenus FROM factures WHERE user_id = ? AND status = 'payée'",
      [req.user.id]
    )
    const [clientsParMois] = await db.execute(
      `SELECT DATE_FORMAT(created_at, '%Y-%m') as mois, COUNT(*) as total 
       FROM clients WHERE user_id = ? 
       GROUP BY mois ORDER BY mois DESC LIMIT 6`,
      [req.user.id]
    )
    const [reservationsParMois] = await db.execute(
      `SELECT DATE_FORMAT(created_at, '%Y-%m') as mois, COUNT(*) as total 
       FROM reservations WHERE user_id = ? 
       GROUP BY mois ORDER BY mois DESC LIMIT 6`,
      [req.user.id]
    )
    const [facturesParStatut] = await db.execute(
      `SELECT status, COUNT(*) as total, SUM(total) as montant 
       FROM factures WHERE user_id = ? 
       GROUP BY status`,
      [req.user.id]
    )

    res.json({
      clients: clients[0].total,
      reservations: reservations[0].total,
      factures: factures[0].total,
      revenus: factures[0].revenus || 0,
      revenus_payes: facturesPayees[0].revenus || 0,
      clients_par_mois: clientsParMois,
      reservations_par_mois: reservationsParMois,
      factures_par_statut: facturesParStatut,
    })
  } catch (error) {
    console.error("Erreur analytics :", error.message)
    res.status(500).json({ message: "Erreur serveur" })
  }
})

export default router