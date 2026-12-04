import React, { useMemo, useState } from "react";
import { cafe } from "./content.js";
import { sendCafeEnquiry } from "./lib/enquiry.js";
import StaffInbox from "./components/StaffInbox.jsx";

function Arrow() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M10 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#top" className="brand" aria-label="Jamy Cafe Shop home">
          <span className="brand-icon" aria-hidden="true">j.</span>
          <span><strong>jamy</strong><small>CAFE SHOP</small></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span /><span />
        </button>
        <nav id="site-nav" className={menuOpen ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
          <a href="#menu" onClick={() => setMenuOpen(false)}>Menu</a>
          <a href="#visit" onClick={() => setMenuOpen(false)}>Visit</a>
          <a href="#enquire" className="nav-cta" onClick={() => setMenuOpen(false)}>Get in touch <Arrow /></a>
        </nav>
      </div>
    </header>
  );
}

function MenuSection() {
  const categories = useMemo(() => {
    const fromItems = cafe.menuItems.map((item) => item.category).filter(Boolean);
    return ["All", ...new Set(fromItems)];
  }, []);
  const [activeCategory, setActiveCategory] = useState("All");
  const items = cafe.menuItems.filter((item) => activeCategory === "All" || item.category === activeCategory);

  return (
    <section className="menu-section section-wrap" id="menu">
      <div className="menu-heading">
        <div>
          <span className="eyebrow">MADE FOR THE MOMENT</span>
          <h2>Something good<br /><em>is on the menu.</em></h2>
        </div>
        <p>Sample menu for design preview only. Items, ingredients and prices are illustrative placeholders, not the cafe's actual offer.</p>
      </div>

      {cafe.menuPublished && cafe.menuItems.length > 0 ? (
        <>
          <div className="category-bar" role="group" aria-label="Filter menu by category">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={activeCategory === category ? "category-chip active" : "category-chip"}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="menu-grid">
            {items.map((item) => (
              <article className="menu-card" key={item.id}>
                {item.image ? (
                  <img src={item.image} alt={item.imageAlt || item.name} loading="lazy" />
                ) : (
                  <div className="menu-placeholder" aria-hidden="true"><span>jamy</span></div>
                )}
                <div className="menu-card-body">
                  <div className="menu-card-title"><h3>{item.name}</h3><strong>{item.priceLabel}</strong></div>
                  <p>{item.description}</p>
                  {item.dietaryNote && <small>{item.dietaryNote}</small>}
                </div>
              </article>
            ))}
          </div>
        </>
      ) : (
        <div className="menu-empty">
          <span className="empty-stamp" aria-hidden="true">J.</span>
          <div>
            <span className="menu-status">MENU UPDATE IN PROGRESS</span>
            <h3>The current menu is being prepared.</h3>
            <p>Jamy Cafe Shop's real food and drink items, descriptions and prices will appear here after they are confirmed. We won't display sample dishes or invented prices as real products.</p>
            <a href="#enquire" className="text-link">Ask about today's selection <Arrow /></a>
          </div>
        </div>
      )}
    </section>
  );
}

function localDateIso() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

