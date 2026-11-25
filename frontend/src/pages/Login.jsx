import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async () => {
    if (!email || !password) {
      setError("Remplis tous les champs.")
      return
    }

    setLoading(true)
    setError("")

    try {
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.message)
        setLoading(false)
        return
      }

      localStorage.setItem("token", data.token)
      localStorage.setItem("name", data.name)
      navigate("/dashboard")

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

        <p style={styles.subtitle}>Connecte-toi à ton espace</p>

        {/* Champs */}
        <div style={styles.field}>
          <label style={styles.label}>Adresse e-mail</label>
          <input
            style={styles.input}
            type="email"
            placeholder="nelson@exemple.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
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
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
          />
        </div>

        {/* Erreur */}
        {error && <p style={styles.error}>{error}</p>}

        {/* Bouton */}
        <button
          style={{ ...styles.button, opacity: loading ? 0.7 : 1 }}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Connexion..." : "Se connecter"}
        </button>

        {/* Lien register */}
        <p style={styles.linkText}>
          Pas encore de compte ?{" "}
          <Link to="/register" style={styles.link}>Créer un compte</Link>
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
  error: {
    color: "#FF6B6B",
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