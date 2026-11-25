import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

export default function Dashboard() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const name = localStorage.getItem("name") || "Utilisateur"
  const token = localStorage.getItem("token")
  const devise = localStorage.getItem("devise") || "FCFA"
  const [activeMenu, setActiveMenu] = useState("dashboard")
  const [stats, setStats] = useState(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://localhost:5000/analytics/stats", {
          headers: { Authorization: `Bearer ${token}` }
        })
        const data = await res.json()
        setStats(data)
      } catch {
        console.error("Erreur stats dashboard")
      }
    }
    fetchStats()
  }, [token])

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("name")
    navigate("/login")
  }

  const statsCards = [
    { label: t("clients.titre"), value: stats?.clients ?? "—", icon: "👥", color: "#7c3aed" },
    { label: "Revenus", value: stats ? `${parseFloat(stats.revenus).toLocaleString("fr-FR")} ${devise}` : "—", icon: "💰", color: "#a855f7" },
    { label: t("reservations.titre"), value: stats?.reservations ?? "—", icon: "📅", color: "#7c3aed" },
    { label: t("factures.titre"), value: stats?.factures ?? "—", icon: "🧾", color: "#a855f7" },
  ]

  const agents = [
    { name: "LaunchIA Support", desc: "Répond aux questions clients", status: "actif", icon: "✦" },
    { name: "Agent Commercial", desc: "Convertit les prospects", status: "bientôt", icon: "◆" },
    { name: "Agent Marketing", desc: "Gère vos campagnes", status: "bientôt", icon: "◈" },
    { name: "Agent Comptable", desc: "Factures & paiements", status: "bientôt", icon: "◉" },
  ]

  const tools = [
    { name: t("nav.chat"), icon: "✦", desc: "Parler à LaunchIA", action: () => navigate("/chat"), color: "#7c3aed" },
    { name: t("nav.clients"), icon: "👥", desc: "Gérer vos clients", action: () => navigate("/clients"), color: "#a855f7" },
    { name: t("nav.reservations"), icon: "📅", desc: "Voir les réservations", action: () => navigate("/reservations"), color: "#7c3aed" },
    { name: t("nav.facturation"), icon: "🧾", desc: "Créer des factures", action: () => navigate("/factures"), color: "#a855f7" },
    { name: t("nav.analytics"), icon: "📊", desc: "Voir vos stats", action: () => navigate("/analytics"), color: "#7c3aed" },
    { name: "Notifications", icon: "🔔", desc: "Vos alertes", action: () => navigate("/notifications"), color: "#a855f7" },
  ]

  const menuItems = [
    { id: "dashboard", label: t("nav.dashboard"), icon: "⊞" },
    { id: "chat", label: t("nav.chat"), icon: "✦" },
    { id: "clients", label: t("nav.clients"), icon: "👥" },
    { id: "reservations", label: t("nav.reservations"), icon: "📅" },
    { id: "facturation", label: t("nav.facturation"), icon: "🧾" },
    { id: "analytics", label: t("nav.analytics"), icon: "📊" },
    { id: "notifications", label: "Notifications", icon: "🔔" },
    { id: "parametres", label: t("nav.parametres"), icon: "⚙️" },
    { id: "generer-site", label: "Mon site", icon: "🌐" },
  ]

  return (
    <div style={styles.page}>
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <div>
          <div style={styles.logoArea}>
            <span style={styles.logo}>LaunchFlow</span>
            <span style={styles.logoAccent}> AI</span>
            <div style={styles.logoLine} />
          </div>

          {/* Avatar cliquable vers profil */}
          <div style={styles.userCard} onClick={() => navigate("/profil")}>
            <div style={styles.avatar}>{name[0].toUpperCase()}</div>
            <div>
              <p style={styles.userName}>{name}</p>
              <p style={styles.userRole}>✦ Pro Plan</p>
            </div>
            <span style={styles.profileArrow}>›</span>
          </div>

          <nav>
            {menuItems.map((item) => (
              <button
                key={item.id}
                style={{
                  ...styles.menuItem,
                  ...(activeMenu === item.id ? styles.menuItemActive : {})
                }}
                onClick={() => {
                  if (item.id === "chat") navigate("/chat")
                  else if (item.id === "clients") navigate("/clients")
                  else if (item.id === "reservations") navigate("/reservations")
                  else if (item.id === "facturation") navigate("/factures")
                  else if (item.id === "analytics") navigate("/analytics")
                  else if (item.id === "notifications") navigate("/notifications")
                  else if (item.id === "parametres") navigate("/parametres")
                  else if (item.id === "generer-site") navigate("/generer-site")
                  else setActiveMenu(item.id)
                }}
              >
                <span style={styles.menuIcon}>{item.icon}</span>
                {item.label}
                {activeMenu === item.id && <div style={styles.menuDot} />}
              </button>
            ))}
          </nav>
        </div>

        <button style={styles.logoutBtn} onClick={handleLogout}>
          ⏻ {t("nav.deconnexion")}
        </button>
      </div>

      {/* MAIN */}
      <div style={styles.main}>

        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.headerTitle}>{t("dashboard.bonjour")}, {name} 👋</h1>
            <p style={styles.headerSub}>{t("dashboard.apercu")}</p>
          </div>
          <button style={styles.chatBtn} onClick={() => navigate("/chat")}>
            ✦ {t("dashboard.ouvrir_ia")}
          </button>
        </div>

        {/* Content */}
        <div style={styles.content}>

          {/* Stats */}
          <div style={styles.statsGrid}>
            {statsCards.map((stat, i) => (
              <div key={i} style={styles.statCard}>
                <div style={styles.statTop}>
                  <span style={styles.statIcon}>{stat.icon}</span>
                  <span style={{ ...styles.statBadge, borderColor: stat.color + "44", color: stat.color }}>
                    Live
                  </span>
                </div>
                <p style={styles.statValue}>{stat.value}</p>
                <p style={styles.statLabel}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Agents + Outils */}
          <div style={styles.grid2}>

            {/* Agents */}
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <h2 style={styles.cardTitle}>{t("dashboard.agents_actifs")}</h2>
                <span style={styles.cardBadge}>4 agents</span>
              </div>
              <div style={styles.agentList}>
                {agents.map((agent, i) => (
                  <div key={i} style={styles.agentItem}>
                    <div style={{
                      ...styles.agentIcon,
                      background: agent.status === "actif"
                        ? "linear-gradient(135deg, #7c3aed, #a855f7)"
                        : "#1e1e3a"
                    }}>
                      {agent.icon}
                    </div>
                    <div style={styles.agentInfo}>
                      <p style={styles.agentName}>{agent.name}</p>
                      <p style={styles.agentDesc}>{agent.desc}</p>
                    </div>
                    <span style={{
                      ...styles.agentStatus,
                      backgroundColor: agent.status === "actif" ? "#22c55e11" : "#1e1e3a",
                      color: agent.status === "actif" ? "#22c55e" : "#4a4a6a",
                      borderColor: agent.status === "actif" ? "#22c55e33" : "#2a2a4a",
                    }}>
                      {agent.status === "actif" ? "● Actif" : "Bientôt"}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Outils */}
            <div style={styles.card}>
              <div style={styles.cardHeader}>
                <h2 style={styles.cardTitle}>{t("dashboard.acces_rapide")}</h2>
              </div>
              <div style={styles.toolsGrid}>
                {tools.map((tool, i) => (
                  <button key={i} style={styles.toolItem} onClick={tool.action}>
                    <span style={styles.toolIcon}>{tool.icon}</span>
                    <p style={styles.toolName}>{tool.name}</p>
                    <p style={styles.toolDesc}>{tool.desc}</p>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Activité récente */}
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <h2 style={styles.cardTitle}>{t("dashboard.activite_recente")}</h2>
              <button style={styles.voirToutBtn} onClick={() => navigate("/analytics")}>
                Voir tout →
              </button>
            </div>
            {stats ? (
              <div style={styles.recentStats}>
                <div style={styles.recentItem}>
                  <span style={styles.recentIcon}>💰</span>
                  <div>
                    <p style={styles.recentLabel}>Revenus encaissés</p>
                    <p style={styles.recentValue}>{parseFloat(stats.revenus_payes || 0).toLocaleString("fr-FR")} {devise}</p>
                  </div>
                </div>
                <div style={styles.recentItem}>
                  <span style={styles.recentIcon}>👥</span>
                  <div>
                    <p style={styles.recentLabel}>Total clients</p>
                    <p style={styles.recentValue}>{stats.clients}</p>
                  </div>
                </div>
                <div style={styles.recentItem}>
                  <span style={styles.recentIcon}>📅</span>
                  <div>
                    <p style={styles.recentLabel}>Total réservations</p>
                    <p style={styles.recentValue}>{stats.reservations}</p>
                  </div>
                </div>
                <div style={styles.recentItem}>
                  <span style={styles.recentIcon}>🧾</span>
                  <div>
                    <p style={styles.recentLabel}>Total factures</p>
                    <p style={styles.recentValue}>{stats.factures}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div style={styles.emptyState}>
                <p style={styles.emptyIcon}>◈</p>
                <p style={styles.emptyText}>{t("dashboard.aucune_activite")}</p>
                <button style={styles.emptyBtn} onClick={() => navigate("/chat")}>
                  ✦ {t("dashboard.lancer_ia")}
                </button>
              </div>
            )}
          </div>

        </div>
      </div>

      <style>{`
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #08080f; }
        ::-webkit-scrollbar-thumb { background: #7c3aed; border-radius: 2px; }
        button:hover { opacity: 0.85; }
      `}</style>
    </div>
  )
}

const styles = {
  page: { display: "flex", height: "100vh", backgroundColor: "#08080f", fontFamily: "'Inter', sans-serif", color: "#ffffff", overflow: "hidden" },
  sidebar: { width: "240px", backgroundColor: "#0d0d1a", borderRight: "1px solid #1e1e3a", padding: "24px 12px", display: "flex", flexDirection: "column", justifyContent: "space-between", flexShrink: 0 },
  logoArea: { marginBottom: "20px", padding: "0 8px" },
  logo: { fontSize: "18px", fontWeight: "700", color: "#ffffff" },
  logoAccent: { fontSize: "18px", fontWeight: "700", background: "linear-gradient(135deg, #7c3aed, #a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  logoLine: { height: "1px", background: "linear-gradient(90deg, #7c3aed33, transparent)", marginTop: "16px" },
  userCard: { display: "flex", alignItems: "center", gap: "10px", padding: "10px", backgroundColor: "#13132a", borderRadius: "10px", border: "1px solid #1e1e3a", marginBottom: "20px", cursor: "pointer" },
  avatar: { width: "34px", height: "34px", borderRadius: "50%", background: "linear-gradient(135deg, #7c3aed, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: "600", flexShrink: 0 },
  userName: { fontSize: "13px", fontWeight: "500", color: "#ffffff", margin: 0 },
  userRole: { fontSize: "11px", color: "#a855f7", margin: 0, marginTop: "2px" },
  profileArrow: { marginLeft: "auto", color: "#4a4a6a", fontSize: "18px" },
  menuItem: { width: "100%", padding: "10px 12px", backgroundColor: "transparent", border: "none", borderRadius: "8px", color: "#4a4a6a", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif", textAlign: "left", display: "flex", alignItems: "center", gap: "10px", marginBottom: "2px", position: "relative" },
  menuItemActive: { backgroundColor: "#13132a", color: "#ffffff", border: "1px solid #1e1e3a" },
  menuIcon: { fontSize: "14px", width: "18px", textAlign: "center" },
  menuDot: { width: "4px", height: "4px", borderRadius: "50%", backgroundColor: "#7c3aed", marginLeft: "auto" },
  logoutBtn: { width: "100%", padding: "10px", backgroundColor: "transparent", border: "1px solid #3a1a1a", borderRadius: "8px", color: "#ef4444", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontWeight: "500" },
  main: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" },
  header: { padding: "20px 28px", borderBottom: "1px solid #1e1e3a", backgroundColor: "#0d0d1a", display: "flex", justifyContent: "space-between", alignItems: "center" },
  headerTitle: { fontSize: "20px", fontWeight: "700", margin: 0 },
  headerSub: { fontSize: "13px", color: "#4a4a6a", margin: 0, marginTop: "4px" },
  chatBtn: { padding: "10px 20px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", border: "none", borderRadius: "10px", color: "#ffffff", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  content: { flex: 1, overflowY: "auto", padding: "24px 28px", display: "flex", flexDirection: "column", gap: "20px" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" },
  statCard: { backgroundColor: "#0d0d1a", border: "1px solid #1e1e3a", borderRadius: "12px", padding: "20px" },
  statTop: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" },
  statIcon: { fontSize: "20px" },
  statBadge: { fontSize: "11px", padding: "2px 8px", border: "1px solid", borderRadius: "20px" },
  statValue: { fontSize: "24px", fontWeight: "700", margin: 0, marginBottom: "4px" },
  statLabel: { fontSize: "12px", color: "#4a4a6a", margin: 0 },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" },
  card: { backgroundColor: "#0d0d1a", border: "1px solid #1e1e3a", borderRadius: "12px", padding: "20px" },
  cardHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" },
  cardTitle: { fontSize: "15px", fontWeight: "600", margin: 0 },
  cardBadge: { fontSize: "11px", padding: "3px 10px", backgroundColor: "#7c3aed22", border: "1px solid #7c3aed44", borderRadius: "20px", color: "#a855f7" },
  voirToutBtn: { fontSize: "12px", color: "#a855f7", backgroundColor: "transparent", border: "none", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  agentList: { display: "flex", flexDirection: "column", gap: "10px" },
  agentItem: { display: "flex", alignItems: "center", gap: "12px", padding: "10px", backgroundColor: "#13132a", borderRadius: "8px", border: "1px solid #1e1e3a" },
  agentIcon: { width: "32px", height: "32px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", flexShrink: 0 },
  agentInfo: { flex: 1 },
  agentName: { fontSize: "12px", fontWeight: "500", color: "#ffffff", margin: 0 },
  agentDesc: { fontSize: "11px", color: "#4a4a6a", margin: 0, marginTop: "2px" },
  agentStatus: { fontSize: "11px", padding: "3px 8px", border: "1px solid", borderRadius: "20px", flexShrink: 0 },
  toolsGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" },
  toolItem: { padding: "14px 10px", backgroundColor: "#13132a", border: "1px solid #1e1e3a", borderRadius: "10px", cursor: "pointer", fontFamily: "'Inter', sans-serif", textAlign: "center" },
  toolIcon: { fontSize: "20px", display: "block", marginBottom: "6px" },
  toolName: { fontSize: "12px", fontWeight: "500", color: "#ffffff", margin: 0 },
  toolDesc: { fontSize: "10px", color: "#4a4a6a", margin: 0, marginTop: "2px" },
  recentStats: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" },
  recentItem: { display: "flex", alignItems: "center", gap: "12px", padding: "16px", backgroundColor: "#13132a", borderRadius: "10px", border: "1px solid #1e1e3a" },
  recentIcon: { fontSize: "24px", flexShrink: 0 },
  recentLabel: { fontSize: "11px", color: "#4a4a6a", margin: 0, marginBottom: "4px" },
  recentValue: { fontSize: "16px", fontWeight: "700", margin: 0, color: "#ffffff" },
  emptyState: { display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 20px" },
  emptyIcon: { fontSize: "32px", color: "#7c3aed", marginBottom: "12px" },
  emptyText: { fontSize: "15px", fontWeight: "500", margin: 0, marginBottom: "20px" },
  emptyBtn: { padding: "10px 24px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", border: "none", borderRadius: "8px", color: "#ffffff", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
}