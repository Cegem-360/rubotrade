// Shared chrome + UI bits for the Rubo Trade B2B site.
// Header, footer, certification strip, product card, stat block, primitives.

const { useState, useEffect, useMemo, useRef } = React;

// ─────────────────────────────────────────────────────────────────────────────
// Inline icons — single-stroke, technical feel. No emoji.

const RTIcon = {
  chevron: (p) => (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M6 3l5 5-5 5" />
    </svg>
  ),
  arrow: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  ),
  cart: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 5h2l2.5 11.5a2 2 0 0 0 2 1.5h7.5a2 2 0 0 0 2-1.4L21 9H6" />
      <circle cx="10" cy="21" r="1.4" fill="currentColor"/>
      <circle cx="18" cy="21" r="1.4" fill="currentColor"/>
    </svg>
  ),
  doc: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
      <path d="M14 3v5h5M8 13h8M8 17h6" />
    </svg>
  ),
  check: (p) => (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 8.5l3.2 3L13 4.5" />
    </svg>
  ),
  factory: (p) => (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 21V11l5 3V11l5 3V7l8 5v9z" />
      <path d="M7 21v-3M12 21v-3M17 21v-3" />
    </svg>
  ),
  truck: (p) => (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M2 7h11v10H2zM13 10h5l3 4v3h-8z" />
      <circle cx="6" cy="18" r="1.8" fill="currentColor"/>
      <circle cx="17" cy="18" r="1.8" fill="currentColor"/>
    </svg>
  ),
  shield: (p) => (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
      <path d="M9 12l2.2 2L15 10" />
    </svg>
  ),
  recycle: (p) => (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M7 8l2-3 3 5M17 16l-2 3-3-5M5 17l-1-3 5-1M19 7l1 3-5 1M12 5l3 5M12 19l-3-5" />
    </svg>
  ),
  pin: (p) => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 22s7-7.5 7-13a7 7 0 1 0-14 0c0 5.5 7 13 7 13z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  ),
  phone: (p) => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  ),
  mail: (p) => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  ),
  search: (p) => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-4-4" />
    </svg>
  ),
  globe: (p) => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
  ),
  user: (p) => (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6" />
    </svg>
  ),
  lock: (p) => (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="4" y="11" width="16" height="10" rx="2"/>
      <path d="M8 11V8a4 4 0 1 1 8 0v3"/>
    </svg>
  ),
  card: (p) => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2"/>
      <path d="M3 10h18M7 16h4"/>
    </svg>
  ),
  bank: (p) => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 10l9-5 9 5v2H3z"/>
      <path d="M5 12v6M9 12v6M15 12v6M19 12v6M3 20h18"/>
    </svg>
  ),
  box: (p) => (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 7l9-4 9 4-9 4-9-4z"/>
      <path d="M3 7v10l9 4 9-4V7M12 11v10"/>
    </svg>
  ),
  plus: (p) => (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" {...p}>
      <path d="M8 3v10M3 8h10" />
    </svg>
  ),
  minus: (p) => (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" {...p}>
      <path d="M3 8h10" />
    </svg>
  ),
  x: (p) => (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" {...p}>
      <path d="M3 3l10 10M13 3L3 13" />
    </svg>
  ),
};

// ─────────────────────────────────────────────────────────────────────────────
// HEADER

