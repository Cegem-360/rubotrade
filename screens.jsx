// Screens for Rubo Trade B2B webshop: Home, Products, ProductDetail,
// Capabilities, Certifications, About, Contact + the Quote drawer.

const { useState: rtUseState, useEffect: rtUseEffect, useMemo: rtUseMemo } = React;

// ─────────────────────────────────────────────────────────────────────────────
// HOME

function RTHome({ navigate, accent }) {
  return (
    <main className="rt-home" data-screen-label="Home">
      {/* Hero */}
      <section className="rt-hero">
        <div className="rt-hero__bg" />
        <div className="rt-shell rt-hero__grid">
          <div className="rt-hero__copy">
            <div className="rt-hero__eyebrow">Hungary · EN AW-8011 · B2B contract</div>
            <h1 className="rt-hero__title">
              Aluminium foil containers,<br/>
              <span className="rt-hero__title-accent">engineered in Hungary.</span>
            </h1>
            <p className="rt-hero__sub">
              Five mould lines. One European producer of three. Built for ready-meal, catering and
              retail private-label partners who need a reliable contract source from 200,000
              pieces upwards.
            </p>
            <div className="rt-hero__actions">
              <button className="rt-btn rt-btn--accent rt-btn--lg" onClick={() => navigate("products")}>
                Browse the 5 trays <RTIcon.arrow />
              </button>
              <button className="rt-btn rt-btn--outline-light rt-btn--lg" onClick={() => navigate("contact")}>
                Talk to production
              </button>
            </div>
          </div>
          <div className="rt-hero__visual">
            <div className="rt-hero__stack">
              <div className="rt-hero__stack-card rt-hero__stack-card--a">
                <img src="assets/products/wrinklewall-classic.webp" alt="" />
                <div className="rt-hero__stack-code">RT-100</div>
              </div>
              <div className="rt-hero__stack-card rt-hero__stack-card--b">
                <img src="assets/products/eclipse-gold.webp" alt="" />
                <div className="rt-hero__stack-code">RT-500</div>
              </div>
              <div className="rt-hero__stack-card rt-hero__stack-card--c">
                <img src="assets/products/lacquered-smoothwall.webp" alt="" />
                <div className="rt-hero__stack-code">RT-400</div>
              </div>
            </div>
            <div className="rt-hero__bigfig">
              <div className="rt-hero__bigfig-value">40<span>HUF</span></div>
              <div className="rt-hero__bigfig-label">unit price, indicative<br/>contract from 200,000 pcs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip — certifications */}
      <section className="rt-trustbar">
        <div className="rt-shell rt-trustbar__row">
          <div className="rt-trustbar__intro">
            <div className="rt-trustbar__eyebrow">Audited &amp; certified</div>
            <div className="rt-trustbar__title">Three certifications retail buyers can shortlist on.</div>
          </div>
          <div className="rt-trustbar__certs">
            {RT_CERTS.map((c) => (
              <div key={c.name} className="rt-trustbar__cert">
                <div className="rt-trustbar__cert-logo">
                  <img src={c.image} alt={c.name} />
                </div>
                <div className="rt-trustbar__cert-text">
                  <div className="rt-trustbar__cert-name">{c.name}</div>
                  <div className="rt-trustbar__cert-sub">{c.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Number band */}
      <section className="rt-numbers">
        <div className="rt-shell rt-numbers__row">
          {RT_NUMBERS.map((n) => <RTStat key={n.label} value={n.value} label={n.label} />)}
        </div>
      </section>

      {/* Products grid */}
      <section className="rt-section" id="home-products">
        <div className="rt-shell">
          <div className="rt-secthead-row">
            <RTSectionHead
              eyebrow="Catalogue"
              title="Five trays, made on five moulds."
              sub="Every container shipped from Rubo-Trade is drawn on one of these five lines. No outsourcing. Each line runs in food-grade EN AW-8011 with full traceability."
            />
            <button className="rt-btn rt-btn--ghost" onClick={() => navigate("products")}>
              Open the full catalogue <RTIcon.arrow />
            </button>
          </div>
          <div className="rt-pgrid rt-pgrid--3">
            {RT_PRODUCTS.map((p) => (
              <RTProductCard
                key={p.code}
                product={p}
                onOpen={() => navigate("product", { slug: p.slug })}
                onAddCart={() => window.__rtAddCart && window.__rtAddCart(p.code)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="rt-section rt-section--alt" id="home-why">
        <div className="rt-shell">
          <RTSectionHead
            eyebrow="Why Rubo-Trade"
            title={<>Small enough to be flexible.<br/>Engineered enough to be trusted.</>}
            sub="Two specialists with 20+ years of know-how. Own truck fleet. Recipe and alloy composition tuned to your product. We will quote a few-million-piece test run while a competitor would walk away."
            align="center"
          />
          <div className="rt-why__cards rt-why__cards--centered">
            <div className="rt-why__card">
              <RTIcon.factory />
              <h4>Hungary's only producer</h4>
              <p>One of just three foil-container manufacturers in Europe. The know-how lives in our plant.</p>
            </div>
            <div className="rt-why__card">
              <RTIcon.shield />
              <h4>Food-grade, audited</h4>
              <p>ISO 9001:2015, ISO 14001 and BRCS AA+ for packaging materials — fit for retail private label.</p>
            </div>
            <div className="rt-why__card">
              <RTIcon.truck />
              <h4>Own fleet</h4>
              <p>Hungarian-plated truck for Central-European delivery. Tight windows, predictable costs.</p>
            </div>
            <div className="rt-why__card">
              <RTIcon.recycle />
              <h4>100% recyclable</h4>
              <p>Aluminium is infinitely recyclable. Closed-loop scrap recovery on every line.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="rt-section">
        <div className="rt-shell">
          <RTSectionHead
            eyebrow="Markets we supply"
            title="Built for production partners."
            align="center"
          />
          <div className="rt-industries">
            {RT_INDUSTRIES.map((label, i) => (
              <div key={label} className="rt-industries__chip" data-tone={i % 4}>
                <span className="rt-industries__num">0{i+1}</span>
                <span className="rt-industries__label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="rt-cta">
        <div className="rt-shell rt-cta__inner">
          <div>
            <div className="rt-cta__eyebrow">Ready to specify?</div>
            <h2 className="rt-cta__title">Send us your brief — sample trays within two weeks.</h2>
          </div>
          <div className="rt-cta__actions">
            <button className="rt-btn rt-btn--accent rt-btn--lg" onClick={() => navigate("contact")}>
              Request samples <RTIcon.arrow />
            </button>
            <button className="rt-btn rt-btn--outline-light rt-btn--lg" onClick={() => navigate("products")}>
              See product specs
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCTS — catalogue view with filter bar

function RTProducts({ navigate }) {
  const [filter, setFilter] = rtUseState("all");
  const filterMap = {
    all: () => true,
    standard: (p) => p.code === "RT-100" || p.code === "RT-200" || p.code === "RT-300",
    premium: (p) => p.code === "RT-400" || p.code === "RT-500",
  };
  const list = RT_PRODUCTS.filter(filterMap[filter]);
  return (
    <main className="rt-page" data-screen-label="Products">
      <section className="rt-pagehead">
        <div className="rt-shell">
          <nav className="rt-crumbs"><button onClick={() => navigate("home")}>Home</button> / <span>Products</span></nav>
          <h1 className="rt-pagehead__title">Catalogue</h1>
          <p className="rt-pagehead__sub">
            Five aluminium foil containers. Every spec below is the standard run — gauge, alloy
            and dimensions can be tuned per contract from 200,000 pieces.
          </p>
        </div>
      </section>

      <section className="rt-section">
        <div className="rt-shell">
          <div className="rt-filterbar">
            <div className="rt-filterbar__group">
              {[
                ["all", "All trays", RT_PRODUCTS.length],
                ["standard", "Standard", 3],
                ["premium", "Premium", 2],
              ].map(([k, l, c]) => (
                <button
                  key={k}
                  className={"rt-filterbar__chip" + (filter === k ? " is-active" : "")}
                  onClick={() => setFilter(k)}
                >
                  {l} <span className="rt-filterbar__count">{c}</span>
                </button>
              ))}
            </div>
            <div className="rt-filterbar__meta">
              MOQ on all products · <strong>200,000 pcs</strong> · ex-works Vajag, HU
            </div>
          </div>
          <div className="rt-pgrid rt-pgrid--3">
            {list.map((p) => (
              <RTProductCard
                key={p.code}
                product={p}
                onOpen={() => navigate("product", { slug: p.slug })}
                onAddCart={() => window.__rtAddCart && window.__rtAddCart(p.code)}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCT DETAIL — with B2B quote configurator

function RTProductDetail({ slug, navigate }) {
  const product = RT_PRODUCTS.find((p) => p.slug === slug) || RT_PRODUCTS[0];
  const [qty, setQty] = rtUseState(product.moq);
  const [finish, setFinish] = rtUseState(product.finishes[0]);
  const [lidding, setLidding] = rtUseState("None");

  const totalHuf = qty * product.unitHuf;
  const pallets = Math.ceil(qty / product.palletQty);
  const isOk = qty >= product.moq;

  return (
    <main className="rt-page rt-pdp" data-screen-label={"Product · " + product.code}>
      <section className="rt-pagehead rt-pagehead--tight">
        <div className="rt-shell">
          <nav className="rt-crumbs">
            <button onClick={() => navigate("home")}>Home</button> /
            <button onClick={() => navigate("products")}> Products</button> /
            <span> {product.name}</span>
          </nav>
        </div>
      </section>

      <section className="rt-pdp__main">
        <div className="rt-shell rt-pdp__grid">
          <div className="rt-pdp__gallery">
            <div className="rt-pdp__image">
              <img src={product.image} alt={product.name} />
              <div className="rt-pdp__image-code">{product.code}</div>
            </div>
            <div className="rt-pdp__thumbs">
              {RT_PRODUCTS.filter(p => p.slug !== product.slug).slice(0,3).map(p => (
                <button key={p.code} className="rt-pdp__thumb" onClick={() => navigate("product", { slug: p.slug })}>
                  <img src={p.image} alt={p.name} />
                </button>
              ))}
            </div>
          </div>

          <div className="rt-pdp__info">
            <div className="rt-pdp__code">{product.code}</div>
            <h1 className="rt-pdp__name">{product.name}</h1>
            <p className="rt-pdp__tagline">{product.tagline}</p>
            <p className="rt-pdp__desc">{product.description}</p>

            <div className="rt-pdp__bestfor">
              <div className="rt-pdp__bestfor-label">Best for</div>
              <div className="rt-pdp__bestfor-chips">
                {product.bestFor.map((b) => (
                  <span key={b} className="rt-pdp__chip"><RTIcon.check /> {b}</span>
                ))}
              </div>
            </div>

            {/* Configurator */}
            <div className="rt-pdp__config">
              <div className="rt-pdp__config-head">
                <h3>Configure &amp; quote</h3>
                <div className="rt-pdp__config-note">B2B · ex-works Vajag, HU</div>
              </div>

              <div className="rt-pdp__field">
                <label>Finish</label>
                <div className="rt-pdp__options">
                  {product.finishes.map((f) => (
                    <button
                      key={f}
                      className={"rt-pdp__opt" + (finish === f ? " is-active" : "")}
                      onClick={() => setFinish(f)}
                    >{f}</button>
                  ))}
                </div>
              </div>

              <div className="rt-pdp__field">
                <label>Lidding</label>
                <div className="rt-pdp__options">
                  {["None", "Board lid", "Heat-seal foil", "A-PET dome"].map((f) => (
                    <button
                      key={f}
                      className={"rt-pdp__opt" + (lidding === f ? " is-active" : "")}
                      onClick={() => setLidding(f)}
                    >{f}</button>
                  ))}
                </div>
              </div>

              <div className="rt-pdp__field">
                <label>Quantity (pieces)</label>
                <div className="rt-pdp__qty">
                  <button className="rt-pdp__qty-btn" onClick={() => setQty(Math.max(product.moq, qty - 50000))}>
                    <RTIcon.minus />
                  </button>
                  <input
                    type="number"
                    value={qty}
                    onChange={(e) => setQty(parseInt(e.target.value) || 0)}
                    step={10000}
                  />
                  <button className="rt-pdp__qty-btn" onClick={() => setQty(qty + 50000)}>
                    <RTIcon.plus />
                  </button>
                  <div className="rt-pdp__qty-presets">
                    {[200000, 500000, 1000000, 2000000].map((q) => (
                      <button key={q} className={"rt-pdp__qty-preset" + (qty === q ? " is-active" : "")} onClick={() => setQty(q)}>
                        {q >= 1000000 ? (q/1000000) + "M" : (q/1000) + "k"}
                      </button>
                    ))}
                  </div>
                </div>
                {!isOk && (
                  <div className="rt-pdp__moq-warn">
                    Minimum order quantity is {product.moq.toLocaleString("en-US")} pieces.
                  </div>
                )}
              </div>

              <div className="rt-pdp__totals">
                <div className="rt-pdp__total-row">
                  <span>Unit price (indicative)</span>
                  <span>{product.unitHuf} HUF</span>
                </div>
                <div className="rt-pdp__total-row">
                  <span>Pallets (≈{product.palletQty.toLocaleString("en-US")} pcs / pallet)</span>
                  <span>{pallets}</span>
                </div>
                <div className="rt-pdp__total-row">
                  <span>Lead time</span>
                  <span>{product.leadDays} days from PO</span>
                </div>
                <div className="rt-pdp__total-row rt-pdp__total-row--big">
                  <span>Order total, indicative</span>
                  <span>{totalHuf.toLocaleString("en-US")} HUF</span>
                </div>
              </div>

              <div className="rt-pdp__cta-row">
                <button
                  className="rt-btn rt-btn--accent rt-btn--lg rt-pdp__cta-primary"
                  disabled={!isOk}
                  onClick={() => window.__rtAddCart && window.__rtAddCart(product.code, { qty, finish, lidding })}
                >
                  <RTIcon.cart /> Add to cart <RTIcon.arrow />
                </button>
                <button className="rt-btn rt-btn--outline rt-btn--lg" onClick={() => navigate("contact")}>
                  Request samples
                </button>
              </div>
              <p className="rt-pdp__legal">
                Orders are confirmed within 1 working day by our sales engineering team.
                All prices exclude VAT. Final shipping cost calculated at checkout.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Spec sheet */}
      <section className="rt-section rt-section--alt">
        <div className="rt-shell rt-pdp__spec-grid">
          <div>
            <RTSectionHead eyebrow="Technical sheet" title="Specifications" />
            <dl className="rt-pdp__spec">
              {Object.entries(product.spec).map(([k, v]) => (
                <div key={k} className="rt-pdp__spec-row">
                  <dt>{k}</dt><dd>{v}</dd>
                </div>
              ))}
              <div className="rt-pdp__spec-row">
                <dt>Pieces per pallet</dt><dd>{product.palletQty.toLocaleString("en-US")}</dd>
              </div>
              <div className="rt-pdp__spec-row">
                <dt>Standard lead time</dt><dd>{product.leadDays} days from confirmed PO</dd>
              </div>
              <div className="rt-pdp__spec-row">
                <dt>Minimum order</dt><dd>{product.moq.toLocaleString("en-US")} pieces</dd>
              </div>
            </dl>
          </div>
          <div>
            <RTSectionHead eyebrow="Compliance" title="Food-contact &amp; sustainability" />
            <ul className="rt-pdp__compliance">
              <li><RTIcon.check /> Food contact — Regulation (EC) 1935/2004</li>
              <li><RTIcon.check /> UNI EN 13430:2005 — recyclable packaging</li>
              <li><RTIcon.check /> EU 10/2011 migration compliant</li>
              <li><RTIcon.check /> Oven safe to 220 °C · freezer safe to −40 °C</li>
              <li><RTIcon.check /> 100% recyclable aluminium · closed-loop scrap</li>
            </ul>
            <div className="rt-pdp__downloads">
              <button className="rt-pdp__dl"><RTIcon.doc /> Technical drawing (PDF, 240 KB)</button>
              <button className="rt-pdp__dl"><RTIcon.doc /> Migration report (PDF, 480 KB)</button>
              <button className="rt-pdp__dl"><RTIcon.doc /> Declaration of Compliance (PDF, 120 KB)</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

Object.assign(window, {
  RTHome,
  RTProducts,
  RTProductDetail,
});