function EnquiryForm() {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);
  const [draft, setDraft] = useState("");

  async function submit(event) {
    event.preventDefault();
    if (busy) return;

    const form = event.currentTarget;
    const values = new FormData(form);
    const payload = {
      name: String(values.get("name") || "").trim(),
      contact: String(values.get("contact") || "").trim(),
      email: String(values.get("email") || "").trim(),
      enquiryType: String(values.get("enquiryType") || "").trim(),
      desiredDate: String(values.get("desiredDate") || "").trim(),
      desiredTime: String(values.get("desiredTime") || "").trim(),
      partySize: String(values.get("partySize") || "").trim(),
      details: String(values.get("details") || "").trim(),
      consent: values.get("consent") === "on",
    };

    if (!payload.name || !payload.contact || !payload.enquiryType || !payload.consent) {
      setStatus({ type: "error", text: "Please complete the required fields and confirm that the cafe may use your details to reply." });
      return;
    }

    setBusy(true);
    setStatus(null);
    try {
      const result = await sendCafeEnquiry(payload);
      if (result.sent) {
        form.reset();
        setDraft("");
        setStatus({ type: "success", text: "Your enquiry was saved successfully. Jamy Cafe Shop has not been notified automatically. This is not a confirmed booking or order." });
      } else {
        setDraft([
          "Jamy Cafe Shop — visit / order enquiry",
          "Name: " + payload.name,
          "Contact: " + payload.contact,
          "Email: " + (payload.email || "Not provided"),
          "Enquiry: " + payload.enquiryType,
          "Preferred date: " + (payload.desiredDate || "Not specified"),
          "Preferred time: " + (payload.desiredTime || "Not specified"),
          "Party size: " + (payload.partySize || "Not specified"),
          "Details: " + (payload.details || "None"),
          "",
          "Please confirm availability, menu, final price and any dietary/allergen information before accepting this as an order.",
        ].join("\n"));
        setStatus({
          type: "notice",
          text: "The cafe's enquiry inbox is not connected yet. Nothing has been sent, reserved, charged or stored. Copy the message below and contact the cafe using its confirmed channel.",
        });
      }
    } catch (error) {
      setStatus({ type: "error", text: error instanceof Error ? error.message : "Your enquiry could not be prepared. Please try again." });
    } finally {
      setBusy(false);
    }
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setStatus({ type: "success", text: "Enquiry text copied. It has not been sent or accepted as an order." });
    } catch {
      setStatus({ type: "error", text: "Clipboard access was unavailable. Select the text and copy it manually." });
    }
  }

  return (
    <div className="form-card">
      <div className="form-heading">
        <span className="eyebrow">A NOTE TO THE CAFE</span>
        <h3>How can we help?</h3>
        <p>Use this form to ask about a visit, group gathering or an order enquiry. The cafe must confirm availability and details.</p>
      </div>
      <form onSubmit={submit} noValidate>
        <div className="form-grid">
          <label className="field">
            <span>Your name <b>*</b></span>
            <input name="name" autoComplete="name" maxLength="100" required placeholder="Full name" />
          </label>
          <label className="field">
            <span>Phone / messaging contact <b>*</b></span>
            <input name="contact" autoComplete="tel" maxLength="80" required placeholder="How can the cafe reach you?" />
          </label>
          <label className="field">
            <span>Email address</span>
            <input type="email" name="email" autoComplete="email" maxLength="120" placeholder="you@example.com" />
          </label>
          <label className="field">
            <span>What is this about? <b>*</b></span>
            <select name="enquiryType" defaultValue="" required>
              <option value="" disabled>Choose one</option>
              <option>General question</option>
              <option>Visit / table enquiry</option>
              <option>Group gathering</option>
              <option>Takeaway / order enquiry</option>
              <option>Menu / dietary question</option>
              <option>Other</option>
            </select>
          </label>
          <label className="field">
            <span>Preferred date</span>
            <input type="date" name="desiredDate" min={localDateIso()} />
          </label>
          <label className="field">
            <span>Preferred time</span>
            <input type="time" name="desiredTime" />
          </label>
          <label className="field">
            <span>Number of people (optional)</span>
            <input type="number" name="partySize" min="1" max="30" inputMode="numeric" placeholder="e.g. 2" />
          </label>
          <label className="field field-wide">
            <span>Message / order details</span>
            <textarea name="details" rows="4" maxLength="700" placeholder="Tell us what you would like to ask about. Please confirm menu items, prices and allergens directly with cafe staff." />
          </label>
        </div>
        <label className="consent-field">
          <input type="checkbox" name="consent" required />
          <span>I agree that Jamy Cafe Shop may use these details to respond to this enquiry.</span>
        </label>
        <button className="button button-brown form-submit" type="submit" disabled={busy}>
          {busy ? "Sending…" : "Send my enquiry"} <Arrow />
        </button>
        <p className="privacy-note">A request is not a confirmed booking or order. No payment is taken through this website.</p>
        {status && <div className={"form-status status-" + status.type} role={status.type === "error" ? "alert" : "status"}>{status.text}</div>}
        {draft && (
          <div className="draft-panel">
            <label htmlFor="cafe-enquiry-draft">Your enquiry text</label>
            <textarea id="cafe-enquiry-draft" readOnly rows="9" value={draft} />
            <button className="button button-outline" type="button" onClick={copyDraft}>Copy enquiry</button>
          </div>
        )}
      </form>
    </div>
  );
}

