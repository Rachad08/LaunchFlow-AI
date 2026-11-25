import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

export default function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { t } = useTranslation()
  const token = localStorage.getItem("token")

  const fetchNotifications = async () => {
    try {
      const res = await fetch("http://localhost:5000/notifications", {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      setNotifications(data)
    } catch {
      console.error("Erreur chargement notifications")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchNotifications()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const marquerLu = async (id) => {
    await fetch(`http://localhost:5000/notifications/${id}/lu`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` }
    })
    fetchNotifications()
  }

  const marquerToutLu = async () => {
    await fetch("http://localhost:5000/notifications/lire-tout", {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` }
    })
    fetchNotifications()
  }

  const supprimer = async (id) => {
    await fetch(`http://localhost:5000/notifications/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    })
    fetchNotifications()
  }

  const ajouterTest = async () => {
    await fetch("http://localhost:5000/notifications", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        titre: "Nouvelle réservation",
        message: "Un client vient de faire une réservation pour demain à 10h00.",
        type: "success"
      })
    })
    fetchNotifications()
  }

  const nonLues = notifications.filter(n => !n.lu).length

  const typeColor = {
    info: { bg: "#7c3aed11", border: "#7c3aed33", color: "#a855f7", icon: "ℹ️" },
    success: { bg: "#22c55e11", border: "#22c55e33", color: "#22c55e", icon: "✅" },
    warning: { bg: "#f59e0b11", border: "#f59e0b33", color: "#f59e0b", icon: "⚠️" },
    error: { bg: "#ef444411", border: "#ef444433", color: "#ef4444", icon: "❌" },
  }

  const menuItems = [
    { label: t("nav.dashboard"), icon: "⊞", path: "/dashboard" },
    { label: t("nav.chat"), icon: "✦", path: "/chat" },
    { label: t("nav.clients"), icon: "👥", path: "/clients" },
    { label: t("nav.reservations"), icon: "📅", path: "/reservations" },
    { label: t("nav.facturation"), icon: "🧾", path: "/factures" },
    { label: t("nav.analytics"), icon: "📊", path: "/analytics" },
    { label: "Notifications", icon: "🔔", path: "/notifications", active: true },
    { label: t("nav.parametres"), icon: "⚙️", path: "/parametres" },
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
          {menuItems.map((item) => (
            <button
              key={item.path}
              style={{ ...styles.menuItem, ...(item.active ? styles.menuItemActive : {}) }}
              onClick={() => navigate(item.path)}
            >
              <span>{item.icon}</span> {item.label}
              {item.active && <div style={styles.menuDot} />}
            </button>
          ))}
        </div>
        <button style={styles.logoutBtn} onClick={() => {
          localStorage.removeItem("token")
          localStorage.removeItem("name")
          navigate("/login")
        }}>
          ⏻ {t("nav.deconnexion")}
        </button>
      </div>

      {/* MAIN */}
      <div style={styles.main}>

        {/* Header */}
        <div style={styles.header}>
          <div>
            <h1 style={styles.headerTitle}>Notifications</h1>
            <p style={styles.headerSub}>{nonLues} non lue{nonLues !== 1 ? "s" : ""}</p>
          </div>
          <div style={styles.headerActions}>
            <button style={styles.testBtn} onClick={ajouterTest}>+ Notification test</button>
            {nonLues > 0 && (
              <button style={styles.readAllBtn} onClick={marquerToutLu}>✓ Tout marquer lu</button>
            )}
          </div>
        </div>

        <div style={styles.content}>
          {loading ? (
            <p style={{ color: "#4a4a6a", textAlign: "center", padding: "40px" }}>{t("common.chargement")}</p>
          ) : notifications.length === 0 ? (
            <div style={styles.emptyState}>
              <p style={styles.emptyIcon}>🔔</p>
              <p style={styles.emptyText}>Aucune notification</p>
              <p style={styles.emptyDesc}>Vous verrez ici toutes vos notifications</p>
            </div>
          ) : (
            <div style={styles.list}>
              {notifications.map((n) => (
                <div key={n.id} style={{
                  ...styles.notifItem,
                  backgroundColor: n.lu ? "#0d0d1a" : "#13132a",
                  borderColor: n.lu ? "#1e1e3a" : typeColor[n.type]?.border,
                }}>
                  <div style={styles.notifIcon}>{typeColor[n.type]?.icon}</div>
                  <div style={styles.notifContent}>
                    <div style={styles.notifHeader}>
                      <p style={styles.notifTitre}>{n.titre}</p>
                      {!n.lu && <span style={styles.notifBadge}>Nouveau</span>}
                    </div>
                    <p style={styles.notifMessage}>{n.message}</p>
                    <p style={styles.notifDate}>
                      {new Date(n.created_at).toLocaleDateString("fr-FR")} à {new Date(n.created_at).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                  <div style={styles.notifActions}>
                    {!n.lu && (
                      <button style={styles.luBtn} onClick={() => marquerLu(n.id)}>✓</button>
                    )}
                    <button style={styles.deleteBtn} onClick={() => supprimer(n.id)}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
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
  menuItem: { width: "100%", padding: "10px 12px", backgroundColor: "transparent", border: "none", borderRadius: "8px", color: "#4a4a6a", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif", textAlign: "left", display: "flex", alignItems: "center", gap: "10px", marginBottom: "2px", position: "relative" },
  menuItemActive: { backgroundColor: "#13132a", color: "#ffffff", border: "1px solid #1e1e3a" },
  menuDot: { width: "4px", height: "4px", borderRadius: "50%", backgroundColor: "#7c3aed", marginLeft: "auto" },
  logoutBtn: { width: "100%", padding: "10px", backgroundColor: "transparent", border: "1px solid #3a1a1a", borderRadius: "8px", color: "#ef4444", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  main: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" },
  header: { padding: "20px 28px", borderBottom: "1px solid #1e1e3a", backgroundColor: "#0d0d1a", display: "flex", justifyContent: "space-between", alignItems: "center" },
  headerTitle: { fontSize: "20px", fontWeight: "700", margin: 0 },
  headerSub: { fontSize: "13px", color: "#4a4a6a", margin: 0, marginTop: "4px" },
  headerActions: { display: "flex", gap: "12px" },
  testBtn: { padding: "8px 16px", backgroundColor: "transparent", border: "1px solid #1e1e3a", borderRadius: "8px", color: "#4a4a6a", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  readAllBtn: { padding: "8px 16px", backgroundColor: "transparent", border: "1px solid #7c3aed55", borderRadius: "8px", color: "#a855f7", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  content: { flex: 1, overflowY: "auto", padding: "24px 28px" },
  emptyState: { display: "flex", flexDirection: "column", alignItems: "center", padding: "80px 20px" },
  emptyIcon: { fontSize: "48px", marginBottom: "16px" },
  emptyText: { fontSize: "16px", fontWeight: "500", margin: 0, marginBottom: "8px" },
  emptyDesc: { fontSize: "13px", color: "#4a4a6a", margin: 0 },
  list: { display: "flex", flexDirection: "column", gap: "12px" },
  notifItem: { display: "flex", alignItems: "flex-start", gap: "16px", padding: "16px 20px", border: "1px solid", borderRadius: "12px", transition: "all 0.2s" },
  notifIcon: { fontSize: "20px", flexShrink: 0, marginTop: "2px" },
  notifContent: { flex: 1 },
  notifHeader: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" },
  notifTitre: { fontSize: "14px", fontWeight: "600", margin: 0 },
  notifBadge: { fontSize: "10px", padding: "2px 8px", backgroundColor: "#7c3aed22", border: "1px solid #7c3aed44", borderRadius: "20px", color: "#a855f7" },
  notifMessage: { fontSize: "13px", color: "#aaaaaa", margin: 0, marginBottom: "8px", lineHeight: "1.5" },
  notifDate: { fontSize: "11px", color: "#4a4a6a", margin: 0 },
  notifActions: { display: "flex", gap: "8px", flexShrink: 0 },
  luBtn: { padding: "6px 10px", backgroundColor: "#22c55e11", border: "1px solid #22c55e33", borderRadius: "6px", color: "#22c55e", cursor: "pointer", fontSize: "14px" },
  deleteBtn: { padding: "6px 10px", backgroundColor: "#1a0d0d", border: "1px solid #3a1a1a", borderRadius: "6px", cursor: "pointer", fontSize: "14px" },
}