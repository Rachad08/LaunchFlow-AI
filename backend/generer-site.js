import express from "express"
import jwt from "jsonwebtoken"
import { GoogleGenAI } from "@google/genai"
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

router.post("/", auth, async (req, res) => {
  try {
    const { nom, secteur, description, services, couleur, telephone, email, ville } = req.body

    const prompt = `Tu es un expert en développement web. Génère un site web vitrine complet, moderne et professionnel en HTML/CSS/JS dans un seul fichier.

Informations de l'entreprise :
- Nom : ${nom}
- Secteur : ${secteur}
- Description : ${description}
- Services : ${services}
- Couleur principale : ${couleur}
- Téléphone : ${telephone || "Non renseigné"}
- Email : ${email || "Non renseigné"}
- Ville : ${ville || "Non renseignée"}

INSTRUCTIONS STRICTES :
1. Génère UN SEUL fichier HTML complet avec CSS et JS intégrés
2. Le site doit être moderne, professionnel et responsive
3. Inclure ces sections : Navbar, Hero, Services, À propos, Contact, Footer
4. Utiliser la couleur principale fournie comme couleur d'accent
5. Design dark ou light selon le secteur
6. Animations CSS subtiles
7. Formulaire de contact fonctionnel
8. NE PAS utiliser de frameworks externes (pas de Bootstrap, pas de Tailwind)
9. Tout le CSS doit être dans une balise <style> dans le <head>
10. Tout le JS doit être dans une balise <script> à la fin du <body>
11. Retourne UNIQUEMENT le code HTML complet, sans explications, sans balises markdown

Le site doit être prêt à être utilisé tel quel.`

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    })

    const html = response.candidates?.[0]?.content?.parts?.[0]?.text || ""
    const cleanHtml = html.replace(/```html/g, "").replace(/```/g, "").trim()

    res.json({ html: cleanHtml })

  } catch (error) {
    console.error("Erreur génération site :", error.message)
    res.status(500).json({ message: "Erreur lors de la génération" })
  }
})

export default router