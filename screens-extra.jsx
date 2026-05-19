// Secondary screens: Capabilities, Certifications, About, Contact + Quote drawer.

const { useState: rtUseState2, useEffect: rtUseEffect2 } = React;

// ─────────────────────────────────────────────────────────────────────────────
// CAPABILITIES

function RTCapabilities({ navigate }) {
  const steps = [
    { n: "01", title: "Brief & spec", body: "Send dimensions, volume, gauge, lidding and target market. We reply within 48h with feasibility, tooling cost (if any) and pricing tiers." },
    { n: "02", title: "Sample run", body: "Sample trays from existing tooling in 10–14 days. Custom geometry: a new die in 4–6 weeks." },
    { n: "03", title: "Validation", body: "We send a migration report, declaration of compliance and a packed-pallet photo set for line-test." },
    { n: "04", title: "Series production", body: "Confirmed PO, contracted alloy and gauge, locked delivery windows. Minimum 200,000 pieces per drop." },
    { n: "05", title: "Delivery", body: "Own truck for HU / AT / RO. EXW or DAP for the rest of Central Europe. Real-time tracking on request." },
  ];
  return (
    <main className="rt-page" data-screen-label="Capabilities">
      <section className="rt-pagehead">
        <div className="rt-shell">
          <nav className="rt-crumbs"><button onClick={() => navigate("home")}>Home</button> / <span>Capabilities</span></nav>
          <h1 className="rt-pagehead__title">Capabilities</h1>
          <p className="rt-pagehead__sub">
            What it takes to turn a 12-micron aluminium coil into a million traceable, food-grade
            trays. Two specialists, five mould lines, one closed loop.
          </p>
        </div>
      </section>

      <section className="rt-section">
        <div className="rt-shell">
          <div className="rt-cap-grid">
            <div className="rt-cap-card">
              <RTIcon.factory />
              <h3>Five mould lines</h3>
              <p>Every mould we own is in-house. No outsourcing, no third-party finishing. Tooling investment for a new shape stays with us.</p>
            </div>
            <div className="rt-cap-card">
              <RTIcon.shield />
              <h3>Alloy &amp; gauge tuning</h3>
              <p>EN AW-8011 base. Gauge from 60 to 200 μm. Temper H22 / H24 / H26 — calibrated to your product's oven, freezer and stack profile.</p>
            </div>
            <div className="rt-cap-card">
              <RTIcon.recycle />
              <h3>Closed-loop recovery</h3>
              <p>100% of off-cuts re-enter the melt. ISO 14001 program. Aluminium loses no quality in recycling — every piece can run again.</p>
            </div>
            <div className="rt-cap-card">
              <RTIcon.truck />
              <h3>Own truck fleet</h3>
              <p>Hungarian-plated truck, primary routes to Austria and Romania. Same-week dispatch on standard SKUs.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="rt-section rt-section--alt">
        <div className="rt-shell">
          <RTSectionHead
            eyebrow="How we run a contract"
            title="From brief to pallet, in five steps."
          />
          <ol className="rt-steps">
            {steps.map((s) => (
              <li key={s.n} className="rt-step">
                <div className="rt-step__num">{s.n}</div>
                <div className="rt-step__body">
                  <h4>{s.title}</h4>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rt-section">
        <div className="rt-shell rt-cap-quote">
          <div className="rt-cap-quote__mark">“</div>
          <blockquote>
            We're a small plant. That's the point. We will run a few-million-piece
            test contract that a larger competitor would walk away from — and we'll do it
            with the same alloy, the same line, and the same operators every time.
          </blockquote>
          <div className="rt-cap-quote__attr">Rubóczki Tibor · Owner, Rubo-Trade Kft.</div>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CERTIFICATIONS

function RTCertifications({ navigate }) {
  return (
    <main className="rt-page" data-screen-label="Certifications">
      <section className="rt-pagehead">
        <div className="rt-shell">
          <nav className="rt-crumbs"><button onClick={() => navigate("home")}>Home</button> / <span>Certifications</span></nav>
          <h1 className="rt-pagehead__title">Certifications &amp; compliance</h1>
          <p className="rt-pagehead__sub">
            Three independent audits that let retail private label, airline and ready-meal
            buyers shortlist Rubo-Trade without a separate factory inspection.
          </p>
        </div>
      </section>

      <section className="rt-section">
        <div className="rt-shell rt-certs-grid">
          {RT_CERTS.map((c) => (
            <div key={c.name} className="rt-cert-card">
              <div className="rt-cert-card__logo">
                <img src={c.image} alt={c.name} />
              </div>
              <h3>{c.name}</h3>
              <div className="rt-cert-card__sub">{c.sub}</div>
              <p>{c.body}</p>
              <button className="rt-cert-card__dl">
                <RTIcon.doc /> Download certificate (PDF)
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="rt-section rt-section--alt">
        <div className="rt-shell">
          <RTSectionHead
            eyebrow="Documentation pack"
            title="What we send with every quote."
          />
          <div className="rt-doclist">
            <div className="rt-doclist__item"><RTIcon.doc /> <span>Declaration of Compliance — EU 10/2011, EC 1935/2004</span></div>
            <div className="rt-doclist__item"><RTIcon.doc /> <span>Migration test report — independent laboratory</span></div>
            <div className="rt-doclist__item"><RTIcon.doc /> <span>Alloy &amp; gauge specification sheet</span></div>
            <div className="rt-doclist__item"><RTIcon.doc /> <span>Technical drawing — DWG / PDF</span></div>
            <div className="rt-doclist__item"><RTIcon.doc /> <span>Pallet / SKU labelling specification</span></div>
            <div className="rt-doclist__item"><RTIcon.doc /> <span>ISO 9001 &amp; ISO 14001 audit summary</span></div>
            <div className="rt-doclist__item"><RTIcon.doc /> <span>BRCS AA+ certificate of registration</span></div>
            <div className="rt-doclist__item"><RTIcon.doc /> <span>Carbon footprint per 1,000 pieces — by SKU</span></div>
          </div>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ABOUT

function RTAbout({ navigate }) {
  return (
    <main className="rt-page" data-screen-label="About">
      <section className="rt-pagehead">
        <div className="rt-shell">
          <nav className="rt-crumbs"><button onClick={() => navigate("home")}>Home</button> / <span>Company</span></nav>
          <h1 className="rt-pagehead__title">A small Hungarian plant<br/>with one specialist craft.</h1>
        </div>
      </section>

      <section className="rt-section">
        <div className="rt-shell rt-about__intro">
          <div className="rt-about__lead">
            <p>
              Rubo-Trade Kft. produces aluminium foil containers from its plant in Vajag, Hungary.
              We are the only foil-container manufacturer in the country, and one of just three in
              Europe — the other two are in Italy and the United Kingdom.
            </p>
            <p>
              The know-how to draw a thin aluminium sheet into a food-grade tray, with the right
              alloy, temper, gauge and geometry for an oven cycle, lives in our shop floor — and
              specifically in the two people who built it. We don't outsource. We don't subcontract.
            </p>
            <p>
              The business is run by Rubóczki Tibor. Sales contracts run a minimum of 200,000
              pieces. Below that volume, our partners would be better served by a wholesaler;
              above it, we are usually the most flexible and predictable choice on the continent.
            </p>
          </div>
          <aside className="rt-about__sidebar">
            <h4>At a glance</h4>
            <ul>
              <li><strong>Founded</strong><span>Rubo-Trade Kft.</span></li>
              <li><strong>Plant</strong><span>Vajag, Hungary (EU)</span></li>
              <li><strong>Activity</strong><span>Aluminium foil container manufacture</span></li>
              <li><strong>Mould lines</strong><span>5 in-house</span></li>
              <li><strong>MOQ</strong><span>200,000 pieces</span></li>
              <li><strong>Primary markets</strong><span>HU · AT · RO · DE · IT</span></li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="rt-section rt-section--alt">
        <div className="rt-shell">
          <RTSectionHead eyebrow="Numbers" title="What we run on." />
          <div className="rt-numbers__row">
            {RT_NUMBERS.map((n) => <RTStat key={n.label} value={n.value} label={n.label} />)}
          </div>
        </div>
      </section>

      <section className="rt-section">
        <div className="rt-shell">
          <RTSectionHead eyebrow="What we won't do" title="The honest list." />
          <div className="rt-about__wont">
            <div className="rt-about__wont-item">
              <span className="rt-about__wont-x"><RTIcon.x /></span>
              <div>
                <h4>Retail single packs</h4>
                <p>We don't sell direct to consumers. The plant is contract-only.</p>
              </div>
            </div>
            <div className="rt-about__wont-item">
              <span className="rt-about__wont-x"><RTIcon.x /></span>
              <div>
                <h4>Orders below 200,000 pieces</h4>
                <p>Tooling, alloy and run-time economics don't work below that.</p>
              </div>
            </div>
            <div className="rt-about__wont-item">
              <span className="rt-about__wont-x"><RTIcon.x /></span>
              <div>
                <h4>Plastic, A-PET or board manufacture</h4>
                <p>We source lidding partners but do not produce non-aluminium primary packaging.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CONTACT

function RTContact({ navigate }) {
  const [sent, setSent] = rtUseState2(false);
  const [form, setForm] = rtUseState2({
    company: "", name: "", email: "", country: "",
    product: "RT-100", qty: "200000", message: "",
  });
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  if (sent) {
    return (
      <main className="rt-page" data-screen-label="Contact / sent">
        <section className="rt-pagehead">
          <div className="rt-shell">
            <h1 className="rt-pagehead__title">Thank you.</h1>
            <p className="rt-pagehead__sub">
              Your brief is with our sales engineering team. You'll have a feasibility note,
              indicative pricing and a sample-availability date within 48 hours.
            </p>
            <div style={{display:"flex", gap:12, marginTop:24}}>
              <button className="rt-btn rt-btn--accent rt-btn--lg" onClick={() => navigate("products")}>
                Back to products <RTIcon.arrow />
              </button>
              <button className="rt-btn rt-btn--outline rt-btn--lg" onClick={() => setSent(false)}>
                Send another
              </button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="rt-page" data-screen-label="Contact">
      <section className="rt-pagehead">
        <div className="rt-shell">
          <nav className="rt-crumbs"><button onClick={() => navigate("home")}>Home</button> / <span>Contact</span></nav>
          <h1 className="rt-pagehead__title">Talk to production.</h1>
          <p className="rt-pagehead__sub">
            Send a brief, request samples, or arrange a plant visit. We reply within 48 hours.
          </p>
        </div>
      </section>

      <section className="rt-section">
        <div className="rt-shell rt-contact__grid">
          <form className="rt-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <div className="rt-form__row">
              <label>
                <span>Company *</span>
                <input required value={form.company} onChange={update("company")} placeholder="Acme Ready Meals Ltd."/>
              </label>
              <label>
                <span>Contact name *</span>
                <input required value={form.name} onChange={update("name")} placeholder="Jane Doe"/>
              </label>
            </div>
            <div className="rt-form__row">
              <label>
                <span>Business email *</span>
                <input required type="email" value={form.email} onChange={update("email")} placeholder="jane@acmemeals.com"/>
              </label>
              <label>
                <span>Country</span>
                <input value={form.country} onChange={update("country")} placeholder="Austria"/>
              </label>
            </div>
            <div className="rt-form__row">
              <label>
                <span>Product</span>
                <select value={form.product} onChange={update("product")}>
                  {RT_PRODUCTS.map((p) => (
                    <option key={p.code} value={p.code}>{p.code} · {p.name}</option>
                  ))}
                  <option value="custom">Custom geometry — please advise</option>
                </select>
              </label>
              <label>
                <span>Annual volume (pieces)</span>
                <input type="number" min="200000" step="50000" value={form.qty} onChange={update("qty")} />
              </label>
            </div>
            <label className="rt-form__msg">
              <span>Project brief</span>
              <textarea rows="5" value={form.message} onChange={update("message")}
                placeholder="Application (oven, freezer, MAP…), dimensions, lidding, target launch date, any existing tooling references."
              />
            </label>
            <div className="rt-form__legal">
              By submitting you agree to our processing your data for sales contact only.
              We don't pass it on, ever.
            </div>
            <div className="rt-form__actions">
              <button type="submit" className="rt-btn rt-btn--accent rt-btn--lg">
                Send brief <RTIcon.arrow />
              </button>
              <button type="button" className="rt-btn rt-btn--ghost" onClick={() => navigate("products")}>
                Browse catalogue first
              </button>
            </div>
          </form>

          <aside className="rt-contact__side">
            <h3>Plant &amp; sales</h3>
            <p><RTIcon.pin /> Vajag külterület 020/45<br/>Hungary, EU</p>
            <p><RTIcon.phone /> +36 30 000 0000</p>
            <p><RTIcon.mail /> sales@rubo-trade.hu</p>
            <div className="rt-contact__gps">
              <div className="rt-contact__gps-label">GPS for truck arrival</div>
              <div className="rt-contact__gps-value">47.2110 N · 18.1342 E</div>
            </div>
            <div className="rt-contact__hours">
              <h4>Office hours</h4>
              <div><span>Mon–Fri</span><span>08:00–17:00 CET</span></div>
              <div><span>Sat–Sun</span><span>Closed</span></div>
            </div>
            <div className="rt-contact__certs">
              {RT_CERTS.map((c) => (
                <img key={c.name} src={c.image} alt={c.name} />
              ))}
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// QUOTE DRAWER

function RTQuoteDrawer({ open, onClose, items, setItems, navigate }) {
  const lines = items.map((it) => {
    const p = RT_PRODUCTS.find((x) => x.code === it.code);
    return { ...it, product: p, total: it.qty * p.unitHuf };
  });
  const grandTotal = lines.reduce((s, l) => s + l.total, 0);

  rtUseEffect2(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <>
      <div className={"rt-drawer__scrim" + (open ? " is-open" : "")} onClick={onClose} />
      <aside className={"rt-drawer" + (open ? " is-open" : "")}>
        <div className="rt-drawer__head">
          <div>
            <div className="rt-drawer__eyebrow">Quote request</div>
            <h2 className="rt-drawer__title">{lines.length} {lines.length === 1 ? "product" : "products"}</h2>
          </div>
          <button className="rt-drawer__close" onClick={onClose} aria-label="Close">
            <RTIcon.x />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="rt-drawer__empty">
            <p>No products added yet. Use the catalogue to add SKUs to your quote brief — we'll bundle them into one request.</p>
            <button className="rt-btn rt-btn--accent" onClick={() => { onClose(); navigate("products"); }}>
              Browse the 5 trays <RTIcon.arrow />
            </button>
          </div>
        ) : (
          <>
            <div className="rt-drawer__list">
              {lines.map((l, idx) => (
                <div key={idx} className="rt-drawer__line">
                  <div className="rt-drawer__thumb">
                    <img src={l.product.image} alt="" />
                  </div>
                  <div className="rt-drawer__line-body">
                    <div className="rt-drawer__line-code">{l.product.code}</div>
                    <div className="rt-drawer__line-name">{l.product.name}</div>
                    <div className="rt-drawer__line-meta">
                      {l.finish || l.product.finishes[0]} · {l.lidding || "No lid"}
                    </div>
                    <div className="rt-drawer__line-qty">
                      <button onClick={() => setItems(items.map((x, i) => i === idx ? { ...x, qty: Math.max(l.product.moq, x.qty - 50000) } : x))}>
                        <RTIcon.minus />
                      </button>
                      <input
                        type="number"
                        value={l.qty}
                        onChange={(e) => setItems(items.map((x, i) => i === idx ? { ...x, qty: parseInt(e.target.value)||0 } : x))}
                      />
                      <button onClick={() => setItems(items.map((x, i) => i === idx ? { ...x, qty: x.qty + 50000 } : x))}>
                        <RTIcon.plus />
                      </button>
                      <span className="rt-drawer__line-unit">pcs</span>
                    </div>
                  </div>
                  <div className="rt-drawer__line-right">
                    <div className="rt-drawer__line-total">{l.total.toLocaleString("en-US")} HUF</div>
                    <button className="rt-drawer__line-remove" onClick={() => setItems(items.filter((_, i) => i !== idx))}>
                      <RTIcon.x /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="rt-drawer__foot">
              <div className="rt-drawer__totals">
                <div className="rt-drawer__totrow">
                  <span>Lines</span><span>{lines.length}</span>
                </div>
                <div className="rt-drawer__totrow">
                  <span>Total pieces</span>
                  <span>{lines.reduce((s, l) => s + l.qty, 0).toLocaleString("en-US")}</span>
                </div>
                <div className="rt-drawer__totrow rt-drawer__totrow--big">
                  <span>Indicative total</span>
                  <span>{grandTotal.toLocaleString("en-US")} HUF</span>
                </div>
              </div>
              <p className="rt-drawer__legal">
                Indicative total based on list unit price. Final quote within 48h — alloy, gauge,
                lidding and Incoterms reviewed by sales engineering.
              </p>
              <button className="rt-btn rt-btn--accent rt-btn--lg rt-drawer__cta" onClick={() => { onClose(); navigate("contact"); }}>
                Request formal quote <RTIcon.arrow />
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

Object.assign(window, {
  RTCapabilities,
  RTCertifications,
  RTAbout,
  RTContact,
  RTQuoteDrawer,
});
