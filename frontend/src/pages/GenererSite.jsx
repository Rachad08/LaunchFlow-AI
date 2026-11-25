import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

export default function GenererSite() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [siteHtml, setSiteHtml] = useState("")
  const [error, setError] = useState("")
  const [form, setForm] = useState({
    nom: "", secteur: "", description: "", services: "",
    couleur: "#7c3aed", telephone: "", email: "", ville: ""
  })
  const navigate = useNavigate()
  const { t } = useTranslation()
  const token = localStorage.getItem("token")

  const secteurs = [
    "Restaurant / Alimentation", "Coiffure / Beauté", "Cabinet médical / Santé",
    "Commerce / Boutique", "Consulting / Conseil", "Formation / Education",
    "Technologie / IT", "Immobilier", "Transport / Logistique",
    "Sport / Fitness", "Événementiel", "Autre"
  ]

  const couleurs = [
    { label: "Violet", value: "#7c3aed" },
    { label: "Bleu", value: "#2563eb" },
    { label: "Vert", value: "#16a34a" },
    { label: "Rouge", value: "#dc2626" },
    { label: "Or", value: "#D4AF37" },
    { label: "Orange", value: "#ea580c" },
    { label: "Rose", value: "#db2777" },
    { label: "Cyan", value: "#0891b2" },
  ]

  const steps = [
    { num: 1, label: "Votre business" },
    { num: 2, label: "Vos services" },
    { num: 3, label: "Contact & Style" },
    { num: 4, label: "Génération" },
  ]

  const genererSite = async () => {
    setLoading(true)
    setError("")
    try {
      const res = await fetch("http://localhost:5000/generer-site", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(form)
      })
      const data = await res.json()
      if (!res.ok) { setError(data.message); setLoading(false); return }
      setSiteHtml(data.html)
    } catch {
      setError("Erreur lors de la génération")
    } finally {
      setLoading(false)
    }
  }

  const telecharger = () => {
    const blob = new Blob([siteHtml], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${form.nom.replace(/\s+/g, "-").toLowerCase()}-site.html`
    a.click()
    URL.revokeObjectURL(url)
  }

  const menuItems = [
    { label: t("nav.dashboard"), icon: "⊞", path: "/dashboard" },
    { label: t("nav.chat"), icon: "✦", path: "/chat" },
    { label: t("nav.clients"), icon: "👥", path: "/clients" },
    { label: t("nav.reservations"), icon: "📅", path: "/reservations" },
    { label: t("nav.facturation"), icon: "🧾", path: "/factures" },
    { label: t("nav.analytics"), icon: "📊", path: "/analytics" },
    { label: "Mon site", icon: "🌐", path: "/generer-site", active: true },
    { label: "Notifications", icon: "🔔", path: "/notifications" },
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
            <h1 style={styles.headerTitle}>🌐 Générateur de site</h1>
            <p style={styles.headerSub}>Décrivez votre business — LaunchIA crée votre site en quelques secondes</p>
          </div>
          <div style={styles.proBadge}>✦ Plan Pro</div>
        </div>

        <div style={styles.content}>

          {!siteHtml ? (
            <>
              {/* Progress */}
              <div style={styles.progress}>
                {steps.map((s) => (
                  <div key={s.num} style={styles.stepItem}>
                    <div style={{
                      ...styles.stepCircle,
                      backgroundColor: step >= s.num ? "#7c3aed" : "#1e1e3a",
                      border: `2px solid ${step >= s.num ? "#7c3aed" : "#2a2a4a"}`,
                    }}>
                      {step > s.num ? "✓" : s.num}
                    </div>
                    <span style={{ ...styles.stepLabel, color: step >= s.num ? "#ffffff" : "#4a4a6a" }}>
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* STEP 1 */}
              {step === 1 && (
                <div style={styles.card}>
                  <h2 style={styles.cardTitle}>Parlez-nous de votre business</h2>
                  <div style={styles.formGrid}>
                    <div style={styles.field}>
                      <label style={styles.label}>Nom de votre entreprise *</label>
                      <input style={styles.input} value={form.nom} onChange={(e) => setForm({ ...form, nom: e.target.value })} placeholder="Ex: Salon Beauté Divine" />
                    </div>
                    <div style={styles.field}>
                      <label style={styles.label}>Secteur d'activité *</label>
                      <select style={styles.input} value={form.secteur} onChange={(e) => setForm({ ...form, secteur: e.target.value })}>
                        <option value="">Choisissez un secteur</option>
                        {secteurs.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div style={{ ...styles.field, gridColumn: "span 2" }}>
                      <label style={styles.label}>Description de votre activité *</label>
                      <textarea
                        style={{ ...styles.input, height: "100px", resize: "none" }}
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                        placeholder="Décrivez votre entreprise, votre histoire, ce qui vous rend unique..."
                      />
                    </div>
                  </div>
                  <div style={styles.stepActions}>
                    <div />
                    <button
                      style={styles.nextBtn}
                      onClick={() => {
                        if (!form.nom || !form.secteur || !form.description) { setError("Remplissez tous les champs obligatoires"); return }
                        setError("")
                        setStep(2)
                      }}
                    >
                      Suivant →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2 */}
              {step === 2 && (
                <div style={styles.card}>
                  <h2 style={styles.cardTitle}>Vos services et offres</h2>
                  <div style={styles.field}>
                    <label style={styles.label}>Listez vos services *</label>
                    <textarea
                      style={{ ...styles.input, height: "150px", resize: "none" }}
                      value={form.services}
                      onChange={(e) => setForm({ ...form, services: e.target.value })}
                      placeholder="Ex: Coupe femme - 5000 FCFA&#10;Coloration - 15000 FCFA&#10;Soin capillaire - 8000 FCFA&#10;Tresse - 10000 FCFA"
                    />
                    <p style={styles.hint}>Listez chaque service sur une nouvelle ligne. Vous pouvez inclure les prix.</p>
                  </div>
                  <div style={styles.stepActions}>
                    <button style={styles.prevBtn} onClick={() => setStep(1)}>← Retour</button>
                    <button
                      style={styles.nextBtn}
                      onClick={() => {
                        if (!form.services) { setError("Décrivez au moins un service"); return }
                        setError("")
                        setStep(3)
                      }}
                    >
                      Suivant →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3 */}
              {step === 3 && (
                <div style={styles.card}>
                  <h2 style={styles.cardTitle}>Contact & Style visuel</h2>
                  <div style={styles.formGrid}>
                    <div style={styles.field}>
                      <label style={styles.label}>Téléphone</label>
                      <input style={styles.input} value={form.telephone} onChange={(e) => setForm({ ...form, telephone: e.target.value })} placeholder="+229 XX XX XX XX" />
                    </div>
                    <div style={styles.field}>
                      <label style={styles.label}>Email</label>
                      <input style={styles.input} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="contact@monsite.com" />
                    </div>
                    <div style={{ ...styles.field, gridColumn: "span 2" }}>
                      <label style={styles.label}>Ville / Adresse</label>
                      <input style={styles.input} value={form.ville} onChange={(e) => setForm({ ...form, ville: e.target.value })} placeholder="Cotonou, Bénin" />
                    </div>
                  </div>

                  <div style={styles.field}>
                    <label style={styles.label}>Couleur principale de votre site</label>
                    <div style={styles.couleurGrid}>
                      {couleurs.map((c) => (
                        <button
                          key={c.value}
                          style={{
                            ...styles.couleurBtn,
                            backgroundColor: c.value,
                            border: form.couleur === c.value ? "3px solid #ffffff" : "3px solid transparent",
                          }}
                          onClick={() => setForm({ ...form, couleur: c.value })}
                          title={c.label}
                        />
                      ))}
                    </div>
                  </div>

                  <div style={styles.stepActions}>
                    <button style={styles.prevBtn} onClick={() => setStep(2)}>← Retour</button>
                    <button style={styles.nextBtn} onClick={() => { setError(""); setStep(4) }}>
                      Suivant →
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 4 */}
              {step === 4 && (
                <div style={styles.card}>
                  <h2 style={styles.cardTitle}>Récapitulatif</h2>
                  <div style={styles.recap}>
                    <div style={styles.recapItem}><span style={styles.recapLabel}>Entreprise</span><span style={styles.recapValue}>{form.nom}</span></div>
                    <div style={styles.recapItem}><span style={styles.recapLabel}>Secteur</span><span style={styles.recapValue}>{form.secteur}</span></div>
                    <div style={styles.recapItem}><span style={styles.recapLabel}>Ville</span><span style={styles.recapValue}>{form.ville || "Non renseignée"}</span></div>
                    <div style={styles.recapItem}><span style={styles.recapLabel}>Téléphone</span><span style={styles.recapValue}>{form.telephone || "Non renseigné"}</span></div>
                    <div style={styles.recapItem}><span style={styles.recapLabel}>Email</span><span style={styles.recapValue}>{form.email || "Non renseigné"}</span></div>
                    <div style={styles.recapItem}>
                      <span style={styles.recapLabel}>Couleur</span>
                      <span style={{ ...styles.recapValue, display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ width: "16px", height: "16px", borderRadius: "50%", backgroundColor: form.couleur, display: "inline-block" }} />
                        {form.couleur}
                      </span>
                    </div>
                  </div>

                  {error && <p style={styles.error}>{error}</p>}

                  <div style={styles.stepActions}>
                    <button style={styles.prevBtn} onClick={() => setStep(3)}>← Retour</button>
                    <button
                      style={{ ...styles.nextBtn, opacity: loading ? 0.7 : 1 }}
                      onClick={genererSite}
                      disabled={loading}
                    >
                      {loading ? "⏳ Génération en cours..." : "✨ Générer mon site"}
                    </button>
                  </div>

                  {loading && (
                    <div style={styles.loadingArea}>
                      <div style={styles.loadingBar}>
                        <div style={styles.loadingFill} />
                      </div>
                      <p style={styles.loadingText}>LaunchIA crée votre site... Cela peut prendre 15-30 secondes</p>
                    </div>
                  )}
                </div>
              )}

              {error && step !== 4 && <p style={styles.error}>{error}</p>}
            </>
          ) : (
            /* PREVIEW */
            <div style={styles.previewContainer}>
              <div style={styles.previewHeader}>
                <div>
                  <h2 style={styles.previewTitle}>✅ Votre site est prêt !</h2>
                  <p style={styles.previewDesc}>Prévisualisez et téléchargez votre site</p>
                </div>
                <div style={styles.previewActions}>
                  <button style={styles.regenerateBtn} onClick={() => { setSiteHtml(""); setStep(1) }}>
                    ↺ Régénérer
                  </button>
                  <button style={styles.downloadBtn} onClick={telecharger}>
                    ⬇ Télécharger
                  </button>
                </div>
              </div>
              <iframe
                srcDoc={siteHtml}
                style={styles.iframe}
                title="Aperçu du site"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          )}

        </div>
      </div>

      <style>{`
        @keyframes loading { 0% { width: 0%; } 100% { width: 90%; } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #08080f; }
        ::-webkit-scrollbar-thumb { background: #7c3aed; border-radius: 2px; }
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
  menuItem: { width: "100%", padding: "10px 12px", backgroundColor: "transparent", border: "none", borderRadius: "8px", color: "#4a4a6a", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif", textAlign: "left", display: "flex", alignItems: "center", gap: "10px", marginBottom: "2px", position: "relative" },
  menuItemActive: { backgroundColor: "#13132a", color: "#ffffff", border: "1px solid #1e1e3a" },
  menuDot: { width: "4px", height: "4px", borderRadius: "50%", backgroundColor: "#7c3aed", marginLeft: "auto" },
  logoutBtn: { width: "100%", padding: "10px", backgroundColor: "transparent", border: "1px solid #3a1a1a", borderRadius: "8px", color: "#ef4444", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  main: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" },
  header: { padding: "20px 28px", borderBottom: "1px solid #1e1e3a", backgroundColor: "#0d0d1a", display: "flex", justifyContent: "space-between", alignItems: "center" },
  headerTitle: { fontSize: "20px", fontWeight: "700", margin: 0 },
  headerSub: { fontSize: "13px", color: "#4a4a6a", margin: 0, marginTop: "4px" },
  proBadge: { padding: "6px 16px", background: "linear-gradient(135deg, #D4AF37, #F5E6A3)", borderRadius: "20px", color: "#0a0a0a", fontSize: "12px", fontWeight: "700" },
  content: { flex: 1, overflowY: "auto", padding: "24px 28px" },
  progress: { display: "flex", gap: "8px", marginBottom: "28px", alignItems: "center" },
  stepItem: { display: "flex", alignItems: "center", gap: "8px", flex: 1 },
  stepCircle: { width: "28px", height: "28px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: "600", flexShrink: 0 },
  stepLabel: { fontSize: "12px", fontWeight: "500" },
  card: { backgroundColor: "#0d0d1a", border: "1px solid #1e1e3a", borderRadius: "12px", padding: "24px" },
  cardTitle: { fontSize: "18px", fontWeight: "600", margin: 0, marginBottom: "24px" },
  formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" },
  field: { display: "flex", flexDirection: "column", gap: "8px", marginBottom: "16px" },
  label: { fontSize: "12px", color: "#aaaaaa", fontWeight: "500" },
  input: { padding: "10px 14px", backgroundColor: "#13132a", border: "1px solid #1e1e3a", borderRadius: "8px", color: "#ffffff", fontSize: "13px", outline: "none", fontFamily: "'Inter', sans-serif" },
  hint: { fontSize: "11px", color: "#4a4a6a", margin: 0 },
  couleurGrid: { display: "flex", gap: "10px", flexWrap: "wrap" },
  couleurBtn: { width: "36px", height: "36px", borderRadius: "50%", cursor: "pointer", transition: "transform 0.2s" },
  stepActions: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "24px" },
  prevBtn: { padding: "10px 20px", backgroundColor: "transparent", border: "1px solid #2a2a4a", borderRadius: "8px", color: "#aaaaaa", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  nextBtn: { padding: "10px 24px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", border: "none", borderRadius: "8px", color: "#ffffff", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  error: { color: "#ef4444", fontSize: "13px", marginTop: "16px", padding: "10px 16px", backgroundColor: "#ef444411", border: "1px solid #ef444433", borderRadius: "8px" },
  recap: { display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px", padding: "16px", backgroundColor: "#13132a", borderRadius: "10px", border: "1px solid #1e1e3a" },
  recapItem: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  recapLabel: { fontSize: "12px", color: "#4a4a6a" },
  recapValue: { fontSize: "13px", fontWeight: "500" },
  loadingArea: { marginTop: "20px" },
  loadingBar: { height: "4px", backgroundColor: "#1e1e3a", borderRadius: "2px", overflow: "hidden", marginBottom: "12px" },
  loadingFill: { height: "100%", background: "linear-gradient(90deg, #7c3aed, #a855f7)", borderRadius: "2px", animation: "loading 30s linear forwards" },
  loadingText: { fontSize: "13px", color: "#4a4a6a", textAlign: "center" },
  previewContainer: { display: "flex", flexDirection: "column", height: "100%", gap: "16px" },
  previewHeader: { display: "flex", justifyContent: "space-between", alignItems: "center" },
  previewTitle: { fontSize: "18px", fontWeight: "700", margin: 0, marginBottom: "4px" },
  previewDesc: { fontSize: "13px", color: "#4a4a6a", margin: 0 },
  previewActions: { display: "flex", gap: "12px" },
  regenerateBtn: { padding: "10px 20px", backgroundColor: "transparent", border: "1px solid #2a2a4a", borderRadius: "8px", color: "#aaaaaa", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  downloadBtn: { padding: "10px 20px", background: "linear-gradient(135deg, #D4AF37, #F5E6A3)", border: "none", borderRadius: "8px", color: "#0a0a0a", fontSize: "13px", fontWeight: "700", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  iframe: { flex: 1, border: "1px solid #1e1e3a", borderRadius: "12px", backgroundColor: "#ffffff", minHeight: "500px" },
}