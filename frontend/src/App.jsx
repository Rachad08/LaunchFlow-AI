import { useState, useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import ReactMarkdown from "react-markdown"

export default function App() {
  const [messages, setMessages] = useState([
    { role: "ai", text: "Bonjour 👋 Je suis **LaunchIA**, votre agent business.\n\nJe peux **agir directement** sur vos données :\n- 👥 Ajouter/lister vos clients\n- 📅 Créer des réservations\n- 🧾 Générer des factures\n- 📊 Afficher vos stats\n\nDites-moi ce que vous voulez accomplir !" }
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)
  const navigate = useNavigate()
  const { t } = useTranslation()
  const name = localStorage.getItem("name") || "Utilisateur"
  const token = localStorage.getItem("token")

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages, loading])

  const sendMessage = async () => {
    if (!input.trim() || loading) return

    const userMessage = input
    const updatedMessages = [...messages, { role: "user", text: userMessage }]
    setMessages(updatedMessages)
    setInput("")
    setLoading(true)

    try {
      const res = await fetch("http://localhost:5000/agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          message: userMessage,
          history: messages
        })
      })

      const data = await res.json()

      // Si c'est une action avec résultat
      if (data.action) {
        let replyText = ""

        if (data.message_avant) replyText += data.message_avant + "\n\n"

        // Formater le résultat selon l'action
        if (data.result?.success) {
          replyText += `✅ **${data.result.message}**`
        } else if (Array.isArray(data.result)) {
          replyText += formatResult(data.action, data.result)
        } else if (data.result && typeof data.result === "object") {
          replyText += formatStats(data.result)
        }

        if (data.message_apres) replyText += "\n\n" + data.message_apres

        setMessages((prev) => [...prev, { role: "ai", text: replyText }])
      } else {
        setMessages((prev) => [...prev, { role: "ai", text: data.reply }])
      }

    } catch {
      setMessages((prev) => [...prev, { role: "ai", text: "❌ Erreur de connexion au serveur." }])
    }

    setLoading(false)
  }

  const formatResult = (action, data) => {
    if (data.length === 0) return "Aucun résultat trouvé."

    if (action === "lister_clients") {
      return `**${data.length} client(s) :**\n` + data.map(c =>
        `- **${c.name}** — ${c.email || "pas d'email"} — *${c.status}*`
      ).join("\n")
    }

    if (action === "lister_reservations") {
      return `**${data.length} réservation(s) :**\n` + data.map(r =>
        `- **${r.title}** — ${new Date(r.date).toLocaleDateString("fr-FR")} à ${r.time?.slice(0, 5)} — *${r.status}*`
      ).join("\n")
    }

    if (action === "lister_factures") {
      return `**${data.length} facture(s) :**\n` + data.map(f =>
        `- **${f.numero}** — ${f.titre} — ${parseFloat(f.total).toLocaleString("fr-FR")} — *${f.status}*`
      ).join("\n")
    }

    return JSON.stringify(data, null, 2)
  }

  const formatStats = (stats) => {
    if (stats.clients !== undefined) {
      return `📊 **Statistiques de votre entreprise :**\n\n` +
        `- 👥 Clients : **${stats.clients}**\n` +
        `- 📅 Réservations : **${stats.reservations}**\n` +
        `- 🧾 Factures : **${stats.factures}**\n` +
        `- 💰 Revenus total : **${parseFloat(stats.revenus_total).toLocaleString("fr-FR")}**\n` +
        `- ✅ Revenus encaissés : **${parseFloat(stats.revenus_encaisses).toLocaleString("fr-FR")}**`
    }
    return JSON.stringify(stats, null, 2)
  }

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("name")
    navigate("/login")
  }

  const clearChat = () => {
    setMessages([{ role: "ai", text: "Nouvelle session démarrée. Que puis-je faire pour vous ?" }])
  }

  const suggestions = [
    { label: "📊 Mes stats", message: "Montre-moi mes statistiques" },
    { label: "👥 Mes clients", message: "Liste mes clients" },
    { label: "📅 Réservations", message: "Montre mes réservations" },
    { label: "🧾 Factures", message: "Liste mes factures" },
  ]

  return (
    <div style={styles.page}>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />

      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <div>
          <div style={styles.logoArea}>
            <span style={styles.logo}>LaunchFlow</span>
            <span style={styles.logoAccent}> AI</span>
            <div style={styles.logoLine} />
          </div>

          <div style={styles.userCard}>
            <div style={styles.avatar}>{name[0].toUpperCase()}</div>
            <div>
              <p style={styles.userName}>{name}</p>
              <p style={styles.userRole}>✦ Pro Plan</p>
            </div>
          </div>

          <button style={styles.newChat} onClick={clearChat}>
            + Nouvelle session
          </button>

          <div style={styles.sideSection}>
            <p style={styles.sideLabel}>NAVIGATION</p>
            {[
              { label: t("nav.dashboard"), icon: "⊞", path: "/dashboard" },
              { label: t("nav.clients"), icon: "👥", path: "/clients" },
              { label: t("nav.reservations"), icon: "📅", path: "/reservations" },
              { label: t("nav.facturation"), icon: "🧾", path: "/factures" },
              { label: t("nav.analytics"), icon: "📊", path: "/analytics" },
              { label: "Mon site", icon: "🌐", path: "/generer-site" },
            ].map((item) => (
              <button key={item.path} style={styles.navItem} onClick={() => navigate(item.path)}>
                <span>{item.icon}</span> {item.label}
              </button>
            ))}
          </div>

          <div style={styles.sideSection}>
            <p style={styles.sideLabel}>AGENT ACTIF</p>
            <div style={styles.agentItem}>
              <div style={styles.agentIcon}>✦</div>
              <div>
                <p style={styles.agentName}>LaunchIA Agent</p>
                <p style={styles.agentStatus}>● En ligne</p>
              </div>
            </div>
          </div>
        </div>

        <button style={styles.logoutBtn} onClick={handleLogout}>
          ⏻ {t("nav.deconnexion")}
        </button>
      </div>

      {/* CHAT */}
      <div style={styles.chatArea}>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <div style={styles.headerAvatar}>✦</div>
            <div>
              <p style={styles.headerTitle}>LaunchIA Agent</p>
              <p style={styles.headerSub}>Dis-moi ce que tu veux accomplir — je m'occupe du reste</p>
            </div>
          </div>
          <div style={styles.statusBadge}>● Actif</div>
        </div>

        {/* Messages */}
        <div style={styles.messages}>
          {messages.map((msg, index) => (
            <div key={index} style={msg.role === "user" ? styles.userRow : styles.aiRow}>
              {msg.role === "ai" && (
                <div style={styles.aiAvatar}>✦</div>
              )}
              <div style={msg.role === "user" ? styles.userBubble : styles.aiBubble}>
                {msg.role === "ai" ? (
                  <div style={styles.markdownContent}>
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </div>
                ) : (
                  msg.text
                )}
              </div>
              {msg.role === "user" && (
                <div style={styles.userAvatar}>{name[0].toUpperCase()}</div>
              )}
            </div>
          ))}

          {loading && (
            <div style={styles.aiRow}>
              <div style={styles.aiAvatar}>✦</div>
              <div style={styles.aiBubble}>
                <div style={styles.typingDots}>
                  <span style={styles.dot1}>●</span>
                  <span style={styles.dot2}>●</span>
                  <span style={styles.dot3}>●</span>
                </div>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div style={styles.suggestions}>
            {suggestions.map((s, i) => (
              <button
                key={i}
                style={styles.suggestionBtn}
                onClick={() => {
                  setInput(s.message)
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div style={styles.inputArea}>
          <input
            style={styles.input}
            placeholder="Ex: Ajoute un client Jean Dupont, liste mes factures, mes stats..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            autoFocus
          />
          <button
            style={{ ...styles.sendBtn, opacity: loading ? 0.5 : 1 }}
            onClick={sendMessage}
            disabled={loading}
          >
            ➤
          </button>
        </div>
      </div>

      <style>{`
        @keyframes blink1 { 0%, 100% { opacity: 0.3; } 33% { opacity: 1; } }
        @keyframes blink2 { 0%, 100% { opacity: 0.3; } 66% { opacity: 1; } }
        @keyframes blink3 { 0%, 100% { opacity: 0.3; } 100% { opacity: 1; } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #08080f; }
        ::-webkit-scrollbar-thumb { background: #7c3aed; border-radius: 2px; }
        input::placeholder { color: #4a4a6a; }
      `}</style>
    </div>
  )
}

const styles = {
  page: { display: "flex", height: "100vh", backgroundColor: "#08080f", fontFamily: "'Inter', sans-serif", color: "#ffffff", overflow: "hidden" },
  sidebar: { width: "270px", backgroundColor: "#0d0d1a", borderRight: "1px solid #1e1e3a", padding: "24px 16px", display: "flex", flexDirection: "column", justifyContent: "space-between", flexShrink: 0, overflowY: "auto" },
  logoArea: { marginBottom: "20px" },
  logo: { fontSize: "18px", fontWeight: "700", color: "#ffffff" },
  logoAccent: { fontSize: "18px", fontWeight: "700", background: "linear-gradient(135deg, #7c3aed, #a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  logoLine: { height: "1px", background: "linear-gradient(90deg, #7c3aed33, transparent)", marginTop: "12px" },
  userCard: { display: "flex", alignItems: "center", gap: "10px", padding: "10px", backgroundColor: "#13132a", borderRadius: "10px", border: "1px solid #1e1e3a", marginBottom: "16px", cursor: "pointer" },
  avatar: { width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(135deg, #7c3aed, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "600", flexShrink: 0 },
  userName: { fontSize: "13px", fontWeight: "500", color: "#ffffff", margin: 0 },
  userRole: { fontSize: "11px", color: "#a855f7", margin: 0, marginTop: "2px" },
  newChat: { width: "100%", padding: "10px 14px", background: "linear-gradient(135deg, #7c3aed22, #a855f722)", border: "1px solid #7c3aed55", borderRadius: "8px", color: "#a855f7", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif", marginBottom: "20px", textAlign: "left", fontWeight: "500" },
  sideSection: { marginBottom: "20px" },
  sideLabel: { color: "#3a3a5a", fontSize: "10px", letterSpacing: "2px", marginBottom: "8px", fontWeight: "600" },
  navItem: { width: "100%", padding: "8px 10px", backgroundColor: "transparent", border: "none", borderRadius: "6px", color: "#4a4a6a", fontSize: "12px", cursor: "pointer", fontFamily: "'Inter', sans-serif", textAlign: "left", display: "flex", alignItems: "center", gap: "8px", marginBottom: "2px" },
  agentItem: { display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", backgroundColor: "#13132a", borderRadius: "8px", border: "1px solid #1e1e3a" },
  agentIcon: { width: "32px", height: "32px", borderRadius: "8px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", flexShrink: 0 },
  agentName: { fontSize: "12px", fontWeight: "500", color: "#ffffff", margin: 0 },
  agentStatus: { fontSize: "11px", color: "#22c55e", margin: 0, marginTop: "2px" },
  logoutBtn: { width: "100%", padding: "10px", backgroundColor: "transparent", border: "1px solid #3a1a1a", borderRadius: "8px", color: "#ef4444", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontWeight: "500" },
  chatArea: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" },
  header: { padding: "16px 28px", borderBottom: "1px solid #1e1e3a", display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "#0d0d1a" },
  headerLeft: { display: "flex", alignItems: "center", gap: "12px" },
  headerAvatar: { width: "36px", height: "36px", borderRadius: "50%", background: "linear-gradient(135deg, #7c3aed, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px" },
  headerTitle: { fontSize: "15px", fontWeight: "600", color: "#ffffff", margin: 0 },
  headerSub: { fontSize: "12px", color: "#4a4a6a", margin: 0, marginTop: "2px" },
  statusBadge: { padding: "4px 12px", backgroundColor: "#22c55e11", border: "1px solid #22c55e33", borderRadius: "20px", color: "#22c55e", fontSize: "12px" },
  messages: { flex: 1, overflowY: "auto", padding: "28px", display: "flex", flexDirection: "column", gap: "20px" },
  aiRow: { display: "flex", alignItems: "flex-start", gap: "12px" },
  userRow: { display: "flex", alignItems: "flex-start", gap: "12px", justifyContent: "flex-end" },
  aiAvatar: { width: "32px", height: "32px", borderRadius: "50%", background: "linear-gradient(135deg, #7c3aed, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", flexShrink: 0, marginTop: "2px" },
  userAvatar: { width: "32px", height: "32px", borderRadius: "50%", background: "linear-gradient(135deg, #1e1e3a, #2a2a4a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "600", flexShrink: 0, marginTop: "2px", border: "1px solid #3a3a5a" },
  aiBubble: { backgroundColor: "#13132a", border: "1px solid #1e1e3a", borderRadius: "4px 16px 16px 16px", padding: "14px 18px", fontSize: "14px", lineHeight: "1.7", color: "#e2e2ff", maxWidth: "75%" },
  userBubble: { background: "linear-gradient(135deg, #7c3aed, #a855f7)", borderRadius: "16px 4px 16px 16px", padding: "14px 18px", fontSize: "14px", lineHeight: "1.7", color: "#ffffff", maxWidth: "75%" },
  markdownContent: { fontSize: "14px", lineHeight: "1.7", color: "#e2e2ff" },
  typingDots: { display: "flex", gap: "4px", alignItems: "center" },
  dot1: { color: "#7c3aed", fontSize: "16px", animation: "blink1 1.2s infinite" },
  dot2: { color: "#7c3aed", fontSize: "16px", animation: "blink2 1.2s infinite" },
  dot3: { color: "#7c3aed", fontSize: "16px", animation: "blink3 1.2s infinite" },
  suggestions: { padding: "0 28px 16px", display: "flex", gap: "8px", flexWrap: "wrap" },
  suggestionBtn: { padding: "8px 16px", backgroundColor: "#13132a", border: "1px solid #1e1e3a", borderRadius: "20px", color: "#aaaaaa", fontSize: "12px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  inputArea: { padding: "20px 28px", borderTop: "1px solid #1e1e3a", display: "flex", alignItems: "center", gap: "12px", backgroundColor: "#0d0d1a" },
  input: { flex: 1, padding: "14px 18px", backgroundColor: "#13132a", border: "1px solid #1e1e3a", borderRadius: "12px", color: "#ffffff", fontSize: "14px", outline: "none", fontFamily: "'Inter', sans-serif" },
  sendBtn: { width: "44px", height: "44px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", border: "none", borderRadius: "12px", color: "#ffffff", fontSize: "18px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" },
}