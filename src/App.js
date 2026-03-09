import { useState } from "react";

const NAV = ["Home", "Portfolio", "About", "Feedback", "Contact"];

const PHOTOS = [
  { id: 1, category: "Nature", title: "Golden Hour", url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80" },
  { id: 2, category: "Portrait", title: "Silent Gaze", url: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80" },
  { id: 3, category: "Urban", title: "City Lights", url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600&q=80" },
  { id: 4, category: "Nature", title: "Misty Forest", url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&q=80" },
  { id: 5, category: "Portrait", title: "Candid Smile", url: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80" },
  { id: 6, category: "Urban", title: "Street Story", url: "https://images.unsplash.com/photo-1444723121867-7a241cacace9?w=600&q=80" },
  { id: 7, category: "Nature", title: "Ocean Calm", url: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&q=80" },
  { id: 8, category: "Portrait", title: "Golden Light", url: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=600&q=80" },
  { id: 9, category: "Urban", title: "Neon Pulse", url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600&q=80" },
  { id: 10, category: "Wedding", title: "Forever Begins", url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80" },
  { id: 11, category: "Wedding", title: "First Dance", url: "https://images.unsplash.com/photo-1511285560929-80b456503681?w=600&q=80" },
  { id: 12, category: "Wedding", title: "Vows & Promises", url: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=600&q=80" },
  { id: 13, category: "Baby Shower", title: "Little One Coming", url: "https://images.unsplash.com/photo-1544487660-b86494e10ea4?w=600&q=80" },
  { id: 14, category: "Baby Shower", title: "Mom's Glow", url: "https://images.unsplash.com/photo-1578302758063-5f5e69b41b84?w=600&q=80" },
  { id: 15, category: "Birthday", title: "Cake Smash Joy", url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" },
  { id: 16, category: "Birthday", title: "Make a Wish", url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80" },
  { id: 17, category: "Special Events", title: "Grand Celebration", url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80" },
  { id: 18, category: "Special Events", title: "Moments Together", url: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&q=80" },
];

const FEEDBACK = [
  { name: "Sarah M.", rating: 5, text: "Absolutely breathtaking work! The photos from our wedding were beyond our expectations. Every moment was captured perfectly.", avatar: "S" },
  { name: "James R.", rating: 5, text: "Professional, creative, and incredibly talented. The portrait session was fun and relaxed — the results speak for themselves.", avatar: "J" },
  { name: "Aisha K.", rating: 5, text: "We hired them for our brand shoot and the photos elevated our entire visual identity. Highly recommend!", avatar: "A" },
  { name: "Tom W.", rating: 4, text: "Great eye for detail and lighting. The landscape series they did for our magazine was stunning.", avatar: "T" },
];

const CATS = ["All", "Nature", "Portrait", "Urban", "Wedding", "Baby Shower", "Birthday", "Special Events"];

const styles = {
  root: { fontFamily: "'Segoe UI', sans-serif", background: "#0a0a0a", color: "#f0f0f0", minHeight: "100vh" },
  nav: { position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "rgba(10,10,10,0.92)", backdropFilter: "blur(12px)", borderBottom: "1px solid #1e1e1e", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 40px", height: 64 },
  logo: { fontSize: 22, fontWeight: 700, letterSpacing: 3, color: "#c9a84c" },
  navLinks: { display: "flex", gap: 32, listStyle: "none", margin: 0, padding: 0 },
  hero: { height: "100vh", backgroundImage: "url(https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1600&q=80)", backgroundSize: "cover", backgroundPosition: "center", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", position: "relative" },
  heroOverlay: { position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.7))" },
  heroContent: { position: "relative", zIndex: 1 },
  heroTitle: { fontSize: 64, fontWeight: 800, letterSpacing: 6, margin: "0 0 16px", lineHeight: 1.1 },
  heroSub: { fontSize: 18, color: "#c9a84c", letterSpacing: 4, marginBottom: 32, textTransform: "uppercase" },
  btn: { background: "#c9a84c", color: "#0a0a0a", border: "none", padding: "14px 36px", fontSize: 14, fontWeight: 700, letterSpacing: 2, cursor: "pointer", textTransform: "uppercase" },
  btnOutline: { background: "transparent", color: "#c9a84c", border: "2px solid #c9a84c", padding: "12px 32px", fontSize: 14, fontWeight: 700, letterSpacing: 2, cursor: "pointer", textTransform: "uppercase" },
  section: { padding: "100px 60px" },
  sectionTitle: { fontSize: 36, fontWeight: 800, letterSpacing: 4, textTransform: "uppercase", marginBottom: 8, textAlign: "center" },
  sectionLine: { width: 60, height: 3, background: "#c9a84c", margin: "0 auto 48px" },
  grid: { columns: 3, gap: 12 },
  gridImg: { width: "100%", display: "block", marginBottom: 12, cursor: "pointer", transition: "opacity 0.3s" },
  aboutGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" },
  aboutImg: { width: "100%", height: 500, objectFit: "cover" },
  stat: { textAlign: "center" },
  statNum: { fontSize: 48, fontWeight: 800, color: "#c9a84c" },
  statLabel: { fontSize: 12, letterSpacing: 3, textTransform: "uppercase", color: "#888" },
  statsRow: { display: "flex", justifyContent: "space-around", marginTop: 48, paddingTop: 48, borderTop: "1px solid #222" },
  feedbackGrid: { display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 },
  card: { background: "#141414", border: "1px solid #222", padding: 32 },
  avatar: { width: 52, height: 52, borderRadius: "50%", background: "#c9a84c", color: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 20, marginBottom: 16 },
  stars: { color: "#c9a84c", fontSize: 18, marginBottom: 12 },
  contactGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60 },
  input: { width: "100%", background: "#141414", border: "1px solid #333", color: "#f0f0f0", padding: "14px 16px", fontSize: 14, marginBottom: 16, boxSizing: "border-box", outline: "none" },
  textarea: { width: "100%", background: "#141414", border: "1px solid #333", color: "#f0f0f0", padding: "14px 16px", fontSize: 14, marginBottom: 16, boxSizing: "border-box", outline: "none", height: 140, resize: "vertical" },
  contactInfo: { display: "flex", flexDirection: "column", gap: 32 },
  infoItem: { borderLeft: "3px solid #c9a84c", paddingLeft: 20 },
  infoLabel: { fontSize: 12, letterSpacing: 3, color: "#c9a84c", textTransform: "uppercase", marginBottom: 4 },
  footer: { background: "#050505", borderTop: "1px solid #1a1a1a", textAlign: "center", padding: "32px 40px", color: "#555", fontSize: 13 },
  modal: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.95)", zIndex: 999, display: "flex", alignItems: "center", justifyContent: "center" },
  modalImg: { maxWidth: "90vw", maxHeight: "90vh", objectFit: "contain" },
  tag: { display: "inline-block", background: "#1e1e1e", border: "1px solid #333", color: "#c9a84c", fontSize: 11, letterSpacing: 2, padding: "4px 12px", textTransform: "uppercase", cursor: "pointer" },
  tagActive: { background: "#c9a84c", color: "#0a0a0a" },
  filterRow: { display: "flex", gap: 12, justifyContent: "center", marginBottom: 40 },
  toast: { position: "fixed", bottom: 32, right: 32, background: "#c9a84c", color: "#0a0a0a", padding: "14px 28px", fontWeight: 700, fontSize: 14, zIndex: 9999 },
};

export default function App() {
  const [page, setPage] = useState("Home");
  const [filter, setFilter] = useState("All");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [toast, setToast] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);

  const filtered = filter === "All" ? PHOTOS : PHOTOS.filter(p => p.category === filter);

  const send = () => {
    if (!form.name || !form.email || !form.message) return;
    setToast(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setToast(false), 3000);
  };

  return (
    <div style={styles.root}>
      {/* NAV */}
      <nav style={styles.nav}>
        <div style={styles.logo}>PRATIK PHOTOS</div>
        <ul style={styles.navLinks}>
          {NAV.map(n => (
            <li key={n}>
              <span
                onClick={() => setPage(n)}
                onMouseEnter={() => setHoveredNav(n)}
                onMouseLeave={() => setHoveredNav(null)}
                style={{ cursor: "pointer", fontSize: 13, letterSpacing: 2, textTransform: "uppercase", color: page === n ? "#c9a84c" : hoveredNav === n ? "#c9a84c" : "#aaa", transition: "color 0.2s", fontWeight: page === n ? 700 : 400 }}
              >{n}</span>
            </li>
          ))}
        </ul>
      </nav>

      {/* HOME */}
      {page === "Home" && (
        <>
          <div style={styles.hero}>
            <div style={styles.heroOverlay} />
            <div style={styles.heroContent}>
              <p style={styles.heroSub}>Capturing Light & Soul</p>
              <h1 style={styles.heroTitle}>PRATIK<br />PHOTOS</h1>
              <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
                <button style={styles.btn} onClick={() => setPage("Portfolio")}>View Our Work</button>
                <button style={styles.btnOutline} onClick={() => setPage("Contact")}>Book a Session</button>
              </div>
            </div>
          </div>
          {/* Mini Portfolio Preview */}
          <div style={{ ...styles.section, background: "#0d0d0d", paddingTop: 80, paddingBottom: 80 }}>
            <p style={{ textAlign: "center", color: "#c9a84c", letterSpacing: 4, fontSize: 12, textTransform: "uppercase", marginBottom: 12 }}>Our Work</p>
            <h2 style={styles.sectionTitle}>Featured Shots</h2>
            <div style={styles.sectionLine} />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
              {PHOTOS.slice(0, 3).map(p => (
                <div key={p.id} style={{ position: "relative", overflow: "hidden", cursor: "pointer" }} onClick={() => { setModal(p); }}>
                  <img src={p.url} alt={p.title} style={{ width: "100%", height: 280, objectFit: "cover", display: "block", transition: "transform 0.4s" }}
                    onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                    onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                  />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(0,0,0,0.8))", padding: "40px 16px 16px" }}>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>{p.title}</p>
                    <p style={{ margin: 0, fontSize: 11, color: "#c9a84c", letterSpacing: 2 }}>{p.category.toUpperCase()}</p>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: 36 }}>
              <button style={styles.btnOutline} onClick={() => setPage("Portfolio")}>See Full Portfolio →</button>
            </div>
          </div>
        </>
      )}

      {/* PORTFOLIO */}
      {page === "Portfolio" && (
        <div style={{ ...styles.section, paddingTop: 120 }}>
          <p style={{ textAlign: "center", color: "#c9a84c", letterSpacing: 4, fontSize: 12, textTransform: "uppercase", marginBottom: 12 }}>Our Gallery</p>
          <h2 style={styles.sectionTitle}>Portfolio</h2>
          <div style={styles.sectionLine} />
          <div style={styles.filterRow}>
            {CATS.map(c => (
              <span key={c} style={{ ...styles.tag, ...(filter === c ? styles.tagActive : {}) }} onClick={() => setFilter(c)}>{c}</span>
            ))}
          </div>
          <div style={{ columns: 3, gap: 10 }}>
            {filtered.map(p => (
              <div key={p.id} style={{ breakInside: "avoid", marginBottom: 10, position: "relative", overflow: "hidden", cursor: "pointer" }} onClick={() => setModal(p)}>
                <img src={p.url} alt={p.title} style={{ width: "100%", display: "block", transition: "transform 0.4s" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.nextSibling.style.opacity = 1; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.nextSibling.style.opacity = 0; }}
                />
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", opacity: 0, transition: "opacity 0.3s", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 20 }}>
                  <p style={{ margin: 0, fontWeight: 700, fontSize: 16 }}>{p.title}</p>
                  <p style={{ margin: 0, color: "#c9a84c", fontSize: 11, letterSpacing: 2 }}>{p.category.toUpperCase()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ABOUT */}
      {page === "About" && (
        <div style={{ ...styles.section, paddingTop: 120 }}>
          <p style={{ textAlign: "center", color: "#c9a84c", letterSpacing: 4, fontSize: 12, textTransform: "uppercase", marginBottom: 12 }}>Who We Are</p>
          <h2 style={styles.sectionTitle}>About Us</h2>
          <div style={styles.sectionLine} />
          <div style={styles.aboutGrid}>
            <div>
              <img src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800&q=80" alt="Photographer" style={styles.aboutImg} />
            </div>
            <div>
              <h3 style={{ fontSize: 28, fontWeight: 800, marginBottom: 20, lineHeight: 1.3 }}>We Don't Just Take Photos.<br /><span style={{ color: "#c9a84c" }}>We Tell Stories.</span></h3>
              <p style={{ color: "#999", lineHeight: 1.9, marginBottom: 16 }}>
                Founded in 2015, Lumière Photography is a boutique studio dedicated to capturing the raw, unfiltered beauty of every moment. We believe every frame is a chance to freeze time — to hold something fleeting forever.
              </p>
              <p style={{ color: "#999", lineHeight: 1.9, marginBottom: 32 }}>
                Our team of passionate photographers specializes in portraits, nature, and urban photography. Whether it's a wedding, a brand shoot, or a personal session, we approach every project with the same dedication to craft and light.
              </p>
              <div style={{ display: "flex", gap: 16 }}>
                <button style={styles.btn} onClick={() => setPage("Contact")}>Work With Us</button>
                <button style={styles.btnOutline} onClick={() => setPage("Portfolio")}>See Our Work</button>
              </div>
              <div style={styles.statsRow}>
                {[["500+", "Sessions"], ["12", "Awards"], ["8", "Years"], ["98%", "Satisfaction"]].map(([n, l]) => (
                  <div key={l} style={styles.stat}>
                    <div style={styles.statNum}>{n}</div>
                    <div style={styles.statLabel}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FEEDBACK */}
      {page === "Feedback" && (
        <div style={{ ...styles.section, paddingTop: 120 }}>
          <p style={{ textAlign: "center", color: "#c9a84c", letterSpacing: 4, fontSize: 12, textTransform: "uppercase", marginBottom: 12 }}>Testimonials</p>
          <h2 style={styles.sectionTitle}>What Clients Say</h2>
          <div style={styles.sectionLine} />
          <div style={styles.feedbackGrid}>
            {FEEDBACK.map((f, i) => (
              <div key={i} style={styles.card}>
                <div style={styles.avatar}>{f.avatar}</div>
                <div style={styles.stars}>{"★".repeat(f.rating)}{"☆".repeat(5 - f.rating)}</div>
                <p style={{ color: "#ccc", lineHeight: 1.8, marginBottom: 20, fontStyle: "italic" }}>"{f.text}"</p>
                <p style={{ margin: 0, fontWeight: 700, color: "#f0f0f0" }}>{f.name}</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 60 }}>
            <p style={{ color: "#888", marginBottom: 20 }}>Had a great experience? We'd love to hear from you!</p>
            <button style={styles.btn} onClick={() => setPage("Contact")}>Share Your Story</button>
          </div>
        </div>
      )}

      {/* CONTACT */}
      {page === "Contact" && (
        <div style={{ ...styles.section, paddingTop: 120 }}>
          <p style={{ textAlign: "center", color: "#c9a84c", letterSpacing: 4, fontSize: 12, textTransform: "uppercase", marginBottom: 12 }}>Get In Touch</p>
          <h2 style={styles.sectionTitle}>Contact Us</h2>
          <div style={styles.sectionLine} />
          <div style={styles.contactGrid}>
            <div>
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 32 }}>Send Us a Message</h3>
              <input style={styles.input} placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              <input style={styles.input} placeholder="Your Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              <textarea style={styles.textarea} placeholder="Tell us about your project..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
              <button style={styles.btn} onClick={send}>Send Message</button>
            </div>
            <div style={styles.contactInfo}>
              {[
                ["Location", "Gadakar Aali, Near Mangalwar Tale, Satara"],
                ["Email", "nimbalkarpv@gmail.com"],
                ["Phone", "+91 96894 03490"],
                ["Hours", "Mon–Fri: 9am – 6pm\nSat: 10am – 4pm"],
              ].map(([label, val]) => (
                <div key={label} style={styles.infoItem}>
                  <div style={styles.infoLabel}>{label}</div>
                  <div style={{ color: "#ccc", lineHeight: 1.7, whiteSpace: "pre-line" }}>{val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer style={styles.footer}>
        <div style={{ color: "#c9a84c", fontWeight: 700, letterSpacing: 4, fontSize: 16, marginBottom: 12 }}>PRATIK PHOTOS</div>
        <div style={{ display: "flex", justifyContent: "center", gap: 32, marginBottom: 16 }}>
          {NAV.map(n => (
            <span key={n} onClick={() => setPage(n)} style={{ cursor: "pointer", color: "#555", fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>{n}</span>
          ))}
        </div>
        <p style={{ margin: 0 }}>© 2026 Pratik Photos. All rights reserved.</p>
      </footer>

      {/* MODAL */}
      {modal && (
        <div style={styles.modal} onClick={() => setModal(null)}>
          <div style={{ textAlign: "center" }}>
            <img src={modal.url} alt={modal.title} style={styles.modalImg} />
            <p style={{ color: "#c9a84c", letterSpacing: 3, marginTop: 16, textTransform: "uppercase", fontSize: 13 }}>{modal.title} — {modal.category}</p>
            <p style={{ color: "#555", fontSize: 13 }}>Click anywhere to close</p>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && <div style={styles.toast}>✓ Message sent! We'll be in touch soon.</div>}
    </div>
  );
}