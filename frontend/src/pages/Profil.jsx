import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

export default function Profil() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", bio: "" })
  const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" })
  const [activeTab, setActiveTab] = useState("infos")
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const { t } = useTranslation()
  const name = localStorage.getItem("name") || "Utilisateur"
  const devise = localStorage.getItem("devise") || "FCFA"

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setForm({ name: localStorage.getItem("name") || "", email: "", phone: "", bio: "" })
  }, [])

  const saveInfos = () => {
    localStorage.setItem("name", form.name)
    setSuccess("Profil mis à jour ✅")
    setTimeout(() => setSuccess(""), 3000)
  }

  const savePassword = () => {
    if (!passwords.current) { setError("Entrez votre mot de passe actuel"); return }
    if (passwords.new.length < 6) { setError("Minimum 6 caractères"); return }
    if (passwords.new !== passwords.confirm) { setError("Les mots de passe ne correspondent pas"); return }
    setError("")
    setSuccess("Mot de passe mis à jour ✅")
    setTimeout(() => setSuccess(""), 3000)
  }

  const menuItems = [
    { label: t("nav.dashboard"), icon: "⊞", path: "/dashboard" },
    { label: t("nav.chat"), icon: "✦", path: "/chat" },
    { label: t("nav.clients"), icon: "👥", path: "/clients" },
    { label: t("nav.reservations"), icon: "📅", path: "/reservations" },
    { label: t("nav.facturation"), icon: "🧾", path: "/factures" },
    { label: t("nav.analytics"), icon: "📊", path: "/analytics" },
    { label: "Notifications", icon: "🔔", path: "/notifications" },
    { label: t("nav.parametres"), icon: "⚙️", path: "/parametres" },
  ]

  const tabs = [
    { id: "infos", label: "Informations" },
    { id: "securite", label: "Sécurité" },
    { id: "activite", label: "Activité" },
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
              style={styles.menuItem}
              onClick={() => navigate(item.path)}
            >
              <span>{item.icon}</span> {item.label}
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

        {/* Header avec bannière */}
        <div style={styles.banner}>
          <div style={styles.bannerGlow} />
          <div style={styles.bannerContent}>
            <div style={styles.bigAvatar}>{name[0].toUpperCase()}</div>
            <div>
              <h1 style={styles.profileName}>{name}</h1>
              <p style={styles.profilePlan}>✦ Plan Gratuit · LaunchFlow AI</p>
              <button style={styles.editAvatarBtn}>Changer la photo</button>
            </div>
          </div>
        </div>

        <div style={styles.content}>

          {/* Tabs */}
          <div style={styles.tabs}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                style={{ ...styles.tab, ...(activeTab === tab.id ? styles.tabActive : {}) }}
                onClick={() => { setActiveTab(tab.id); setSuccess(""); setError("") }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {success && <p style={styles.success}>{success}</p>}
          {error && <p style={styles.error}>{error}</p>}

          {/* INFOS */}
          {activeTab === "infos" && (
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>Informations personnelles</h2>
              <div style={styles.formGrid}>
                <div style={styles.field}>
                  <label style={styles.label}>Nom complet</label>
                  <input style={styles.input} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Votre nom" />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Adresse e-mail</label>
                  <input style={styles.input} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="votre@email.com" />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Téléphone</label>
                  <input style={styles.input} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+229 XX XX XX XX" />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Devise préférée</label>
                  <input style={{ ...styles.input, color: "#4a4a6a" }} value={devise} disabled />
                </div>
                <div style={{ ...styles.field, gridColumn: "span 2" }}>
                  <label style={styles.label}>Bio</label>
                  <textarea
                    style={{ ...styles.input, height: "80px", resize: "none" }}
                    value={form.bio}
                    onChange={(e) => setForm({ ...form, bio: e.target.value })}
                    placeholder="Parlez-nous de vous et de votre activité..."
                  />
                </div>
              </div>
              <button style={styles.saveBtn} onClick={saveInfos}>Sauvegarder</button>
            </div>
          )}

          {/* SECURITE */}
          {activeTab === "securite" && (
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>Changer le mot de passe</h2>
              <div style={styles.formGrid}>
                <div style={{ ...styles.field, gridColumn: "span 2" }}>
                  <label style={styles.label}>Mot de passe actuel</label>
                  <input style={styles.input} type="password" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} placeholder="••••••••" />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Nouveau mot de passe</label>
                  <input style={styles.input} type="password" value={passwords.new} onChange={(e) => setPasswords({ ...passwords, new: e.target.value })} placeholder="••••••••" />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>Confirmer</label>
                  <input style={styles.input} type="password" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} placeholder="••••••••" />
                </div>
              </div>
              <button style={styles.saveBtn} onClick={savePassword}>Mettre à jour</button>

              <div style={styles.dangerZone}>
                <h3 style={styles.dangerTitle}>⚠️ Zone dangereuse</h3>
                <div style={styles.dangerItem}>
                  <div>
                    <p style={styles.dangerLabel}>Supprimer mon compte</p>
                    <p style={styles.dangerDesc}>Cette action est irréversible. Toutes vos données seront supprimées.</p>
                  </div>
                  <button style={styles.dangerBtn}>Supprimer</button>
                </div>
              </div>
            </div>
          )}

          {/* ACTIVITE */}
          {activeTab === "activite" && (
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>Résumé d'activité</h2>
              <div style={styles.activityGrid}>
                {[
                  { label: "Membre depuis", value: "2026", icon: "📅" },
                  { label: "Plan actuel", value: "Gratuit", icon: "✦" },
                  { label: "Devise", value: devise, icon: "💰" },
                  { label: "Langue", value: localStorage.getItem("langue") === "en" ? "English" : localStorage.getItem("langue") === "es" ? "Español" : "Français", icon: "🌍" },
                ].map((item, i) => (
                  <div key={i} style={styles.activityCard}>
                    <span style={styles.activityIcon}>{item.icon}</span>
                    <p style={styles.activityValue}>{item.value}</p>
                    <p style={styles.activityLabel}>{item.label}</p>
                  </div>
                ))}
              </div>

              <div style={styles.upgradeCard}>
                <div>
                  <p style={styles.upgradeTitle}>✦ Passez au plan Pro</p>
                  <p style={styles.upgradeDesc}>Débloquez tous les agents IA, factures illimitées et bien plus encore.</p>
                </div>
                <button style={styles.upgradeBtn} onClick={() => navigate("/parametres")}>
                  Voir les plans →
                </button>
              </div>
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
  menuItem: { width: "100%", padding: "10px 12px", backgroundColor: "transparent", border: "none", borderRadius: "8px", color: "#4a4a6a", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif", textAlign: "left", display: "flex", alignItems: "center", gap: "10px", marginBottom: "2px" },
  logoutBtn: { width: "100%", padding: "10px", backgroundColor: "transparent", border: "1px solid #3a1a1a", borderRadius: "8px", color: "#ef4444", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  main: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" },
  banner: { padding: "32px 28px", borderBottom: "1px solid #1e1e3a", backgroundColor: "#0d0d1a", position: "relative", overflow: "hidden" },
  bannerGlow: { position: "absolute", top: "-50px", right: "-50px", width: "300px", height: "300px", background: "radial-gradient(circle, rgba(124,58,237,0.15) 0%, transparent 70%)", pointerEvents: "none" },
  bannerContent: { display: "flex", alignItems: "center", gap: "24px", position: "relative" },
  bigAvatar: { width: "80px", height: "80px", borderRadius: "50%", background: "linear-gradient(135deg, #7c3aed, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", fontWeight: "700", flexShrink: 0, border: "3px solid #7c3aed44" },
  profileName: { fontSize: "24px", fontWeight: "700", margin: 0, marginBottom: "4px" },
  profilePlan: { fontSize: "13px", color: "#a855f7", margin: 0, marginBottom: "12px" },
  editAvatarBtn: { padding: "6px 16px", backgroundColor: "transparent", border: "1px solid #2a2a4a", borderRadius: "6px", color: "#aaaaaa", fontSize: "12px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  content: { flex: 1, overflowY: "auto", padding: "24px 28px" },
  tabs: { display: "flex", gap: "4px", marginBottom: "24px", backgroundColor: "#0d0d1a", padding: "4px", borderRadius: "10px", border: "1px solid #1e1e3a", width: "fit-content" },
  tab: { padding: "8px 20px", backgroundColor: "transparent", border: "none", borderRadius: "8px", color: "#4a4a6a", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontWeight: "500" },
  tabActive: { backgroundColor: "#13132a", color: "#ffffff", border: "1px solid #1e1e3a" },
  success: { color: "#22c55e", fontSize: "13px", marginBottom: "16px", padding: "10px 16px", backgroundColor: "#22c55e11", border: "1px solid #22c55e33", borderRadius: "8px" },
  error: { color: "#ef4444", fontSize: "13px", marginBottom: "16px", padding: "10px 16px", backgroundColor: "#ef444411", border: "1px solid #ef444433", borderRadius: "8px" },
  card: { backgroundColor: "#0d0d1a", border: "1px solid #1e1e3a", borderRadius: "12px", padding: "24px" },
  cardTitle: { fontSize: "16px", fontWeight: "600", margin: 0, marginBottom: "20px" },
  formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "12px", color: "#aaaaaa", fontWeight: "500" },
  input: { padding: "10px 14px", backgroundColor: "#13132a", border: "1px solid #1e1e3a", borderRadius: "8px", color: "#ffffff", fontSize: "13px", outline: "none", fontFamily: "'Inter', sans-serif" },
  saveBtn: { padding: "10px 24px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", border: "none", borderRadius: "8px", color: "#ffffff", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  dangerZone: { marginTop: "32px", padding: "20px", backgroundColor: "#1a0d0d", border: "1px solid #3a1a1a", borderRadius: "10px" },
  dangerTitle: { fontSize: "14px", fontWeight: "600", color: "#ef4444", margin: 0, marginBottom: "16px" },
  dangerItem: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px" },
  dangerLabel: { fontSize: "13px", fontWeight: "500", margin: 0 },
  dangerDesc: { fontSize: "12px", color: "#4a4a6a", margin: 0, marginTop: "4px" },
  dangerBtn: { padding: "8px 16px", backgroundColor: "transparent", border: "1px solid #ef444433", borderRadius: "6px", color: "#ef4444", fontSize: "12px", cursor: "pointer", fontFamily: "'Inter', sans-serif", flexShrink: 0 },
  activityGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" },
  activityCard: { backgroundColor: "#13132a", border: "1px solid #1e1e3a", borderRadius: "10px", padding: "20px", textAlign: "center" },
  activityIcon: { fontSize: "24px", display: "block", marginBottom: "8px" },
  activityValue: { fontSize: "16px", fontWeight: "700", margin: 0, marginBottom: "4px", color: "#a855f7" },
  activityLabel: { fontSize: "11px", color: "#4a4a6a", margin: 0 },
  upgradeCard: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px", background: "linear-gradient(135deg, #7c3aed22, #a855f722)", border: "1px solid #7c3aed44", borderRadius: "10px", gap: "20px" },
  upgradeTitle: { fontSize: "15px", fontWeight: "600", margin: 0, marginBottom: "6px", color: "#a855f7" },
  upgradeDesc: { fontSize: "13px", color: "#aaaaaa", margin: 0 },
  upgradeBtn: { padding: "10px 20px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", border: "none", borderRadius: "8px", color: "#ffffff", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Inter', sans-serif", flexShrink: 0 },
}