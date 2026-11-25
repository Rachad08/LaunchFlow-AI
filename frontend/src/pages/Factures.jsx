import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

export default function Factures() {
  const [factures, setFactures] = useState([])
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({
    titre: "", client_id: "", date_emission: "", date_echeance: "", notes: "",
    items: [{ description: "", quantite: 1, prix_unitaire: 0 }]
  })
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const { t } = useTranslation()
  const token = localStorage.getItem("token")
  const devise = localStorage.getItem("devise") || "FCFA"

  const fetchFactures = async () => {
    try {
      const res = await fetch("http://localhost:5000/factures", {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      setFactures(data)
    } catch {
      console.error("Erreur chargement factures")
    } finally {
      setLoading(false)
    }
  }

  const fetchClients = async () => {
    try {
      const res = await fetch("http://localhost:5000/clients", {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      setClients(data)
    } catch {
      console.error("Erreur chargement clients")
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchFactures()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchClients()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const addItem = () => {
    setForm({ ...form, items: [...form.items, { description: "", quantite: 1, prix_unitaire: 0 }] })
  }

  const removeItem = (index) => {
    setForm({ ...form, items: form.items.filter((_, i) => i !== index) })
  }

  const updateItem = (index, field, value) => {
    const newItems = [...form.items]
    newItems[index][field] = value
    setForm({ ...form, items: newItems })
  }

  const total = form.items.reduce((sum, item) => sum + (item.quantite * item.prix_unitaire), 0)

  const handleSubmit = async () => {
    if (!form.titre || !form.date_emission) {
      setError("Titre et date d'émission sont requis")
      return
    }
    setError("")

    const res = await fetch("http://localhost:5000/factures", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(form)
    })

    if (res.ok) {
      setShowForm(false)
      setForm({ titre: "", client_id: "", date_emission: "", date_echeance: "", notes: "", items: [{ description: "", quantite: 1, prix_unitaire: 0 }] })
      fetchFactures()
    }
  }

  const updateStatus = async (id, status) => {
    await fetch(`http://localhost:5000/factures/${id}/status`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status })
    })
    fetchFactures()
  }

  const handleDelete = async (id) => {
    if (!confirm("Supprimer cette facture ?")) return
    await fetch(`http://localhost:5000/factures/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    })
    fetchFactures()
  }

  const statusColor = {
    "brouillon": { bg: "#4a4a6a11", border: "#4a4a6a33", color: "#888888" },
    "envoyée": { bg: "#7c3aed11", border: "#7c3aed33", color: "#a855f7" },
    "payée": { bg: "#22c55e11", border: "#22c55e33", color: "#22c55e" },
    "annulée": { bg: "#ef444411", border: "#ef444433", color: "#ef4444" },
  }

  const menuItems = [
    { label: t("nav.dashboard"), icon: "⊞", path: "/dashboard" },
    { label: t("nav.chat"), icon: "✦", path: "/chat" },
    { label: t("nav.clients"), icon: "👥", path: "/clients" },
    { label: t("nav.reservations"), icon: "📅", path: "/reservations" },
    { label: t("nav.facturation"), icon: "🧾", path: "/factures", active: true },
    { label: t("nav.analytics"), icon: "📊", path: "/analytics" },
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
            <h1 style={styles.headerTitle}>{t("factures.titre")}</h1>
            <p style={styles.headerSub}>{factures.length} facture{factures.length !== 1 ? "s" : ""} au total</p>
          </div>
          <button style={styles.addBtn} onClick={() => setShowForm(true)}>
            {t("factures.ajouter")}
          </button>
        </div>

        <div style={styles.content}>

          {/* Formulaire */}
          {showForm && (
            <div style={styles.formCard}>
              <h2 style={styles.formTitle}>{t("factures.nouveau")}</h2>
              {error && <p style={styles.error}>{error}</p>}

              <div style={styles.formGrid}>
                <div style={styles.field}>
                  <label style={styles.label}>{t("factures.titre_champ")} *</label>
                  <input style={styles.input} value={form.titre} onChange={(e) => setForm({ ...form, titre: e.target.value })} placeholder="Ex: Développement site web" />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>{t("factures.client")}</label>
                  <select style={styles.input} value={form.client_id} onChange={(e) => setForm({ ...form, client_id: e.target.value })}>
                    <option value="">{t("common.aucun_client")}</option>
                    {clients.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>{t("factures.date_emission")} *</label>
                  <input style={styles.input} type="date" value={form.date_emission} onChange={(e) => setForm({ ...form, date_emission: e.target.value })} />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>{t("factures.date_echeance")}</label>
                  <input style={styles.input} type="date" value={form.date_echeance} onChange={(e) => setForm({ ...form, date_echeance: e.target.value })} />
                </div>
                <div style={{ ...styles.field, gridColumn: "span 2" }}>
                  <label style={styles.label}>{t("factures.notes")}</label>
                  <input style={styles.input} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Notes ou conditions de paiement..." />
                </div>
              </div>

              {/* Items */}
              <div style={styles.itemsSection}>
                <div style={styles.itemsHeader}>
                  <h3 style={styles.itemsTitle}>{t("factures.prestations")}</h3>
                  <button style={styles.addItemBtn} onClick={addItem}>{t("factures.ajouter_ligne")}</button>
                </div>

                <div style={styles.itemsTable}>
                  <div style={styles.itemsTableHeader}>
                    <span style={styles.th}>{t("factures.description")}</span>
                    <span style={styles.th}>{t("factures.quantite")}</span>
                    <span style={styles.th}>{t("factures.prix_unitaire")}</span>
                    <span style={styles.th}>{t("factures.total")}</span>
                    <span style={styles.th}></span>
                  </div>
                  {form.items.map((item, index) => (
                    <div key={index} style={styles.itemRow}>
                      <input
                        style={styles.itemInput}
                        value={item.description}
                        onChange={(e) => updateItem(index, "description", e.target.value)}
                        placeholder="Description de la prestation"
                      />
                      <input
                        style={styles.itemInput}
                        type="number"
                        value={item.quantite}
                        onChange={(e) => updateItem(index, "quantite", parseFloat(e.target.value) || 0)}
                      />
                      <input
                        style={styles.itemInput}
                        type="number"
                        value={item.prix_unitaire}
                        onChange={(e) => updateItem(index, "prix_unitaire", parseFloat(e.target.value) || 0)}
                        placeholder="0"
                      />
                      <span style={styles.itemTotal}>
                        {(item.quantite * item.prix_unitaire).toLocaleString("fr-FR")} {devise}
                      </span>
                      <button style={styles.removeItemBtn} onClick={() => removeItem(index)}>✕</button>
                    </div>
                  ))}
                </div>

                <div style={styles.totalRow}>
                  <span style={styles.totalLabel}>{t("factures.total")}</span>
                  <span style={styles.totalValue}>{total.toLocaleString("fr-FR")} {devise}</span>
                </div>
              </div>

              <div style={styles.formActions}>
                <button style={styles.cancelBtn} onClick={() => setShowForm(false)}>{t("common.annuler")}</button>
                <button style={styles.saveBtn} onClick={handleSubmit}>{t("factures.nouveau")}</button>
              </div>
            </div>
          )}

          {/* Liste factures */}
          {loading ? (
            <p style={{ color: "#4a4a6a", textAlign: "center", padding: "40px" }}>{t("common.chargement")}</p>
          ) : factures.length === 0 ? (
            <div style={styles.emptyState}>
              <p style={styles.emptyIcon}>🧾</p>
              <p style={styles.emptyText}>{t("factures.aucune")}</p>
            </div>
          ) : (
            <div style={styles.table}>
              <div style={styles.tableHeader}>
                <span style={styles.th}>Numéro</span>
                <span style={styles.th}>{t("factures.titre_champ")}</span>
                <span style={styles.th}>{t("factures.client")}</span>
                <span style={styles.th}>{t("factures.date_emission")}</span>
                <span style={styles.th}>{t("factures.total")}</span>
                <span style={styles.th}>{t("reservations.statut")}</span>
                <span style={styles.th}>Actions</span>
              </div>
              {factures.map((f) => (
                <div key={f.id} style={styles.tableRow}>
                  <span style={styles.factureNum}>{f.numero}</span>
                  <p style={styles.tdTitle}>{f.titre}</p>
                  <p style={styles.tdText}>{f.client_name || "—"}</p>
                  <p style={styles.tdText}>{new Date(f.date_emission).toLocaleDateString("fr-FR")}</p>
                  <p style={styles.tdBold}>{parseFloat(f.total).toLocaleString("fr-FR")} {devise}</p>
                  <select
                    style={{
                      ...styles.statusSelect,
                      color: statusColor[f.status]?.color,
                      borderColor: statusColor[f.status]?.border,
                      backgroundColor: statusColor[f.status]?.bg,
                    }}
                    value={f.status}
                    onChange={(e) => updateStatus(f.id, e.target.value)}
                  >
                    <option value="brouillon">{t("factures.brouillon")}</option>
                    <option value="envoyée">{t("factures.envoyee")}</option>
                    <option value="payée">{t("factures.payee")}</option>
                    <option value="annulée">{t("factures.annulee")}</option>
                  </select>
                  <div style={styles.actions}>
                    <button style={styles.deleteBtn} onClick={() => handleDelete(f.id)}>🗑️</button>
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
  addBtn: { padding: "10px 20px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", border: "none", borderRadius: "10px", color: "#ffffff", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  content: { flex: 1, overflowY: "auto", padding: "24px 28px" },
  formCard: { backgroundColor: "#0d0d1a", border: "1px solid #1e1e3a", borderRadius: "12px", padding: "24px", marginBottom: "24px" },
  formTitle: { fontSize: "16px", fontWeight: "600", margin: 0, marginBottom: "20px" },
  formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "24px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "12px", color: "#aaaaaa", fontWeight: "500" },
  input: { padding: "10px 14px", backgroundColor: "#13132a", border: "1px solid #1e1e3a", borderRadius: "8px", color: "#ffffff", fontSize: "13px", outline: "none", fontFamily: "'Inter', sans-serif" },
  itemsSection: { marginBottom: "24px" },
  itemsHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" },
  itemsTitle: { fontSize: "14px", fontWeight: "600", margin: 0 },
  addItemBtn: { padding: "6px 14px", backgroundColor: "transparent", border: "1px solid #7c3aed55", borderRadius: "6px", color: "#a855f7", fontSize: "12px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  itemsTable: { backgroundColor: "#13132a", borderRadius: "8px", border: "1px solid #1e1e3a", overflow: "hidden", marginBottom: "12px" },
  itemsTableHeader: { display: "grid", gridTemplateColumns: "3fr 1fr 1.5fr 1.5fr 0.5fr", padding: "10px 16px", borderBottom: "1px solid #1e1e3a" },
  th: { fontSize: "11px", color: "#4a4a6a", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" },
  itemRow: { display: "grid", gridTemplateColumns: "3fr 1fr 1.5fr 1.5fr 0.5fr", padding: "10px 16px", borderBottom: "1px solid #1e1e3a", alignItems: "center", gap: "8px" },
  itemInput: { padding: "8px 10px", backgroundColor: "#0d0d1a", border: "1px solid #1e1e3a", borderRadius: "6px", color: "#ffffff", fontSize: "13px", outline: "none", fontFamily: "'Inter', sans-serif", width: "100%", boxSizing: "border-box" },
  itemTotal: { fontSize: "13px", color: "#a855f7", fontWeight: "500" },
  removeItemBtn: { padding: "4px 8px", backgroundColor: "transparent", border: "none", color: "#ef4444", cursor: "pointer", fontSize: "12px" },
  totalRow: { display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "24px", padding: "12px 16px", backgroundColor: "#13132a", borderRadius: "8px", border: "1px solid #1e1e3a" },
  totalLabel: { fontSize: "14px", fontWeight: "600", color: "#aaaaaa" },
  totalValue: { fontSize: "18px", fontWeight: "700", color: "#a855f7" },
  formActions: { display: "flex", gap: "12px", justifyContent: "flex-end" },
  cancelBtn: { padding: "10px 20px", backgroundColor: "transparent", border: "1px solid #2a2a4a", borderRadius: "8px", color: "#4a4a6a", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  saveBtn: { padding: "10px 20px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", border: "none", borderRadius: "8px", color: "#ffffff", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  error: { color: "#ef4444", fontSize: "13px", marginBottom: "16px" },
  emptyState: { display: "flex", flexDirection: "column", alignItems: "center", padding: "80px 20px" },
  emptyIcon: { fontSize: "48px", marginBottom: "16px" },
  emptyText: { fontSize: "16px", fontWeight: "500", margin: 0, marginBottom: "8px" },
  table: { backgroundColor: "#0d0d1a", border: "1px solid #1e1e3a", borderRadius: "12px", overflow: "hidden" },
  tableHeader: { display: "grid", gridTemplateColumns: "1fr 2fr 1.5fr 1fr 1.5fr 1fr 0.5fr", padding: "14px 20px", borderBottom: "1px solid #1e1e3a", backgroundColor: "#13132a" },
  tableRow: { display: "grid", gridTemplateColumns: "1fr 2fr 1.5fr 1fr 1.5fr 1fr 0.5fr", padding: "16px 20px", borderBottom: "1px solid #1e1e3a", alignItems: "center" },
  factureNum: { fontSize: "12px", color: "#a855f7", fontWeight: "600", fontFamily: "monospace" },
  tdTitle: { fontSize: "13px", fontWeight: "500", margin: 0 },
  tdText: { fontSize: "13px", color: "#cccccc", margin: 0 },
  tdBold: { fontSize: "13px", fontWeight: "600", color: "#ffffff", margin: 0 },
  statusSelect: { padding: "4px 8px", border: "1px solid", borderRadius: "20px", fontSize: "11px", cursor: "pointer", fontFamily: "'Inter', sans-serif", outline: "none" },
  actions: { display: "flex", gap: "8px" },
  deleteBtn: { padding: "6px 10px", backgroundColor: "#1a0d0d", border: "1px solid #3a1a1a", borderRadius: "6px", cursor: "pointer", fontSize: "14px" },
}