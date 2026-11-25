import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

export default function Analytics() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const { t } = useTranslation()
  const token = localStorage.getItem("token")
  const devise = localStorage.getItem("devise") || "FCFA"

  const fetchStats = async () => {
    try {
      const res = await fetch("http://localhost:5000/analytics/stats", {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      setStats(data)
    } catch {
      console.error("Erreur chargement analytics")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchStats()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const menuItems = [
    { label: t("nav.dashboard"), icon: "⊞", path: "/dashboard" },
    { label: t("nav.chat"), icon: "✦", path: "/chat" },
    { label: t("nav.clients"), icon: "👥", path: "/clients" },
    { label: t("nav.reservations"), icon: "📅", path: "/reservations" },
    { label: t("nav.facturation"), icon: "🧾", path: "/factures" },
    { label: t("nav.analytics"), icon: "📊", path: "/analytics", active: true },
    { label: t("nav.parametres"), icon: "⚙️", path: "/parametres" },
  ]

  const statCards = stats ? [
    { label: t("clients.titre"), value: stats.clients, icon: "👥", color: "#7c3aed", sub: "Total" },
    { label: t("reservations.titre"), value: stats.reservations, icon: "📅", color: "#a855f7", sub: "Total" },
    { label: t("factures.titre"), value: stats.factures, icon: "🧾", color: "#7c3aed", sub: "Total" },
    { label: "Revenus", value: `${parseFloat(stats.revenus).toLocaleString("fr-FR")} ${devise}`, icon: "💰", color: "#a855f7", sub: "Total facturé" },
    { label: "Revenus encaissés", value: `${parseFloat(stats.revenus_payes).toLocaleString("fr-FR")} ${devise}`, icon: "✅", color: "#22c55e", sub: "Factures payées" },
  ] : []

  const moisLabels = {
    "01": "Jan", "02": "Fév", "03": "Mar", "04": "Avr",
    "05": "Mai", "06": "Jun", "07": "Jul", "08": "Aoû",
    "09": "Sep", "10": "Oct", "11": "Nov", "12": "Déc"
  }

  const formatMois = (mois) => {
    const [, m] = mois.split("-")
    return moisLabels[m] || mois
  }

  const maxClients = stats?.clients_par_mois?.length
    ? Math.max(...stats.clients_par_mois.map(m => m.total))
    : 1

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
            <h1 style={styles.headerTitle}>{t("nav.analytics")}</h1>
            <p style={styles.headerSub}>Vue d'ensemble de votre activité</p>
          </div>
          <button style={styles.refreshBtn} onClick={fetchStats}>↻ Actualiser</button>
        </div>

        <div style={styles.content}>
          {loading ? (
            <p style={{ color: "#4a4a6a", textAlign: "center", padding: "40px" }}>{t("common.chargement")}</p>
          ) : (
            <>
              {/* Stats Cards */}
              <div style={styles.statsGrid}>
                {statCards.map((card, i) => (
                  <div key={i} style={styles.statCard}>
                    <div style={styles.statTop}>
                      <span style={styles.statIcon}>{card.icon}</span>
                      <span style={{ ...styles.statDot, backgroundColor: card.color }} />
                    </div>
                    <p style={styles.statValue}>{card.value}</p>
                    <p style={styles.statLabel}>{card.label}</p>
                    <p style={styles.statSub}>{card.sub}</p>
                  </div>
                ))}
              </div>

              <div style={styles.grid2}>

                {/* Clients par mois */}
                <div style={styles.card}>
                  <h2 style={styles.cardTitle}>Nouveaux clients par mois</h2>
                  {stats?.clients_par_mois?.length === 0 ? (
                    <p style={styles.empty}>Aucune donnée</p>
                  ) : (
                    <div style={styles.chart}>
                      {[...stats.clients_par_mois].reverse().map((m, i) => (
                        <div key={i} style={styles.barGroup}>
                          <div style={styles.barWrapper}>
                            <div style={{
                              ...styles.bar,
                              height: `${(m.total / maxClients) * 120}px`,
                              background: "linear-gradient(180deg, #7c3aed, #a855f7)"
                            }} />
                          </div>
                          <p style={styles.barLabel}>{formatMois(m.mois)}</p>
                          <p style={styles.barValue}>{m.total}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Factures par statut */}
                <div style={styles.card}>
                  <h2 style={styles.cardTitle}>Factures par statut</h2>
                  {stats?.factures_par_statut?.length === 0 ? (
                    <p style={styles.empty}>Aucune donnée</p>
                  ) : (
                    <div style={styles.statutList}>
                      {stats?.factures_par_statut?.map((s, i) => {
                        const colors = {
                          "brouillon": "#888888",
                          "envoyée": "#a855f7",
                          "payée": "#22c55e",
                          "annulée": "#ef4444"
                        }
                        return (
                          <div key={i} style={styles.statutItem}>
                            <div style={styles.statutLeft}>
                              <span style={{ ...styles.statutDot, backgroundColor: colors[s.status] }} />
                              <span style={styles.statutLabel}>{s.status}</span>
                            </div>
                            <div style={styles.statutRight}>
                              <span style={styles.statutCount}>{s.total} facture{s.total > 1 ? "s" : ""}</span>
                              <span style={styles.statutMontant}>{parseFloat(s.montant).toLocaleString("fr-FR")} {devise}</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>

              </div>

              {/* Réservations par mois */}
              <div style={styles.card}>
                <h2 style={styles.cardTitle}>Réservations par mois</h2>
                {stats?.reservations_par_mois?.length === 0 ? (
                  <p style={styles.empty}>Aucune donnée</p>
                ) : (
                  <div style={{ ...styles.chart, justifyContent: "flex-start", gap: "20px" }}>
                    {[...stats.reservations_par_mois].reverse().map((m, i) => (
                      <div key={i} style={styles.reservationItem}>
                        <span style={styles.reservationMois}>{formatMois(m.mois)}</span>
                        <div style={styles.reservationBar}>
                          <div style={{
                            ...styles.reservationFill,
                            width: `${(m.total / Math.max(...stats.reservations_par_mois.map(r => r.total))) * 100}%`
                          }} />
                        </div>
                        <span style={styles.reservationCount}>{m.total}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </>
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
  refreshBtn: { padding: "8px 16px", backgroundColor: "transparent", border: "1px solid #1e1e3a", borderRadius: "8px", color: "#a855f7", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  content: { flex: 1, overflowY: "auto", padding: "24px 28px", display: "flex", flexDirection: "column", gap: "20px" },
  statsGrid: { display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "16px" },
  statCard: { backgroundColor: "#0d0d1a", border: "1px solid #1e1e3a", borderRadius: "12px", padding: "18px" },
  statTop: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" },
  statIcon: { fontSize: "20px" },
  statDot: { width: "8px", height: "8px", borderRadius: "50%" },
  statValue: { fontSize: "22px", fontWeight: "700", margin: 0, marginBottom: "4px" },
  statLabel: { fontSize: "12px", color: "#ffffff", margin: 0, fontWeight: "500" },
  statSub: { fontSize: "11px", color: "#4a4a6a", margin: 0, marginTop: "2px" },
  grid2: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" },
  card: { backgroundColor: "#0d0d1a", border: "1px solid #1e1e3a", borderRadius: "12px", padding: "20px" },
  cardTitle: { fontSize: "15px", fontWeight: "600", margin: 0, marginBottom: "20px" },
  empty: { color: "#4a4a6a", fontSize: "13px", textAlign: "center", padding: "20px" },
  chart: { display: "flex", alignItems: "flex-end", justifyContent: "space-around", height: "160px", gap: "8px" },
  barGroup: { display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", flex: 1 },
  barWrapper: { display: "flex", alignItems: "flex-end", height: "120px" },
  bar: { width: "32px", borderRadius: "4px 4px 0 0", minHeight: "4px", transition: "height 0.3s" },
  barLabel: { fontSize: "11px", color: "#4a4a6a", margin: 0 },
  barValue: { fontSize: "12px", color: "#a855f7", margin: 0, fontWeight: "600" },
  statutList: { display: "flex", flexDirection: "column", gap: "12px" },
  statutItem: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px", backgroundColor: "#13132a", borderRadius: "8px", border: "1px solid #1e1e3a" },
  statutLeft: { display: "flex", alignItems: "center", gap: "10px" },
  statutDot: { width: "10px", height: "10px", borderRadius: "50%" },
  statutLabel: { fontSize: "13px", color: "#ffffff", textTransform: "capitalize" },
  statutRight: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "2px" },
  statutCount: { fontSize: "13px", color: "#cccccc" },
  statutMontant: { fontSize: "12px", color: "#a855f7", fontWeight: "600" },
  reservationItem: { display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" },
  reservationMois: { fontSize: "12px", color: "#4a4a6a", width: "30px" },
  reservationBar: { flex: 1, height: "8px", backgroundColor: "#13132a", borderRadius: "4px", overflow: "hidden" },
  reservationFill: { height: "100%", background: "linear-gradient(90deg, #7c3aed, #a855f7)", borderRadius: "4px" },
  reservationCount: { fontSize: "12px", color: "#a855f7", fontWeight: "600", width: "20px", textAlign: "right" },
}