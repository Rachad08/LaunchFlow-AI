import { useNavigate } from "react-router-dom"

export default function Landing() {
  const navigate = useNavigate()

  const features = [
    { icon: "✦", titre: "Agent IA Support", desc: "Répondez automatiquement aux questions de vos clients 24h/24 grâce à notre agent IA intelligent." },
    { icon: "👥", titre: "Gestion des clients", desc: "Centralisez tous vos clients, leurs informations et leur historique en un seul endroit." },
    { icon: "📅", titre: "Réservations", desc: "Acceptez des réservations en ligne et gérez votre agenda sans effort." },
    { icon: "🧾", titre: "Facturation", desc: "Créez et envoyez des factures professionnelles en quelques secondes." },
    { icon: "📊", titre: "Analytics", desc: "Suivez vos performances, revenus et croissance en temps réel." },
    { icon: "🌍", titre: "Multi-langue", desc: "Disponible en français, anglais et espagnol pour conquérir le monde." },
  ]

  const plans = [
    {
      name: "Gratuit",
      price: "0",
      period: "/mois",
      color: "#4a4a6a",
      features: ["1 utilisateur", "50 clients", "10 factures/mois", "1 agent IA", "Support email"],
      cta: "Commencer gratuitement",
      popular: false,
    },
    {
      name: "Pro",
      price: "9 900",
      period: " FCFA/mois",
      color: "#D4AF37",
      features: ["3 utilisateurs", "Clients illimités", "Factures illimitées", "5 agents IA", "Domaine personnalisé", "Support prioritaire"],
      cta: "Essayer Pro",
      popular: true,
    },
    {
      name: "Business",
      price: "24 900",
      period: " FCFA/mois",
      color: "#a855f7",
      features: ["10 utilisateurs", "Tout illimité", "Agents IA avancés", "API publique", "Analytics avancés", "Support dédié 24/7"],
      cta: "Contacter l'équipe",
      popular: false,
    },
  ]

  return (
    <div style={styles.page}>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

      {/* NAVBAR */}
      <nav style={styles.nav}>
        <div style={styles.navLogo}>
          <span style={styles.navLogoText}>LaunchFlow</span>
          <span style={styles.navLogoAccent}> AI</span>
        </div>
        <div style={styles.navLinks}>
          <a href="#features" style={styles.navLink}>Fonctionnalités</a>
          <a href="#pricing" style={styles.navLink}>Tarifs</a>
          <button style={styles.navLoginBtn} onClick={() => navigate("/login")}>Se connecter</button>
          <button style={styles.navRegisterBtn} onClick={() => navigate("/register")}>Commencer</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.heroBadge}>✦ Plateforme SaaS pour entrepreneurs</div>
        <h1 style={styles.heroTitle}>
          Lancez et gérez votre<br />
          <span style={styles.heroTitleGold}>entreprise avec l'IA</span>
        </h1>
        <p style={styles.heroDesc}>
          LaunchFlow AI rassemble tous vos outils en une seule plateforme.<br />
          Clients, réservations, facturation, analytics — tout au même endroit.
        </p>
        <div style={styles.heroBtns}>
          <button style={styles.heroPrimaryBtn} onClick={() => navigate("/register")}>
            Commencer gratuitement →
          </button>
          <button style={styles.heroSecondaryBtn} onClick={() => navigate("/login")}>
            Voir la démo
          </button>
        </div>
        <div style={styles.heroStats}>
          <div style={styles.heroStat}>
            <span style={styles.heroStatNum}>100%</span>
            <span style={styles.heroStatLabel}>Gratuit pour démarrer</span>
          </div>
          <div style={styles.heroStatDivider} />
          <div style={styles.heroStat}>
            <span style={styles.heroStatNum}>5 min</span>
            <span style={styles.heroStatLabel}>Pour créer votre espace</span>
          </div>
          <div style={styles.heroStatDivider} />
          <div style={styles.heroStat}>
            <span style={styles.heroStatNum}>IA</span>
            <span style={styles.heroStatLabel}>Agents intelligents inclus</span>
          </div>
        </div>

        {/* Preview card */}
        <div style={styles.heroPreview}>
          <div style={styles.previewBar}>
            <span style={{ ...styles.previewDot, backgroundColor: "#ff5f57" }} />
            <span style={{ ...styles.previewDot, backgroundColor: "#febc2e" }} />
            <span style={{ ...styles.previewDot, backgroundColor: "#28c840" }} />
            <span style={styles.previewUrl}>app.launchflow.ai</span>
          </div>
          <div style={styles.previewContent}>
            <div style={styles.previewSidebar}>
              {["⊞ Dashboard", "✦ Chat IA", "👥 Clients", "📅 Réservations", "🧾 Facturation", "📊 Analytics"].map((item, i) => (
                <div key={i} style={{ ...styles.previewMenuItem, ...(i === 0 ? styles.previewMenuItemActive : {}) }}>
                  {item}
                </div>
              ))}
            </div>
            <div style={styles.previewMain}>
              <div style={styles.previewHeader}>
                <span style={styles.previewTitle}>Bonjour, Nelson 👋</span>
              </div>
              <div style={styles.previewStats}>
                {[
                  { label: "Clients", value: "24", color: "#7c3aed" },
                  { label: "Revenus", value: "450K", color: "#D4AF37" },
                  { label: "Réservations", value: "12", color: "#a855f7" },
                ].map((s, i) => (
                  <div key={i} style={styles.previewStatCard}>
                    <p style={{ ...styles.previewStatValue, color: s.color }}>{s.value}</p>
                    <p style={styles.previewStatLabel}>{s.label}</p>
                  </div>
                ))}
              </div>
              <div style={styles.previewChat}>
                <div style={styles.previewChatMsg}>✦ Bonjour ! Comment puis-je vous aider aujourd'hui ?</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={styles.section}>
        <div style={styles.sectionBadge}>Fonctionnalités</div>
        <h2 style={styles.sectionTitle}>Tout ce dont vous avez besoin</h2>
        <p style={styles.sectionDesc}>Une seule plateforme pour gérer toute votre activité</p>
        <div style={styles.featuresGrid}>
          {features.map((f, i) => (
            <div key={i} style={styles.featureCard}>
              <div style={styles.featureIcon}>{f.icon}</div>
              <h3 style={styles.featureTitle}>{f.titre}</h3>
              <p style={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ ...styles.section, backgroundColor: "#0d0d1a" }}>
        <div style={styles.sectionBadge}>Tarifs</div>
        <h2 style={styles.sectionTitle}>Des prix accessibles</h2>
        <p style={styles.sectionDesc}>Commencez gratuitement, évoluez selon vos besoins</p>
        <div style={styles.pricingGrid}>
          {plans.map((plan, i) => (
            <div key={i} style={{
              ...styles.planCard,
              ...(plan.popular ? styles.planCardPopular : {})
            }}>
              {plan.popular && (
                <div style={styles.popularBadge}>⭐ Populaire</div>
              )}
              <h3 style={styles.planName}>{plan.name}</h3>
              <div style={styles.planPriceArea}>
                <span style={{ ...styles.planPrice, color: plan.color }}>{plan.price}</span>
                <span style={styles.planPeriod}>{plan.period}</span>
              </div>
              <div style={styles.planFeatures}>
                {plan.features.map((f, j) => (
                  <div key={j} style={styles.planFeature}>
                    <span style={{ color: plan.color }}>✓</span> {f}
                  </div>
                ))}
              </div>
              <button
                style={{
                  ...styles.planBtn,
                  ...(plan.popular ? styles.planBtnPopular : {})
                }}
                onClick={() => navigate("/register")}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <div style={styles.ctaGlow} />
        <h2 style={styles.ctaTitle}>
          Prêt à lancer votre<br />
          <span style={styles.ctaTitleGold}>entreprise ?</span>
        </h2>
        <p style={styles.ctaDesc}>
          Rejoignez des milliers d'entrepreneurs qui font confiance à LaunchFlow AI
        </p>
        <button style={styles.ctaBtn} onClick={() => navigate("/register")}>
          Créer mon compte gratuitement →
        </button>
      </section>

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={styles.footerLogo}>
          <span style={styles.navLogoText}>LaunchFlow</span>
          <span style={styles.navLogoAccent}> AI</span>
        </div>
        <p style={styles.footerDesc}>La plateforme de référence pour lancer et gérer votre entreprise avec l'IA.</p>
        <div style={styles.footerLinks}>
          <a href="#features" style={styles.footerLink}>Fonctionnalités</a>
          <a href="#pricing" style={styles.footerLink}>Tarifs</a>
          <span style={styles.footerLink} onClick={() => navigate("/login")}>Connexion</span>
          <span style={styles.footerLink} onClick={() => navigate("/register")}>Inscription</span>
        </div>
        <p style={styles.footerCopy}>© 2026 LaunchFlow AI. Tous droits réservés.</p>
      </footer>

      <style>{`
        html { scroll-behavior: smooth; }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #08080f; }
        ::-webkit-scrollbar-thumb { background: #D4AF37; border-radius: 2px; }
        a { text-decoration: none; }
      `}</style>
    </div>
  )
}

const styles = {
  page: { backgroundColor: "#08080f", fontFamily: "'Inter', sans-serif", color: "#ffffff", minHeight: "100vh" },

  // NAVBAR
  nav: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 80px", borderBottom: "1px solid #1e1e3a", position: "sticky", top: 0, backgroundColor: "#08080f", zIndex: 100 },
  navLogo: { display: "flex", alignItems: "center" },
  navLogoText: { fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: "700", color: "#ffffff" },
  navLogoAccent: { fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: "700", color: "#D4AF37" },
  navLinks: { display: "flex", alignItems: "center", gap: "32px" },
  navLink: { color: "#aaaaaa", fontSize: "14px", fontWeight: "500", cursor: "pointer" },
  navLoginBtn: { padding: "8px 20px", backgroundColor: "transparent", border: "1px solid #2a2a4a", borderRadius: "8px", color: "#aaaaaa", fontSize: "14px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  navRegisterBtn: { padding: "8px 20px", background: "linear-gradient(135deg, #D4AF37, #F5E6A3)", border: "none", borderRadius: "8px", color: "#0a0a0a", fontSize: "14px", fontWeight: "600", cursor: "pointer", fontFamily: "'Inter', sans-serif" },

  // HERO
  hero: { padding: "80px 80px 60px", textAlign: "center", position: "relative" },
  heroBadge: { display: "inline-block", padding: "6px 20px", backgroundColor: "#D4AF3722", border: "1px solid #D4AF3744", borderRadius: "20px", color: "#D4AF37", fontSize: "13px", fontWeight: "500", marginBottom: "32px" },
  heroTitle: { fontFamily: "'Playfair Display', serif", fontSize: "60px", fontWeight: "700", lineHeight: "1.2", margin: 0, marginBottom: "24px", color: "#ffffff" },
  heroTitleGold: { color: "#D4AF37" },
  heroDesc: { fontSize: "18px", color: "#aaaaaa", lineHeight: "1.7", marginBottom: "40px", maxWidth: "600px", margin: "0 auto 40px" },
  heroBtns: { display: "flex", gap: "16px", justifyContent: "center", marginBottom: "48px" },
  heroPrimaryBtn: { padding: "14px 32px", background: "linear-gradient(135deg, #D4AF37, #F5E6A3)", border: "none", borderRadius: "10px", color: "#0a0a0a", fontSize: "15px", fontWeight: "700", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  heroSecondaryBtn: { padding: "14px 32px", backgroundColor: "transparent", border: "1px solid #2a2a4a", borderRadius: "10px", color: "#aaaaaa", fontSize: "15px", cursor: "pointer", fontFamily: "'Inter', sans-serif" },
  heroStats: { display: "flex", justifyContent: "center", alignItems: "center", gap: "40px", marginBottom: "60px" },
  heroStat: { display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" },
  heroStatNum: { fontSize: "24px", fontWeight: "700", color: "#D4AF37" },
  heroStatLabel: { fontSize: "12px", color: "#666666" },
  heroStatDivider: { width: "1px", height: "40px", backgroundColor: "#2a2a4a" },

  // PREVIEW
  heroPreview: { maxWidth: "900px", margin: "0 auto", backgroundColor: "#0d0d1a", border: "1px solid #1e1e3a", borderRadius: "16px", overflow: "hidden", boxShadow: "0 0 80px rgba(212,175,55,0.08)" },
  previewBar: { padding: "12px 16px", backgroundColor: "#13132a", borderBottom: "1px solid #1e1e3a", display: "flex", alignItems: "center", gap: "8px" },
  previewDot: { width: "12px", height: "12px", borderRadius: "50%", display: "inline-block" },
  previewUrl: { fontSize: "12px", color: "#4a4a6a", marginLeft: "8px" },
  previewContent: { display: "flex", height: "300px" },
  previewSidebar: { width: "160px", backgroundColor: "#0d0d1a", borderRight: "1px solid #1e1e3a", padding: "16px 8px", flexShrink: 0 },
  previewMenuItem: { padding: "8px 10px", borderRadius: "6px", fontSize: "11px", color: "#4a4a6a", marginBottom: "2px" },
  previewMenuItemActive: { backgroundColor: "#13132a", color: "#ffffff" },
  previewMain: { flex: 1, padding: "20px" },
  previewHeader: { marginBottom: "16px" },
  previewTitle: { fontSize: "16px", fontWeight: "600" },
  previewStats: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px", marginBottom: "16px" },
  previewStatCard: { backgroundColor: "#13132a", borderRadius: "8px", padding: "12px", border: "1px solid #1e1e3a" },
  previewStatValue: { fontSize: "18px", fontWeight: "700", margin: 0 },
  previewStatLabel: { fontSize: "10px", color: "#4a4a6a", margin: 0 },
  previewChat: { backgroundColor: "#13132a", borderRadius: "8px", padding: "12px", border: "1px solid #1e1e3a" },
  previewChatMsg: { fontSize: "12px", color: "#a855f7" },

  // FEATURES
  section: { padding: "80px" },
  sectionBadge: { display: "inline-block", padding: "6px 20px", backgroundColor: "#7c3aed22", border: "1px solid #7c3aed44", borderRadius: "20px", color: "#a855f7", fontSize: "13px", fontWeight: "500", marginBottom: "20px" },
  sectionTitle: { fontFamily: "'Playfair Display', serif", fontSize: "40px", fontWeight: "700", margin: 0, marginBottom: "16px" },
  sectionDesc: { fontSize: "16px", color: "#aaaaaa", marginBottom: "48px" },
  featuresGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" },
  featureCard: { backgroundColor: "#0d0d1a", border: "1px solid #1e1e3a", borderRadius: "16px", padding: "28px" },
  featureIcon: { fontSize: "28px", marginBottom: "16px", display: "block" },
  featureTitle: { fontSize: "16px", fontWeight: "600", margin: 0, marginBottom: "10px" },
  featureDesc: { fontSize: "14px", color: "#aaaaaa", lineHeight: "1.6", margin: 0 },

  // PRICING
  pricingGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px", maxWidth: "1000px", margin: "0 auto" },
  planCard: { backgroundColor: "#08080f", border: "1px solid #1e1e3a", borderRadius: "16px", padding: "32px", position: "relative" },
  planCardPopular: { border: "1px solid #D4AF37", boxShadow: "0 0 40px rgba(212,175,55,0.1)" },
  popularBadge: { position: "absolute", top: "-14px", left: "50%", transform: "translateX(-50%)", padding: "4px 20px", background: "linear-gradient(135deg, #D4AF37, #F5E6A3)", borderRadius: "20px", fontSize: "12px", fontWeight: "600", color: "#0a0a0a", whiteSpace: "nowrap" },
  planName: { fontSize: "20px", fontWeight: "700", margin: 0, marginBottom: "16px" },
  planPriceArea: { marginBottom: "24px" },
  planPrice: { fontSize: "32px", fontWeight: "700" },
  planPeriod: { fontSize: "14px", color: "#4a4a6a" },
  planFeatures: { display: "flex", flexDirection: "column", gap: "10px", marginBottom: "28px" },
  planFeature: { fontSize: "14px", color: "#cccccc", display: "flex", gap: "8px" },
  planBtn: { width: "100%", padding: "12px", backgroundColor: "transparent", border: "1px solid #2a2a4a", borderRadius: "10px", color: "#aaaaaa", fontSize: "14px", cursor: "pointer", fontFamily: "'Inter', sans-serif", fontWeight: "500" },
  planBtnPopular: { background: "linear-gradient(135deg, #D4AF37, #F5E6A3)", border: "none", color: "#0a0a0a", fontWeight: "700" },

  // CTA
  ctaSection: { padding: "100px 80px", textAlign: "center", position: "relative", overflow: "hidden" },
  ctaGlow: { position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "600px", height: "600px", background: "radial-gradient(circle, rgba(212,175,55,0.08) 0%, transparent 70%)", pointerEvents: "none" },
  ctaTitle: { fontFamily: "'Playfair Display', serif", fontSize: "48px", fontWeight: "700", margin: 0, marginBottom: "20px" },
  ctaTitleGold: { color: "#D4AF37" },
  ctaDesc: { fontSize: "16px", color: "#aaaaaa", marginBottom: "40px" },
  ctaBtn: { padding: "16px 48px", background: "linear-gradient(135deg, #D4AF37, #F5E6A3)", border: "none", borderRadius: "12px", color: "#0a0a0a", fontSize: "16px", fontWeight: "700", cursor: "pointer", fontFamily: "'Inter', sans-serif" },

  // FOOTER
  footer: { padding: "40px 80px", borderTop: "1px solid #1e1e3a", textAlign: "center" },
  footerDesc: { color: "#4a4a6a", fontSize: "14px", marginBottom: "20px" },
  footerLinks: { display: "flex", justifyContent: "center", gap: "32px", marginBottom: "20px" },
  footerLink: { color: "#666666", fontSize: "14px", cursor: "pointer" },
  footerCopy: { color: "#333333", fontSize: "12px", margin: 0 },
}