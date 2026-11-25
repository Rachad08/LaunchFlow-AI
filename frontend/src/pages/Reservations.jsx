import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useTranslation } from "react-i18next"

export default function Reservations() {
  const [reservations, setReservations] = useState([])
  const [clients, setClients] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editReservation, setEditReservation] = useState(null)
  const [form, setForm] = useState({
    title: "", description: "", date: "", time: "",
    duration: 60, status: "en attente", client_id: ""
  })
  const [error, setError] = useState("")
  const navigate = useNavigate()
  const { t } = useTranslation()
  const token = localStorage.getItem("token")

  const fetchReservations = async () => {
    try {
      const res = await fetch("http://localhost:5000/reservations", {
        headers: { Authorization: `Bearer ${token}` }
      })
      const data = await res.json()
      setReservations(data)
    } catch {
      console.error("Erreur chargement réservations")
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
    fetchReservations()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchClients()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token])

  const handleSubmit = async () => {
    if (!form.title || !form.date || !form.time) {
      setError("Titre, date et heure sont requis")
      return
    }
    setError("")

    const url = editReservation
      ? `http://localhost:5000/reservations/${editReservation.id}`
      : "http://localhost:5000/reservations"
    const method = editReservation ? "PUT" : "POST"

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(form)
    })

    if (res.ok) {
      setShowForm(false)
      setEditReservation(null)
      setForm({ title: "", description: "", date: "", time: "", duration: 60, status: "en attente", client_id: "" })
      fetchReservations()
    }
  }

  const handleEdit = (r) => {
    setEditReservation(r)
    setForm({
      title: r.title,
      description: r.description || "",
      date: r.date?.split("T")[0] || "",
      time: r.time || "",
      duration: r.duration || 60,
      status: r.status,
      client_id: r.client_id || ""
    })
    setShowForm(true)
  }

  const handleDelete = async (id) => {
    if (!confirm("Supprimer cette réservation ?")) return
    await fetch(`http://localhost:5000/reservations/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    })
    fetchReservations()
  }

  const statusColor = {
    "confirmée": { bg: "#22c55e11", border: "#22c55e33", color: "#22c55e" },
    "en attente": { bg: "#f59e0b11", border: "#f59e0b33", color: "#f59e0b" },
    "annulée": { bg: "#ef444411", border: "#ef444433", color: "#ef4444" },
  }

  const menuItems = [
    { label: t("nav.dashboard"), icon: "⊞", path: "/dashboard" },
    { label: t("nav.chat"), icon: "✦", path: "/chat" },
    { label: t("nav.clients"), icon: "👥", path: "/clients" },
    { label: t("nav.reservations"), icon: "📅", path: "/reservations", active: true },
    { label: t("nav.facturation"), icon: "🧾", path: "/factures" },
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
            <h1 style={styles.headerTitle}>{t("reservations.titre")}</h1>
            <p style={styles.headerSub}>{reservations.length} réservation{reservations.length !== 1 ? "s" : ""} au total</p>
          </div>
          <button style={styles.addBtn} onClick={() => {
            setShowForm(true)
            setEditReservation(null)
            setForm({ title: "", description: "", date: "", time: "", duration: 60, status: "en attente", client_id: "" })
          }}>
            {t("reservations.ajouter")}
          </button>
        </div>

        <div style={styles.content}>

          {/* Formulaire */}
          {showForm && (
            <div style={styles.formCard}>
              <h2 style={styles.formTitle}>{editReservation ? t("reservations.modifier") : t("reservations.nouveau")}</h2>
              {error && <p style={styles.error}>{error}</p>}

              <div style={styles.formGrid}>
                <div style={styles.field}>
                  <label style={styles.label}>{t("reservations.titre_champ")} *</label>
                  <input style={styles.input} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Ex: Consultation, Rendez-vous..." />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>{t("reservations.client")}</label>
                  <select style={styles.input} value={form.client_id} onChange={(e) => setForm({ ...form, client_id: e.target.value })}>
                    <option value="">{t("common.aucun_client")}</option>
                    {clients.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>{t("reservations.date")} *</label>
                  <input style={styles.input} type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>{t("reservations.heure")} *</label>
                  <input style={styles.input} type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>{t("reservations.duree")}</label>
                  <input style={styles.input} type="number" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} placeholder="60" />
                </div>
                <div style={styles.field}>
                  <label style={styles.label}>{t("reservations.statut")}</label>
                  <select style={styles.input} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                    <option value="en attente">{t("reservations.en_attente")}</option>
                    <option value="confirmée">{t("reservations.confirmee")}</option>
                    <option value="annulée">{t("reservations.annulee")}</option>
                  </select>
                </div>
                <div style={{ ...styles.field, gridColumn: "span 2" }}>
                  <label style={styles.label}>{t("reservations.description")}</label>
                  <input style={styles.input} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Détails de la réservation..." />
                </div>
              </div>

              <div style={styles.formActions}>
                <button style={styles.cancelBtn} onClick={() => { setShowForm(false); setEditReservation(null) }}>{t("common.annuler")}</button>
                <button style={styles.saveBtn} onClick={handleSubmit}>
                  {editReservation ? t("common.modifier") : t("reservations.ajouter")}
                </button>
              </div>
            </div>
          )}

          {/* Liste */}
          {loading ? (
            <p style={{ color: "#4a4a6a", textAlign: "center", padding: "40px" }}>{t("common.chargement")}</p>
          ) : reservations.length === 0 ? (
            <div style={styles.emptyState}>
              <p style={styles.emptyIcon}>📅</p>
              <p style={styles.emptyText}>{t("reservations.aucune")}</p>
            </div>
          ) : (
            <div style={styles.table}>
              <div style={styles.tableHeader}>
                <span style={styles.th}>{t("reservations.titre_champ")}</span>
                <span style={styles.th}>{t("reservations.client")}</span>
                <span style={styles.th}>{t("reservations.date")} & {t("reservations.heure")}</span>
                <span style={styles.th}>{t("reservations.duree")}</span>
                <span style={styles.th}>{t("reservations.statut")}</span>
                <span style={styles.th}>Actions</span>
              </div>
              {reservations.map((r) => (
                <div key={r.id} style={styles.tableRow}>
                  <div>
                    <p style={styles.tdTitle}>{r.title}</p>
                    {r.description && <p style={styles.tdSub}>{r.description}</p>}
                  </div>
                  <p style={styles.tdText}>{r.client_name || "—"}</p>
                  <div>
                    <p style={styles.tdText}>{new Date(r.date).toLocaleDateString("fr-FR")}</p>
                    <p style={styles.tdSub}>{r.time?.slice(0, 5)}</p>
                  </div>
                  <p style={styles.tdText}>{r.duration} min</p>
                  <span style={{
                    ...styles.statusBadge,
                    backgroundColor: statusColor[r.status]?.bg,
                    borderColor: statusColor[r.status]?.border,
                    color: statusColor[r.status]?.color,
                  }}>
                    {r.status}
                  </span>
                  <div style={styles.actions}>
                    <button style={styles.editBtn} onClick={() => handleEdit(r)}>✏️</button>
                    <button style={styles.deleteBtn} onClick={() => handleDelete(r.id)}>🗑️</button>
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
  formGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "20px" },
  field: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { fontSize: "12px", color: "#aaaaaa", fontWeight: "500" },
  input: { padding: "10px 14px", backgroundColor: "#13132a", border: "1px solid #1e1e3a", borderRadius: "8px", color: "#ffffff", fontSize: "13px", outline: "none", fontFamily: "'Inter', sans-serif" },
  formActions: { display: "flex", gap: "12px", justifyContent: "flex-end" },
  cancelBtn: { padding: "10px 20px", backgroundColor: "transparent", border: "1px solid #2a2a4a", borderRadius: "8px", color: "#4a4a6a", fontSize: "13px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  saveBtn: { padding: "10px 20px", background: "linear-gradient(135deg, #7c3aed, #a855f7)", border: "none", borderRadius: "8px", color: "#ffffff", fontSize: "13px", fontWeight: "600", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  error: { color: "#ef4444", fontSize: "13px", marginBottom: "16px" },
  emptyState: { display: "flex", flexDirection: "column", alignItems: "center", padding: "80px 20px" },
  emptyIcon: { fontSize: "48px", marginBottom: "16px" },
  emptyText: { fontSize: "16px", fontWeight: "500", margin: 0, marginBottom: "8px" },
  table: { backgroundColor: "#0d0d1a", border: "1px solid #1e1e3a", borderRadius: "12px", overflow: "hidden" },
  tableHeader: { display: "grid", gridTemplateColumns: "2fr 1.5fr 1.5fr 1fr 1fr 1fr", padding: "14px 20px", borderBottom: "1px solid #1e1e3a", backgroundColor: "#13132a" },
  th: { fontSize: "11px", color: "#4a4a6a", fontWeight: "600", letterSpacing: "1px", textTransform: "uppercase" },
  tableRow: { display: "grid", gridTemplateColumns: "2fr 1.5fr 1.5fr 1fr 1fr 1fr", padding: "16px 20px", borderBottom: "1px solid #1e1e3a", alignItems: "center" },
  tdTitle: { fontSize: "13px", fontWeight: "500", margin: 0 },
  tdText: { fontSize: "13px", color: "#cccccc", margin: 0 },
  tdSub: { fontSize: "11px", color: "#4a4a6a", margin: 0, marginTop: "2px" },
  statusBadge: { fontSize: "11px", padding: "3px 10px", border: "1px solid", borderRadius: "20px", display: "inline-block" },
  actions: { display: "flex", gap: "8px" },
  editBtn: { padding: "6px 10px", backgroundColor: "#13132a", border: "1px solid #1e1e3a", borderRadius: "6px", cursor: "pointer", fontSize: "14px" },
  deleteBtn: { padding: "6px 10px", backgroundColor: "#1a0d0d", border: "1px solid #3a1a1a", borderRadius: "6px", cursor: "pointer", fontSize: "14px" },
}