function App() {
  const [openFaq, setOpenFaq] = useState(0);
  const [showStaff, setShowStaff] = useState(false);

  return (
    <div className="app-shell" id="top">
      <div className="demo-preview-banner" role="note">
        <strong>DEMO PREVIEW ONLY</strong>
        <span>Sample business details, programmes, menu items, prices and contacts. Not approved for real customer use.</span>
      </div>
      <Header />
      <main id="main">
        <section className="hero">
          <div className="hero-image-shape" aria-hidden="true">
            <div className="cup-shape"><span /><i /></div>
            <div className="hero-leaf leaf-a" />
            <div className="hero-leaf leaf-b" />
            <div className="hero-leaf leaf-c" />
          </div>
          <div className="hero-inner section-wrap">
            <div className="hero-copy">
              <span className="eyebrow">A PLACE TO PAUSE</span>
              <h1>Good days<br />start with<br /><em>good coffee.</em></h1>
              <p>{cafe.introduction}</p>
              <div className="hero-actions">
                <a href="#menu" className="button button-cream">Explore the menu <Arrow /></a>
                <a href="#story" className="hero-text-link">A little about Jamy <span>↓</span></a>
              </div>
            </div>
            <div className="hero-side-note">
              <span>JAMY / CAFE SHOP</span>
              <p>A thoughtful space for the everyday moments worth slowing down for.</p>
            </div>
            <div className="hero-bottom"><span>TAKE A BREATH</span><span>STAY A LITTLE</span><span>ENJOY THE MOMENT</span></div>
          </div>
        </section>

        <section className="story-section section-wrap" id="story">
          <div className="story-aside">
            <span className="eyebrow">THE JAMY FEELING</span>
            <span className="story-seal" aria-hidden="true">a good<br /><em>pause</em><br />for you</span>
          </div>
          <div className="story-copy">
            <h2>Not every moment needs to be in a hurry.</h2>
            <p>{cafe.story}</p>
            <a href="#visit" className="text-link">Plan a visit <Arrow /></a>
          </div>
        </section>

        <MenuSection />

        <section className="visit-section" id="visit">
          <div className="visit-inner section-wrap">
            <div>
              <span className="eyebrow">COME BY WHEN IT SUITS YOU</span>
              <h2>Make a little<br /><em>room for good.</em></h2>
            </div>
            <div className="visit-details">
              <div className="visit-detail">
                <span>01 / FIND US</span>
                <h3>Location</h3>
                <p>{cafe.visit.address || "The official cafe address will be added after confirmation."}</p>
              </div>
              <div className="visit-detail">
                <span>02 / SAY HELLO</span>
                <h3>Contact</h3>
                <p>{cafe.visit.phone || "Phone and messaging contact to be confirmed."}</p>
              </div>
              <div className="visit-detail">
                <span>03 / WHEN TO VISIT</span>
                <h3>Opening hours</h3>
                <p>{cafe.visit.openingHours.length ? cafe.visit.openingHours.map((item) => item.label).join(" · ") : "Current opening hours are not yet confirmed."}</p>
              </div>
              <p className="visit-caveat">Please confirm the address and opening hours directly with Jamy Cafe Shop before travelling.</p>
            </div>
          </div>
        </section>

        <section className="faq-section section-wrap" id="questions">
          <div className="faq-heading">
            <span className="eyebrow">A FEW DETAILS</span>
            <h2>Before you<br />drop in.</h2>
          </div>
          <div className="faq-list">
            {cafe.faqs.map((item, index) => {
              const expanded = openFaq === index;
              return (
                <article className="faq-item" key={item.question}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={"faq-" + index}
                      onClick={() => setOpenFaq(expanded ? -1 : index)}
                    >
                      {item.question}<span aria-hidden="true">{expanded ? "−" : "+"}</span>
                    </button>
                  </h3>
                  <div id={"faq-" + index} hidden={!expanded} className="faq-answer"><p>{item.answer}</p></div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="enquiry-section" id="enquire">
          <div className="enquiry-inner section-wrap">
            <div className="enquiry-copy">
              <span className="eyebrow">LET'S MAKE A PLAN</span>
              <h2>Drop us<br /><em>a note.</em></h2>
              <p>Ask about today's menu, a visit or a group gathering. The team can confirm current availability and details directly.</p>
              <div className="enquiry-note"><span>J.</span><p>Friendly reminder: a request sent from this page is only an enquiry until the cafe confirms it.</p></div>
            </div>
            <EnquiryForm />
          </div>
        </section>
      </main>
      {showStaff && <StaffInbox siteKey="cafe" table="cafe_enquiries" siteName="Jamy Cafe Shop" fields={[{key:"created_at",label:"Submitted"},{key:"name",label:"Name"},{key:"contact",label:"Phone / contact"},{key:"email",label:"Email"},{key:"enquiry_type",label:"Enquiry type"},{key:"desired_date",label:"Preferred date"},{key:"desired_time",label:"Preferred time"},{key:"party_size",label:"Party size"},{key:"details",label:"Details"}]} />}
      <footer className="site-footer">
        <div className="footer-inner">
          <a className="footer-brand" href="#top">jamy<span>.</span></a>
          <p>CAFE SHOP · A PLACE TO PAUSE</p>
          <a href="#top">BACK TO TOP ↑</a>
          <button className="staff-access-trigger" type="button" onClick={() => setShowStaff((value) => !value)}>{showStaff ? "Close staff access" : "Staff access"}</button>
          <small>Menu, prices, address, contact details and opening hours must be verified by the cafe owner before public launch.</small>
        </div>
      </footer>
    </div>
  );
}

export default App;