function RTHeader({ route, navigate, cartCount, openCart, user, signOut }) {
  const NAV = [
    ["products", "Products"],
    ["capabilities", "Capabilities"],
    ["certifications", "Certifications"],
    ["about", "Company"],
    ["contact", "Contact"],
  ];
  const [accountOpen, setAccountOpen] = useState(false);
  return (
    <header className="rt-header">
      <div className="rt-header__topstrip">
        <div className="rt-shell rt-header__topstrip-inner">
          <span><RTIcon.pin /> Vajag külterület 020/45, Hungary · GPS 47.21, 18.13</span>
          <span className="rt-header__topstrip-spacer" />
          <span><RTIcon.phone /> +36 30 000 0000</span>
          <span><RTIcon.mail /> sales@rubo-trade.hu</span>
          <span className="rt-header__lang"><RTIcon.globe /> EN</span>
        </div>
      </div>
      <div className="rt-shell rt-header__main">
        <button className="rt-header__brand" onClick={() => navigate("home")}>
          <img src="assets/logo.jpg" alt="Rubo-Trade Kft." />
        </button>
        <nav className="rt-header__nav">
          {NAV.map(([key, label]) => (
            <button
              key={key}
              className={"rt-header__nav-btn" + (route.name === key ? " is-active" : "")}
              onClick={() => navigate(key)}
            >
              {label}
            </button>
          ))}
        </nav>
        <div className="rt-header__actions">
          <div className="rt-header__account">
            <button
              className="rt-header__account-btn"
              onClick={() => setAccountOpen(!accountOpen)}
            >
              <RTIcon.user />
              <span className="rt-header__account-label">
                {user ? user.name.split(" ")[0] : "Sign in"}
              </span>
              <RTIcon.chevron style={{ transform: accountOpen ? "rotate(90deg)" : "", transition: "transform .15s" }} />
            </button>
            {accountOpen && (
              <>
                <div className="rt-header__account-scrim" onClick={() => setAccountOpen(false)} />
                <div className="rt-header__account-menu">
                  {user ? (
                    <>
                      <div className="rt-header__account-user">
                        <div className="rt-header__account-avatar">{user.name[0]}</div>
                        <div>
                          <div className="rt-header__account-name">{user.name}</div>
                          <div className="rt-header__account-company">{user.company}</div>
                        </div>
                      </div>
                      <button onClick={() => { setAccountOpen(false); navigate("account"); }}>
                        <RTIcon.user /> My account
                      </button>
                      <button onClick={() => { setAccountOpen(false); navigate("account", { tab: "orders" }); }}>
                        <RTIcon.box /> My orders
                      </button>
                      <button onClick={() => { setAccountOpen(false); navigate("cart"); }}>
                        <RTIcon.cart /> Cart ({cartCount})
                      </button>
                      <div className="rt-header__account-sep" />
                      <button className="rt-header__account-signout" onClick={() => { setAccountOpen(false); signOut(); }}>
                        Sign out
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="rt-header__account-intro">
                        Sign in to your B2B account to track orders, save addresses and reorder in one click.
                      </div>
                      <button className="rt-btn rt-btn--accent" onClick={() => { setAccountOpen(false); navigate("signin"); }}>
                        Sign in
                      </button>
                      <button className="rt-btn rt-btn--outline" onClick={() => { setAccountOpen(false); navigate("register"); }}>
                        Create a B2B account
                      </button>
                    </>
                  )}
                </div>
              </>
            )}
          </div>
          <button className="rt-header__cart-btn" onClick={openCart}>
            <RTIcon.cart />
            <span>Cart</span>
            {cartCount > 0 && <span className="rt-header__cart-count">{cartCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// FOOTER

function RTFooter({ navigate }) {
  return (
    <footer className="rt-footer">
      <div className="rt-shell rt-footer__grid">
        <div className="rt-footer__brand-col">
          <div className="rt-footer__logo-wrap">
            <img src="assets/logo.jpg" alt="Rubo-Trade Kft." />
          </div>
          <p className="rt-footer__about">
            Rubo-Trade Kft. is a Hungarian aluminium foil container manufacturer supplying B2B
            partners across Central Europe. Five mould lines, one of three producers in the EU.
          </p>
          <div className="rt-footer__cert-row">
            {RT_CERTS.map((c) => (
              <div key={c.name} className="rt-footer__cert">
                <img src={c.image} alt={c.name} />
              </div>
            ))}
          </div>
        </div>

        <div className="rt-footer__col">
          <h4>Products</h4>
          {RT_PRODUCTS.map((p) => (
            <button key={p.code} onClick={() => navigate("product", { slug: p.slug })}>
              {p.name}
            </button>
          ))}
        </div>

        <div className="rt-footer__col">
          <h4>Company</h4>
          <button onClick={() => navigate("about")}>About Rubo-Trade</button>
          <button onClick={() => navigate("capabilities")}>Capabilities</button>
          <button onClick={() => navigate("certifications")}>Certifications</button>
          <button onClick={() => navigate("contact")}>Contact &amp; sales</button>
        </div>

        <div className="rt-footer__col rt-footer__contact-col">
          <h4>Plant &amp; Sales</h4>
          <p><RTIcon.pin /> Vajag külterület 020/45<br/>Hungary, EU</p>
          <p><RTIcon.phone /> +36 30 000 0000</p>
          <p><RTIcon.mail /> sales@rubo-trade.hu</p>
          <p className="rt-footer__gps">GPS · 47.2110 N, 18.1342 E</p>
        </div>
      </div>
      <div className="rt-shell rt-footer__legal">
        <span>© 2026 Rubo-Trade Kft. · All rights reserved.</span>
        <span className="rt-footer__legal-links">
          <button>General Terms of Sale</button>
          <button>Privacy</button>
          <button>Cookies</button>
        </span>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// PRODUCT CARD

function RTProductCard({ product, onOpen, onAddCart }) {
  return (
    <article className="rt-pcard">
      <button className="rt-pcard__image-btn" onClick={onOpen}>
        <div className="rt-pcard__image-wrap">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="rt-pcard__code">{product.code}</div>
      </button>
      <div className="rt-pcard__body">
        <h3 className="rt-pcard__name">{product.name}</h3>
        <p className="rt-pcard__tagline">{product.tagline}</p>
        <dl className="rt-pcard__specs">
          <div><dt>External</dt><dd>{product.spec["External (mm)"]}</dd></div>
          <div><dt>Volume</dt><dd>{product.spec["Volume"]}</dd></div>
          <div><dt>Wall</dt><dd>{product.spec["Wall thickness"]}</dd></div>
          <div><dt>MOQ</dt><dd>{(product.moq).toLocaleString("en-US")} pcs</dd></div>
        </dl>
        <div className="rt-pcard__price-row">
          <div className="rt-pcard__price">
            <span className="rt-pcard__price-from">from</span>
            <span className="rt-pcard__price-value">{product.unitHuf} HUF</span>
            <span className="rt-pcard__price-unit">/ piece</span>
          </div>
          <button className="rt-btn rt-btn--ghost rt-pcard__cta" onClick={onOpen}>
            View spec <RTIcon.arrow />
          </button>
        </div>
        <button className="rt-pcard__add" onClick={onAddCart}>
          <RTIcon.cart /> Add to cart
        </button>
      </div>
    </article>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// STAT BLOCK

function RTStat({ value, label }) {
  return (
    <div className="rt-stat">
      <div className="rt-stat__value">{value}</div>
      <div className="rt-stat__label">{label}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CERT BADGE

function RTCertBadge({ cert, size = "md" }) {
  return (
    <div className={"rt-cert rt-cert--" + size}>
      <div className="rt-cert__logo">
        <img src={cert.image} alt={cert.name} />
      </div>
      <div className="rt-cert__text">
        <div className="rt-cert__name">{cert.name}</div>
        <div className="rt-cert__sub">{cert.sub}</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SECTION HEADER

function RTSectionHead({ eyebrow, title, sub, align = "left" }) {
  return (
    <div className={"rt-secthead rt-secthead--" + align}>
      {eyebrow && <div className="rt-secthead__eyebrow">{eyebrow}</div>}
      <h2 className="rt-secthead__title">{title}</h2>
      {sub && <p className="rt-secthead__sub">{sub}</p>}
    </div>
  );
}

Object.assign(window, {
  RTIcon,
  RTHeader,
  RTFooter,
  RTProductCard,
  RTStat,
  RTCertBadge,
  RTSectionHead,
});
