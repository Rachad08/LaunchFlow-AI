import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

export default function Register() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleRegister = async () => {
    if (!name || !email || !password) {
      setError("Remplis tous les champs.")
      return
    }

    if (password.length < 6) {
      setError("Le mot de passe doit contenir au moins 6 caractères.")
      return
    }

    setLoading(true)
    setError("")

    try {
      const res = await fetch("http://localhost:5000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password })
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message)
        setLoading(false)
        return
      }

      setSuccess("Compte créé ! Redirection...")
      setTimeout(() => navigate("/login"), 1500)

    } catch {
      setError("Impossible de contacter le serveur.")
      setLoading(false)
    }
  }

  return (
    <div style={styles.page}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />

      <div style={styles.card}>
        {/* Logo */}
        <div style={styles.logoArea}>
          <span style={styles.logo}>LaunchFlow</span>
          <span style={styles.logoAccent}> AI</span>
          <div style={styles.logoLine} />
        </div>

        <p style={styles.subtitle}>Crée ton espace entreprise</p>

        {/* Champs */}
        <div style={styles.field}>
          <label style={styles.label}>Nom complet</label>
          <input
            style={styles.input}
            type="text"
            placeholder="Nelson Eklou"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Adresse e-mail</label>
          <input
            style={styles.input}
            type="email"
            placeholder="nelson@exemple.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Mot de passe</label>
          <input
            style={styles.input}
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleRegister()}
          />
          <p style={styles.hint}>Minimum 6 caractères</p>
        </div>

        {/* Erreur / Succès */}
        {error && <p style={styles.error}>{error}</p>}
        {success && <p style={styles.success}>{success}</p>}

        {/* Bouton */}
        <button
          style={{ ...styles.button, opacity: loading ? 0.7 : 1 }}
          onClick={handleRegister}
          disabled={loading}
        >
          {loading ? "Création..." : "Créer mon compte"}
        </button>

        {/* Lien login */}
        <p style={styles.linkText}>
          Déjà un compte ?{" "}
          <Link to="/login" style={styles.link}>Se connecter</Link>
        </p>
      </div>
    </div>
  )
}

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#0A0A0A",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Inter', sans-serif",
  },
  card: {
    backgroundColor: "#111111",
    border: "1px solid #2a2a2a",
    borderRadius: "16px",
    padding: "48px 40px",
    width: "100%",
    maxWidth: "420px",
    boxShadow: "0 0 60px rgba(212, 175, 55, 0.06)",
  },
  logoArea: {
    textAlign: "center",
    marginBottom: "8px",
  },
  logo: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "28px",
    fontWeight: "600",
    color: "#FFFFFF",
  },
  logoAccent: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "28px",
    fontWeight: "600",
    color: "#D4AF37",
  },
  logoLine: {
    height: "2px",
    width: "48px",
    backgroundColor: "#D4AF37",
    margin: "10px auto 0",
    borderRadius: "2px",
  },
  subtitle: {
    textAlign: "center",
    color: "#888888",
    fontSize: "14px",
    marginBottom: "32px",
    fontWeight: "300",
  },
  field: {
    marginBottom: "20px",
  },
  label: {
    display: "block",
    color: "#AAAAAA",
    fontSize: "13px",
    marginBottom: "8px",
    fontWeight: "500",
  },
  input: {
    width: "100%",
    padding: "12px 16px",
    backgroundColor: "#1A1A1A",
    border: "1px solid #2a2a2a",
    borderRadius: "8px",
    color: "#FFFFFF",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "'Inter', sans-serif",
  },
  hint: {
    color: "#555555",
    fontSize: "12px",
    marginTop: "6px",
  },
  error: {
    color: "#FF6B6B",
    fontSize: "13px",
    marginBottom: "16px",
    textAlign: "center",
  },
  success: {
    color: "#D4AF37",
    fontSize: "13px",
    marginBottom: "16px",
    textAlign: "center",
  },
  button: {
    width: "100%",
    padding: "13px",
    backgroundColor: "#D4AF37",
    color: "#0A0A0A",
    border: "none",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    fontFamily: "'Inter', sans-serif",
    marginBottom: "20px",
    transition: "opacity 0.2s",
  },
  linkText: {
    textAlign: "center",
    color: "#666666",
    fontSize: "13px",
  },
  link: {
    color: "#D4AF37",
    textDecoration: "none",
    fontWeight: "500",
  },
}