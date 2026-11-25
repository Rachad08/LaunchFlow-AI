import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"
import i18n from "../i18n/i18n.js"

export default function Parametres() {
  const [activeTab, setActiveTab] = useState("profil")
  const [profil, setProfil] = useState({ name: "", email: "" })
  const [entreprise, setEntreprise] = useState({ nom: "", adresse: "", telephone: "", indicatif: "+229", site: "" })
  const [devise, setDevise] = useState("FCFA")
  const [langue, setLangue] = useState("fr")
  const [passwords, setPasswords] = useState({ current: "", new: "", confirm: "" })
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const { t } = useTranslation()
  const name = localStorage.getItem("name") || "Utilisateur"

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProfil({ name: localStorage.getItem("name") || "", email: "" })
    setDevise(localStorage.getItem("devise") || "FCFA")
    setLangue(localStorage.getItem("langue") || "fr")
  }, [])

  const saveDevise = () => {
    localStorage.setItem("devise", devise)
    setSuccess(t("parametres.sauvegarder") + " ✅")
    setTimeout(() => setSuccess(""), 3000)
  }

  const devises = [
    { code: "FCFA", symbol: "FCFA", label: "Franc CFA", pays: "Afrique de l'Ouest" },
    { code: "EUR", symbol: "€", label: "Euro", pays: "Europe" },
    { code: "USD", symbol: "$", label: "Dollar américain", pays: "États-Unis" },
  ]

  const plans = [
    {
      name: "Gratuit",
      price: "0",
      devise: "FCFA",
      current: true,
      color: "#4a4a6a",
      features: ["1 utilisateur", "50 clients", "10 factures/mois", "1 agent IA", "Support email"],
    },
    {
      name: "Pro",
      price: "9 900",
      devise: "FCFA",
      current: false,
      color: "#7c3aed",
      popular: true,
      features: ["3 utilisateurs", "Clients illimités", "Factures illimitées", "5 agents IA", "Domaine personnalisé", "Support prioritaire"],
    },
    {
      name: "Business",
      price: "24 900",
      devise: "FCFA",
      current: false,
      color: "#a855f7",
      features: ["10 utilisateurs", "Tout illimité", "Agents IA avancés", "API publique", "Analytics avancés", "Support dédié 24/7"],
    },
  ]

  const menuItems = [
    { label: t("nav.dashboard"), icon: "⊞", path: "/dashboard" },
    { label: t("nav.chat"), icon: "✦", path: "/chat" },
    { label: t("nav.clients"), icon: "👥", path: "/clients" },
    { label: t("nav.reservations"), icon: "📅", path: "/reservations" },
    { label: t("nav.facturation"), icon: "🧾", path: "/factures" },
    { label: t("nav.analytics"), icon: "📊", path: "/analytics" },
    { label: t("nav.parametres"), icon: "⚙️", path: "/parametres", active: true },
  ]

  const tabs = [
  { id: "profil", label: "Profil" },
  { id: "entreprise", label: "Entreprise" },
  { id: "devise", label: "Devise" },
  { id: "langue", label: "Langue" },
  { id: "securite", label: "Sécurité" },
  { id: "abonnement", label: "Abonnement" },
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
            <h1 style={styles.headerTitle}>{t("parametres.titre")}</h1>
            <p style={styles.headerSub}>{t("parametres.sous_titre")}</p>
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

          {/* PROFIL */}
          {activeTab === "profil" && (
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>{t("parametres.profil")}</h2>
              <div style={styles.avatarSection}>
                <div style={styles.bigAvatar}>{name[0].toUpperCase()}</div>
                <div>
                  <p style={styles.avatarName}>{name}</p>
                  <p style={styles.avatarPlan}>✦ Plan Gratuit</p>
                </div>
              </div>
              <div style={styles.formGrid}>
                <div style={styles.field}>
                  <label style={styles.label}>{t("clients.nom")}</label>
                  <input style={styles.input} value={profil.name} onChange={(e) => setProfil({ ...profil, name: e.target.value })} />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>{t("clients.email")}</label>
                  <input style={styles.input} value={profil.email} onChange={(e) => setProfil({ ...profil, email: e.target.value })} placeholder="votre@email.com" />
                </div>
              </div>
              <button style={styles.saveBtn} onClick={() => {
                setSuccess("✅")
                setTimeout(() => setSuccess(""), 3000)
              }}>
                {t("parametres.sauvegarder")}
              </button>
            </div>
          )}

          {/* ENTREPRISE */}
          {activeTab === "entreprise" && (
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>{t("parametres.entreprise")}</h2>
              <div style={styles.formGrid}>
                <div style={styles.field}>
                  <label style={styles.label}>{t("clients.entreprise")}</label>
                  <input style={styles.input} value={entreprise.nom} onChange={(e) => setEntreprise({ ...entreprise, nom: e.target.value })} placeholder="Mon Entreprise SARL" />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>{t("clients.telephone")}</label>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <select
                      style={{ ...styles.input, width: "140px", flexShrink: 0 }}
                      value={entreprise.indicatif}
                      onChange={(e) => setEntreprise({ ...entreprise, indicatif: e.target.value })}
                    >
                      <option value="+229">🇧🇯 +229 Bénin</option>
                      <option value="+225">🇨🇮 +225 Côte d'Ivoire</option>
                      <option value="+221">🇸🇳 +221 Sénégal</option>
                      <option value="+223">🇲🇱 +223 Mali</option>
                      <option value="+226">🇧🇫 +226 Burkina Faso</option>
                      <option value="+227">🇳🇪 +227 Niger</option>
                      <option value="+228">🇹🇬 +228 Togo</option>
                      <option value="+237">🇨🇲 +237 Cameroun</option>
                      <option value="+242">🇨🇬 +242 Congo</option>
                      <option value="+243">🇨🇩 +243 RD Congo</option>
                      <option value="+212">🇲🇦 +212 Maroc</option>
                      <option value="+213">🇩🇿 +213 Algérie</option>
                      <option value="+216">🇹🇳 +216 Tunisie</option>
                      <option value="+20">🇪🇬 +20 Égypte</option>
                      <option value="+33">🇫🇷 +33 France</option>
                      <option value="+32">🇧🇪 +32 Belgique</option>
                      <option value="+41">🇨🇭 +41 Suisse</option>
                      <option value="+1">🇺🇸 +1 États-Unis</option>
                      <option value="+44">🇬🇧 +44 Royaume-Uni</option>
                      <option value="+49">🇩🇪 +49 Allemagne</option>
                      <option value="+34">🇪🇸 +34 Espagne</option>
                      <option value="+39">🇮🇹 +39 Italie</option>
                      <option value="+55">🇧🇷 +55 Brésil</option>
                      <option value="+91">🇮🇳 +91 Inde</option>
                      <option value="+86">🇨🇳 +86 Chine</option>
                    </select>
                    <input
                      style={styles.input}
                      value={entreprise.telephone}
                      onChange={(e) => setEntreprise({ ...entreprise, telephone: e.target.value })}
                      placeholder="XX XX XX XX"
                    />
                  </div>
                </div>
                <div style={{ ...styles.field, gridColumn: "span 2" }}>
                  <label style={styles.label}>Adresse</label>
                  <input style={styles.input} value={entreprise.adresse} onChange={(e) => setEntreprise({ ...entreprise, adresse: e.target.value })} placeholder="Cotonou, Bénin" />
                </div>
                <div style={{ ...styles.field, gridColumn: "span 2" }}>
                  <label style={styles.label}>Site web</label>
                  <input style={styles.input} value={entreprise.site} onChange={(e) => setEntreprise({ ...entreprise, site: e.target.value })} placeholder="https://monsite.com" />
                </div>
              </div>
              <button style={styles.saveBtn} onClick={() => {
                localStorage.setItem("entreprise", JSON.stringify(entreprise))
                setSuccess("✅")
                setTimeout(() => setSuccess(""), 3000)
              }}>
                {t("parametres.sauvegarder")}
              </button>
            </div>
          )}

          {/* DEVISE */}
          {activeTab === "devise" && (
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>{t("parametres.devise")}</h2>
              <div style={styles.deviseGrid}>
                {devises.map((d) => (
                  <button
                    key={d.code}
                    style={{ ...styles.deviseCard, ...(devise === d.code ? styles.deviseCardActive : {}) }}
                    onClick={() => setDevise(d.code)}
                  >
                    <span style={styles.deviseSymbol}>{d.symbol}</span>
                    <p style={styles.deviseLabel}>{d.label}</p>
                    <p style={styles.devisePays}>{d.pays}</p>
                    {devise === d.code && <span style={styles.deviseCheck}>✓</span>}
                  </button>
                ))}
              </div>
              <button style={styles.saveBtn} onClick={saveDevise}>
                {t("parametres.sauvegarder")}
              </button>
            </div>
          )}

          {/* LANGUE */}
          {activeTab === "langue" && (
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>{t("parametres.langue")}</h2>
              <div style={styles.deviseGrid}>
                {[
                  { code: "fr", label: "Français", flag: "🇫🇷", region: "France / Afrique francophone" },
                  { code: "en", label: "English", flag: "🇬🇧", region: "United Kingdom / USA" },
                  { code: "es", label: "Español", flag: "🇪🇸", region: "España / Latinoamérica" },
                ].map((l) => (
                  <button
                    key={l.code}
                    style={{ ...styles.deviseCard, ...(langue === l.code ? styles.deviseCardActive : {}) }}
                    onClick={() => setLangue(l.code)}
                  >
                    <span style={styles.deviseSymbol}>{l.flag}</span>
                    <p style={styles.deviseLabel}>{l.label}</p>
                    <p style={styles.devisePays}>{l.region}</p>
                    {langue === l.code && <span style={styles.deviseCheck}>✓</span>}
                  </button>
                ))}
              </div>
              <button style={styles.saveBtn} onClick={() => {
                localStorage.setItem("langue", langue)
                i18n.changeLanguage(langue)
                setSuccess("✅")
                setTimeout(() => setSuccess(""), 3000)
              }}>
                {t("parametres.sauvegarder")}
              </button>
            </div>
          )}

          {/* SECURITE */}
          {activeTab === "securite" && (
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>{t("parametres.securite")}</h2>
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
                  <label style={styles.label}>Confirmer le mot de passe</label>
                  <input style={styles.input} type="password" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} placeholder="••••••••" />
                </div>
              </div>
              <button style={styles.saveBtn} onClick={() => {
                if (passwords.new !== passwords.confirm) { setError("Les mots de passe ne correspondent pas"); return }
                if (passwords.new.length < 6) { setError("Minimum 6 caractères"); return }
                setSuccess("✅")
                setTimeout(() => setSuccess(""), 3000)
              }}>
                {t("parametres.sauvegarder")}
              </button>
            </div>
          )}

          {/* ABONNEMENT */}
          {activeTab === "abonnement" && (
            <div style={styles.plansGrid}>
              {plans.map((plan) => (
                <div key={plan.name} style={{ ...styles.planCard, ...(plan.popular ? styles.planCardPopular : {}) }}>
                  {plan.popular && <div style={styles.popularBadge}>⭐ Populaire</div>}
                  <h3 style={styles.planName}>{plan.name}</h3>
                  <div style={styles.planPrice}>
                    <span style={{ ...styles.planAmount, color: plan.color }}>{plan.price}</span>
                    <span style={styles.planDevise}> {plan.devise}/mois</span>
                  </div>
                  <div style={styles.planFeatures}>
                    {plan.features.map((f, i) => (
                      <div key={i} style={styles.planFeature}>
                        <span style={{ color: plan.color }}>✓</span> {f}
                      </div>
                    ))}
                  </div>
                  {plan.current ? (
                    <div style={styles.currentPlanBtn}>Plan actuel</div>
                  ) : (
                    <button style={{ ...styles.upgradePlanBtn, background: `linear-gradient(135deg, ${plan.color}, #a855f7)` }}>
                      Passer au {plan.name}
                    </button>
                  )}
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
  header: { padding: "20px 28px", borderBottom: "1px solid #1e1e3a", backgroundColor: "#0d0d1a" },
  headerTitle: { fontSize: "20px", fontWeight: "700", margin: 0 },
  headerSub: { fontSize: "13px", color: "#4a4a6a", margin: 0, marginTop: "4px" },
  content: { flex: 1, overflowY: "auto", padding: "24px 28px" },
  tabs: { display: "flex", gap: "4px", marginBottom: "24px", backgroundColor: "#0d0d1a", padding: "4px", borderRadius: "10px", border: "1px solid #1e1e3a", width: "fit-content" },
  tab: { padding: "8px 16px", backgroundColor: "transparent", border: "none", borderRadius: "8px", color: "#4a4a6a", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontWeight: "500" },
  tabActive: { backgroundColor: "#13132a", color: "#ffffff", border: "1px solid #1e1e3a" },
  success: { color: "#22c55e", fontSize: "13px", marginBottom: "16px", padding: "10px 16px", backgroundColor: "#22c55e11", border: "1px solid #22c55e33", borderRadius: "8px" },
  error: { color: "#ef4444", fontSize: "13px", marginBottom: "16px", padding: "10px 16px", backgroundColor: "#ef444411", border: "1px solid #ef444433", borderRadius: "8px" },
  card: { backgroundColor: "#0d0d1a", border: "1px solid #1e1e3a", borderRadius: "12px", padding: "24px", marginBottom: "20px" },
  cardTitle: { fontSize: "16px", fontWeight: "600", margin: 0, marginBottom: "20px" },
  avatarSection: { display: "flex", alignItems: "center", gap: "16px", marginBottom: "24px", padding: "16px", backgroundColor: "#13132a", borderRadius: "10px", border: "1px solid #1e1e3a" },
  bigAvatar: { width: "56px", height: "56px", borderRadius: "50%", background: "linear-gradient(135deg, #7c3aed, #a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px", fontWeight: "700", flexShrink: 0 },
  avatarName: { fontSize: "16px", fontWeight: "600", margin: 0 },
  avatarPlan: { fontSize: "12px", color: "#a855f7", margin: 0, marginTop: "4px" },
  formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "12px", color: "#aaaaaa", fontWeight: "500" },
  input: { padding: "10px 14px", backgroundColor: "#13132a", border: "1px solid #1e1e3a", borderRadius: "8px", color: "#ffffff", fontSize: "13px", outline: "none", fontFamily: "'Inter', sans-serif" },
  saveBtn: { padding: "10px 24px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", border: "none", borderRadius: "8px", color: "#ffffff", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  deviseGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "24px" },
  deviseCard: { padding: "20px", backgroundColor: "#13132a", border: "1px solid #1e1e3a", borderRadius: "12px", cursor: "pointer", textAlign: "center", position: "relative", fontFamily: "'Inter', sans-serif" },
  deviseCardActive: { border: "1px solid #7c3aed", backgroundColor: "#7c3aed11" },
  deviseSymbol: { fontSize: "28px", fontWeight: "700", color: "#a855f7", display: "block", marginBottom: "8px" },
  deviseLabel: { fontSize: "14px", fontWeight: "600", color: "#ffffff", margin: 0 },
  devisePays: { fontSize: "12px", color: "#4a4a6a", margin: 0, marginTop: "4px" },
  deviseCheck: { position: "absolute", top: "10px", right: "10px", color: "#7c3aed", fontSize: "16px", fontWeight: "700" },
  plansGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" },
  planCard: { backgroundColor: "#0d0d1a", border: "1px solid #1e1e3a", borderRadius: "16px", padding: "24px", position: "relative" },
  planCardPopular: { border: "1px solid #7c3aed", boxShadow: "0 0 30px #7c3aed22" },
  popularBadge: { position: "absolute", top: "-12px", left: "50%", transform: "translateX(-50%)", padding: "4px 16px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", borderRadius: "20px", fontSize: "11px", fontWeight: "600", whiteSpace: "nowrap" },
  planName: { fontSize: "18px", fontWeight: "700", margin: 0, marginBottom: "12px" },
  planPrice: { marginBottom: "20px" },
  planAmount: { fontSize: "28px", fontWeight: "700" },
  planDevise: { fontSize: "13px", color: "#4a4a6a" },
  planFeatures: { display: "flex", flexDirection: "column", gap: "8px", marginBottom: "24px" },
  planFeature: { fontSize: "13px", color: "#cccccc", display: "flex", gap: "8px" },
  currentPlanBtn: { width: "100%", padding: "10px", backgroundColor: "#13132a", border: "1px solid #1e1e3a", borderRadius: "8px", color: "#4a4a6a", fontSize: "13px", textAlign: "center" },
  upgradePlanBtn: { width: "100%", padding: "10px", border: "none", borderRadius: "8px", color: "#ffffff", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
}