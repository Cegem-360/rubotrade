// E-commerce screens: Cart, Checkout, OrderSuccess, SignIn, Register, Account.
// Also the mini-cart drawer (replaces the previous quote-drawer).

const { useState: rtC, useEffect: rtD, useMemo: rtE } = React;

// ─────────────────────────────────────────────────────────────────────────────
// MINI-CART DRAWER

function RTMiniCart({ open, onClose, items, setItems, navigate }) {
  const lines = items.map((it) => {
    const p = RT_PRODUCTS.find((x) => x.code === it.code);
    return { ...it, product: p, total: it.qty * p.unitHuf };
  });
  const grandTotal = lines.reduce((s, l) => s + l.total, 0);
  const totalPcs = lines.reduce((s, l) => s + l.qty, 0);

  rtD(() => {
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
            <div className="rt-drawer__eyebrow">Your cart</div>
            <h2 className="rt-drawer__title">{lines.length} {lines.length === 1 ? "product" : "products"}</h2>
          </div>
          <button className="rt-drawer__close" onClick={onClose} aria-label="Close">
            <RTIcon.x />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="rt-drawer__empty">
            <RTIcon.cart />
            <p>Your cart is empty. Browse the catalogue to add SKUs — minimum 200,000 pieces per product.</p>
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
                  <span>Total pieces</span>
                  <span>{totalPcs.toLocaleString("en-US")}</span>
                </div>
                <div className="rt-drawer__totrow rt-drawer__totrow--big">
                  <span>Subtotal</span>
                  <span>{grandTotal.toLocaleString("en-US")} HUF</span>
                </div>
              </div>
              <p className="rt-drawer__legal">
                VAT and shipping calculated at checkout. Lead time per SKU.
              </p>
              <div style={{display:"flex", gap:8}}>
                <button className="rt-btn rt-btn--outline" style={{flex:1, justifyContent:"center"}} onClick={() => { onClose(); navigate("cart"); }}>
                  View cart
                </button>
                <button className="rt-btn rt-btn--accent" style={{flex:1, justifyContent:"center"}} onClick={() => { onClose(); navigate("checkout"); }}>
                  Checkout <RTIcon.arrow />
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CART PAGE

function RTCartPage({ items, setItems, navigate }) {
  const lines = items.map((it) => {
    const p = RT_PRODUCTS.find((x) => x.code === it.code);
    return { ...it, product: p, total: it.qty * p.unitHuf };
  });
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const totalPcs = lines.reduce((s, l) => s + l.qty, 0);
  const vatRate = 0.27;
  const vat = subtotal * vatRate;
  const shipping = totalPcs > 0 ? 0 : 0; // ex-works default
  const total = subtotal + vat + shipping;

  if (lines.length === 0) {
    return (
      <main className="rt-page" data-screen-label="Cart (empty)">
        <section className="rt-pagehead">
          <div className="rt-shell">
            <nav className="rt-crumbs"><button onClick={() => navigate("home")}>Home</button> / <span>Cart</span></nav>
            <h1 className="rt-pagehead__title">Your cart is empty.</h1>
            <p className="rt-pagehead__sub">Browse the catalogue to add aluminium foil containers — minimum order 200,000 pieces per SKU.</p>
            <div style={{display:"flex", gap:12, marginTop:24}}>
              <button className="rt-btn rt-btn--accent rt-btn--lg" onClick={() => navigate("products")}>
                Browse products <RTIcon.arrow />
              </button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="rt-page rt-cart" data-screen-label="Cart">
      <section className="rt-pagehead">
        <div className="rt-shell">
          <nav className="rt-crumbs"><button onClick={() => navigate("home")}>Home</button> / <span>Cart</span></nav>
          <h1 className="rt-pagehead__title">Your cart</h1>
          <p className="rt-pagehead__sub">Review SKUs and quantities. Each line must meet the 200,000-piece minimum order quantity.</p>
        </div>
      </section>

      <section className="rt-section" style={{paddingTop: 32}}>
        <div className="rt-shell rt-cart__grid">
          <div className="rt-cart__lines">
            <div className="rt-cart__lines-head">
              <span>Product</span>
              <span>Configuration</span>
              <span>Quantity</span>
              <span style={{textAlign:"right"}}>Line total</span>
            </div>
            {lines.map((l, idx) => {
              const moqOk = l.qty >= l.product.moq;
              return (
                <div key={idx} className={"rt-cart__line" + (moqOk ? "" : " rt-cart__line--warn")}>
                  <div className="rt-cart__line-product">
                    <div className="rt-cart__line-image">
                      <img src={l.product.image} alt="" />
                    </div>
                    <div>
                      <div className="rt-cart__line-code">{l.product.code}</div>
                      <button className="rt-cart__line-name" onClick={() => navigate("product", { slug: l.product.slug })}>
                        {l.product.name}
                      </button>
                      <div className="rt-cart__line-unit">{l.product.unitHuf} HUF / pc · MOQ {l.product.moq.toLocaleString("en-US")}</div>
                    </div>
                  </div>
                  <div className="rt-cart__line-config">
                    <div><span>Finish</span><strong>{l.finish || l.product.finishes[0]}</strong></div>
                    <div><span>Lidding</span><strong>{l.lidding || "None"}</strong></div>
                    <div><span>Pallets</span><strong>{Math.ceil(l.qty / l.product.palletQty)}</strong></div>
                  </div>
                  <div className="rt-cart__line-qty">
                    <div className="rt-cart__line-qty-input">
                      <button onClick={() => setItems(items.map((x, i) => i === idx ? { ...x, qty: Math.max(0, x.qty - 50000) } : x))}>
                        <RTIcon.minus />
                      </button>
                      <input
                        type="number"
                        value={l.qty}
                        step={10000}
                        onChange={(e) => setItems(items.map((x, i) => i === idx ? { ...x, qty: parseInt(e.target.value) || 0 } : x))}
                      />
                      <button onClick={() => setItems(items.map((x, i) => i === idx ? { ...x, qty: x.qty + 50000 } : x))}>
                        <RTIcon.plus />
                      </button>
                    </div>
                    <div className="rt-cart__line-unit-label">pcs</div>
                    {!moqOk && (
                      <div className="rt-cart__line-warn">Below MOQ — increase to {l.product.moq.toLocaleString("en-US")}.</div>
                    )}
                  </div>
                  <div className="rt-cart__line-total">
                    <div className="rt-cart__line-total-value">{l.total.toLocaleString("en-US")} HUF</div>
                    <button className="rt-cart__line-remove" onClick={() => setItems(items.filter((_, i) => i !== idx))}>
                      <RTIcon.x /> Remove
                    </button>
                  </div>
                </div>
              );
            })}
            <div className="rt-cart__continue">
              <button className="rt-btn rt-btn--ghost" onClick={() => navigate("products")}>
                ← Continue shopping
              </button>
            </div>
          </div>

          <aside className="rt-cart__summary">
            <h3>Order summary</h3>
            <div className="rt-cart__summary-row">
              <span>Lines</span><span>{lines.length}</span>
            </div>
            <div className="rt-cart__summary-row">
              <span>Total pieces</span><span>{totalPcs.toLocaleString("en-US")}</span>
            </div>
            <div className="rt-cart__summary-row">
              <span>Subtotal</span><span>{subtotal.toLocaleString("en-US")} HUF</span>
            </div>
            <div className="rt-cart__summary-row">
              <span>VAT (27%)</span><span>{Math.round(vat).toLocaleString("en-US")} HUF</span>
            </div>
            <div className="rt-cart__summary-row">
              <span>Shipping</span><span className="rt-cart__shipping">Calculated at checkout</span>
            </div>
            <div className="rt-cart__summary-row rt-cart__summary-row--total">
              <span>Total</span><span>{Math.round(total).toLocaleString("en-US")} HUF</span>
            </div>
            <button
              className="rt-btn rt-btn--accent rt-btn--lg rt-cart__checkout-btn"
              onClick={() => navigate("checkout")}
              disabled={lines.some((l) => l.qty < l.product.moq)}
            >
              <RTIcon.lock /> Proceed to checkout
            </button>
            <div className="rt-cart__summary-perks">
              <div><RTIcon.truck /><span>Own truck — HU / AT / RO</span></div>
              <div><RTIcon.shield /><span>BRCS AA+ food-grade</span></div>
              <div><RTIcon.bank /><span>Net 30 for verified B2B accounts</span></div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// CHECKOUT

function RTCheckout({ items, navigate, user, onPlaceOrder }) {
  const lines = items.map((it) => {
    const p = RT_PRODUCTS.find((x) => x.code === it.code);
    return { ...it, product: p, total: it.qty * p.unitHuf };
  });
  const subtotal = lines.reduce((s, l) => s + l.total, 0);
  const vat = subtotal * 0.27;
  const [shipping, setShipping] = rtC("ownfleet");
  const shippingCost = shipping === "ownfleet" ? 120000 : shipping === "pickup" ? 0 : 280000;
  const total = subtotal + vat + shippingCost;
  const [payment, setPayment] = rtC("transfer");
  const [step, setStep] = rtC(1);
  const totalPcs = lines.reduce((s, l) => s + l.qty, 0);

  const [form, setForm] = rtC({
    company: user?.company || "",
    vat: "",
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    address1: "",
    address2: "",
    city: "",
    postal: "",
    country: "Austria",
    notes: "",
    poNumber: "",
    acceptTerms: false,
  });
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  if (lines.length === 0) {
    return (
      <main className="rt-page" data-screen-label="Checkout (empty)">
        <section className="rt-pagehead">
          <div className="rt-shell">
            <h1 className="rt-pagehead__title">Nothing to check out.</h1>
            <p className="rt-pagehead__sub">Add some products first.</p>
            <button className="rt-btn rt-btn--accent rt-btn--lg" onClick={() => navigate("products")} style={{marginTop:24}}>
              Browse products
            </button>
          </div>
        </section>
      </main>
    );
  }

  const placeOrder = (e) => {
    e.preventDefault();
    const order = {
      id: "RT-" + Date.now().toString().slice(-8),
      placed: new Date().toISOString(),
      lines, subtotal, vat, shippingCost, total, shipping, payment, form, totalPcs,
    };
    onPlaceOrder(order);
    navigate("order-success", { id: order.id });
  };

  return (
    <main className="rt-page rt-checkout" data-screen-label="Checkout">
      <section className="rt-checkout__head">
        <div className="rt-shell">
          <nav className="rt-crumbs"><button onClick={() => navigate("cart")}>Cart</button> / <span>Checkout</span></nav>
          <h1>Checkout</h1>
          <div className="rt-checkout__steps">
            {["Company", "Shipping", "Payment"].map((s, i) => (
              <button
                key={s}
                className={"rt-checkout__step" + (step === i+1 ? " is-active" : step > i+1 ? " is-done" : "")}
                onClick={() => setStep(i+1)}
              >
                <span className="rt-checkout__step-num">{step > i+1 ? <RTIcon.check /> : (i+1)}</span>
                <span>{s}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="rt-section" style={{paddingTop:32}}>
        <div className="rt-shell rt-checkout__grid">
          <form className="rt-checkout__form" onSubmit={placeOrder}>
            {/* Step 1: Company */}
            <div className={"rt-checkout__panel" + (step === 1 ? " is-active" : "")}>
              <h3>1 · Company &amp; contact</h3>
              <div className="rt-form__row">
                <label><span>Company *</span>
                  <input required value={form.company} onChange={update("company")} placeholder="Acme Ready Meals Ltd." /></label>
                <label><span>VAT number *</span>
                  <input required value={form.vat} onChange={update("vat")} placeholder="ATU12345678" /></label>
              </div>
              <div className="rt-form__row">
                <label><span>Contact name *</span>
                  <input required value={form.name} onChange={update("name")} placeholder="Jane Doe" /></label>
                <label><span>Phone *</span>
                  <input required value={form.phone} onChange={update("phone")} placeholder="+43 1 234 5678" /></label>
              </div>
              <div className="rt-form__row">
                <label><span>Email *</span>
                  <input required type="email" value={form.email} onChange={update("email")} placeholder="jane@acmemeals.com" /></label>
                <label><span>PO number (optional)</span>
                  <input value={form.poNumber} onChange={update("poNumber")} placeholder="PO-2026-0042" /></label>
              </div>
              <div className="rt-checkout__panel-actions">
                <button type="button" className="rt-btn rt-btn--accent" onClick={() => setStep(2)}>
                  Continue to shipping <RTIcon.arrow />
                </button>
              </div>
            </div>

            {/* Step 2: Shipping */}
            <div className={"rt-checkout__panel" + (step === 2 ? " is-active" : "")}>
              <h3>2 · Shipping address &amp; method</h3>
              <div className="rt-form__row">
                <label><span>Address line 1 *</span>
                  <input required value={form.address1} onChange={update("address1")} placeholder="Industriestraße 12" /></label>
                <label><span>Address line 2</span>
                  <input value={form.address2} onChange={update("address2")} placeholder="Hall 3, ramp B" /></label>
              </div>
              <div className="rt-form__row">
                <label><span>City *</span>
                  <input required value={form.city} onChange={update("city")} placeholder="Wien" /></label>
                <label><span>Postal code *</span>
                  <input required value={form.postal} onChange={update("postal")} placeholder="1100" /></label>
              </div>
              <div className="rt-form__row">
                <label><span>Country *</span>
                  <select required value={form.country} onChange={update("country")}>
                    {["Hungary","Austria","Romania","Slovakia","Germany","Italy","Czech Republic","Poland","Other (EU)"].map(c => <option key={c}>{c}</option>)}
                  </select></label>
                <label><span>Requested delivery week</span>
                  <input type="week" /></label>
              </div>

              <div className="rt-checkout__shipping">
                <div className="rt-checkout__shipping-label">Delivery method</div>
                {[
                  { id: "ownfleet", title: "Rubo-Trade truck", body: "Hungarian-plated fleet. Primary HU / AT / RO. 5–7 working days from ready-for-dispatch.", price: 120000 },
                  { id: "thirdparty", title: "Third-party freight", body: "DHL Freight or DACHSER. Best for outside Central Europe. 7–10 working days.", price: 280000 },
                  { id: "pickup", title: "Ex-works pickup", body: "Collect at plant gate, Vajag külterület 020/45. GPS 47.2110 N · 18.1342 E.", price: 0 },
                ].map(opt => (
                  <label key={opt.id} className={"rt-checkout__radio" + (shipping === opt.id ? " is-active" : "")}>
                    <input type="radio" name="shipping" checked={shipping === opt.id} onChange={() => setShipping(opt.id)} />
                    <div className="rt-checkout__radio-marker"><span /></div>
                    <div className="rt-checkout__radio-body">
                      <div className="rt-checkout__radio-title">{opt.title}</div>
                      <div className="rt-checkout__radio-sub">{opt.body}</div>
                    </div>
                    <div className="rt-checkout__radio-price">
                      {opt.price === 0 ? "Free" : opt.price.toLocaleString("en-US") + " HUF"}
                    </div>
                  </label>
                ))}
              </div>

              <div className="rt-checkout__panel-actions">
                <button type="button" className="rt-btn rt-btn--ghost" onClick={() => setStep(1)}>← Back</button>
                <button type="button" className="rt-btn rt-btn--accent" onClick={() => setStep(3)}>
                  Continue to payment <RTIcon.arrow />
                </button>
              </div>
            </div>

            {/* Step 3: Payment */}
            <div className={"rt-checkout__panel" + (step === 3 ? " is-active" : "")}>
              <h3>3 · Payment &amp; review</h3>
              <div className="rt-checkout__payment">
                {[
                  { id: "transfer", icon: <RTIcon.bank />, title: "Wire transfer (proforma)", body: "We issue a proforma invoice. 50% on PO confirmation, 50% before dispatch. Recommended for B2B." },
                  { id: "card", icon: <RTIcon.card />, title: "Card / Stripe", body: "Pay the full amount now by card. Settled in HUF, EUR or USD. 1.4% surcharge applied." },
                  { id: "net30", icon: <RTIcon.lock />, title: "Net 30 invoice", body: "Available to verified B2B accounts after credit check. Pay 30 days net.", disabled: !user },
                ].map(opt => (
                  <label key={opt.id} className={"rt-checkout__pay" + (payment === opt.id ? " is-active" : "") + (opt.disabled ? " is-disabled" : "")}>
                    <input type="radio" name="payment" disabled={opt.disabled} checked={payment === opt.id} onChange={() => setPayment(opt.id)} />
                    <div className="rt-checkout__pay-icon">{opt.icon}</div>
                    <div className="rt-checkout__pay-body">
                      <div className="rt-checkout__pay-title">
                        {opt.title}
                        {opt.disabled && <span className="rt-checkout__pay-tag">Account required</span>}
                      </div>
                      <div className="rt-checkout__pay-sub">{opt.body}</div>
                    </div>
                    <div className="rt-checkout__pay-marker"><span /></div>
                  </label>
                ))}
              </div>

              <label className="rt-checkout__notes">
                <span>Order notes (optional)</span>
                <textarea rows="3" value={form.notes} onChange={update("notes")} placeholder="Pallet stretch-wrap colour, ramp arrival window, customs documents…" />
              </label>

              <label className="rt-checkout__terms">
                <input type="checkbox" required checked={form.acceptTerms} onChange={update("acceptTerms")} />
                <span>I confirm this is a B2B order, accept the General Terms of Sale, and agree to processing of order data for fulfilment.</span>
              </label>

              <div className="rt-checkout__panel-actions">
                <button type="button" className="rt-btn rt-btn--ghost" onClick={() => setStep(2)}>← Back</button>
                <button type="submit" className="rt-btn rt-btn--accent rt-btn--lg">
                  <RTIcon.lock /> Place order — {Math.round(total).toLocaleString("en-US")} HUF
                </button>
              </div>
            </div>
          </form>

          <aside className="rt-checkout__summary">
            <h3>Order summary</h3>
            <div className="rt-checkout__summary-lines">
              {lines.map((l, idx) => (
                <div key={idx} className="rt-checkout__sumline">
                  <div className="rt-checkout__sumline-thumb">
                    <img src={l.product.image} alt="" />
                    <span className="rt-checkout__sumline-qty">{l.qty.toLocaleString("en-US")}</span>
                  </div>
                  <div className="rt-checkout__sumline-body">
                    <div className="rt-checkout__sumline-code">{l.product.code}</div>
                    <div className="rt-checkout__sumline-name">{l.product.name}</div>
                    <div className="rt-checkout__sumline-meta">{l.finish || l.product.finishes[0]}</div>
                  </div>
                  <div className="rt-checkout__sumline-total">{l.total.toLocaleString("en-US")}</div>
                </div>
              ))}
            </div>
            <div className="rt-checkout__summary-totals">
              <div className="rt-checkout__sumrow"><span>Subtotal</span><span>{subtotal.toLocaleString("en-US")} HUF</span></div>
              <div className="rt-checkout__sumrow"><span>VAT (27%)</span><span>{Math.round(vat).toLocaleString("en-US")} HUF</span></div>
              <div className="rt-checkout__sumrow"><span>Shipping</span><span>{shippingCost === 0 ? "Free" : shippingCost.toLocaleString("en-US") + " HUF"}</span></div>
              <div className="rt-checkout__sumrow rt-checkout__sumrow--big"><span>Total</span><span>{Math.round(total).toLocaleString("en-US")} HUF</span></div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ORDER SUCCESS

function RTOrderSuccess({ orderId, lastOrder, navigate }) {
  return (
    <main className="rt-page rt-success" data-screen-label="Order success">
      <section className="rt-success__hero">
        <div className="rt-shell rt-success__inner">
          <div className="rt-success__check">
            <RTIcon.check />
          </div>
          <div className="rt-success__eyebrow">Order placed</div>
          <h1>Thank you. We've received your order.</h1>
          <p>Order <strong>{orderId}</strong> is now with our sales engineering team. You'll receive an order confirmation and proforma invoice (if applicable) within one working day.</p>
          {lastOrder && (
            <div className="rt-success__summary">
              <div className="rt-success__sumcol">
                <div className="rt-success__sumlabel">Order total</div>
                <div className="rt-success__sumvalue">{Math.round(lastOrder.total).toLocaleString("en-US")} HUF</div>
              </div>
              <div className="rt-success__sumcol">
                <div className="rt-success__sumlabel">Pieces</div>
                <div className="rt-success__sumvalue">{lastOrder.totalPcs.toLocaleString("en-US")}</div>
              </div>
              <div className="rt-success__sumcol">
                <div className="rt-success__sumlabel">Estimated dispatch</div>
                <div className="rt-success__sumvalue">{new Date(Date.now() + 1000*60*60*24*28).toLocaleDateString("en-GB")}</div>
              </div>
            </div>
          )}
          <div className="rt-success__actions">
            <button className="rt-btn rt-btn--accent rt-btn--lg" onClick={() => navigate("account", { tab: "orders" })}>
              View my orders <RTIcon.arrow />
            </button>
            <button className="rt-btn rt-btn--outline rt-btn--lg" onClick={() => navigate("home")}>
              Back to home
            </button>
          </div>
        </div>
      </section>
      <section className="rt-section">
        <div className="rt-shell">
          <div className="rt-success__next">
            <h3>What happens next</h3>
            <ol>
              <li><strong>Order confirmation</strong> — by email, within 1 working day.</li>
              <li><strong>Proforma invoice</strong> — issued for wire-transfer orders.</li>
              <li><strong>Production</strong> — starts on payment receipt. Lead time per SKU.</li>
              <li><strong>Dispatch</strong> — your assigned account manager confirms truck date.</li>
            </ol>
          </div>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// SIGN IN

function RTSignIn({ navigate, onSignIn }) {
  const [email, setEmail] = rtC("buyer@acmemeals.com");
  const [password, setPassword] = rtC("••••••••");
  return (
    <main className="rt-page rt-auth" data-screen-label="Sign in">
      <section className="rt-auth__wrap">
        <div className="rt-auth__card">
          <div className="rt-auth__brand">
            <img src="assets/logo.jpg" alt="Rubo-Trade Kft." />
          </div>
          <h1>Sign in to your B2B account</h1>
          <p className="rt-auth__sub">Welcome back. Sign in to track orders, save addresses and re-order in one click.</p>
          <form onSubmit={(e) => { e.preventDefault(); onSignIn({ name: "Jane Doe", email, company: "Acme Ready Meals Ltd." }); navigate("account"); }}>
            <label><span>Business email</span>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} /></label>
            <label><span>Password</span>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} /></label>
            <div className="rt-auth__row">
              <label className="rt-auth__remember">
                <input type="checkbox" defaultChecked />
                <span>Keep me signed in</span>
              </label>
              <button type="button" className="rt-auth__forgot">Forgot password?</button>
            </div>
            <button type="submit" className="rt-btn rt-btn--accent rt-btn--lg rt-auth__submit">
              <RTIcon.lock /> Sign in
            </button>
          </form>
          <div className="rt-auth__divider"><span>or</span></div>
          <button className="rt-btn rt-btn--outline rt-btn--lg rt-auth__alt" onClick={() => navigate("register")}>
            Create a B2B account
          </button>
        </div>
        <aside className="rt-auth__side">
          <h3>Why an account?</h3>
          <ul>
            <li><RTIcon.box /> <span>Track every order and shipment</span></li>
            <li><RTIcon.truck /> <span>Saved delivery addresses</span></li>
            <li><RTIcon.bank /> <span>Net-30 payment for verified accounts</span></li>
            <li><RTIcon.doc /> <span>Reorder from past invoices in one click</span></li>
          </ul>
          <div className="rt-auth__cta">
            <div className="rt-auth__cta-eyebrow">New here?</div>
            <div className="rt-auth__cta-title">Open a B2B account in under 5 minutes.</div>
            <button className="rt-btn rt-btn--outline-light" onClick={() => navigate("register")}>
              Get started <RTIcon.arrow />
            </button>
          </div>
        </aside>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// REGISTER

function RTRegister({ navigate, onSignIn }) {
  const [form, setForm] = rtC({
    company: "", vat: "", country: "Austria",
    name: "", email: "", phone: "", password: "",
  });
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <main className="rt-page rt-auth" data-screen-label="Register">
      <section className="rt-auth__wrap">
        <div className="rt-auth__card rt-auth__card--wide">
          <div className="rt-auth__brand">
            <img src="assets/logo.jpg" alt="Rubo-Trade Kft." />
          </div>
          <h1>Open a B2B account</h1>
          <p className="rt-auth__sub">Trade accounts unlock order history, saved addresses, and Net-30 payment after verification.</p>
          <form onSubmit={(e) => {
            e.preventDefault();
            onSignIn({ name: form.name, email: form.email, company: form.company });
            navigate("account");
          }}>
            <fieldset>
              <legend>Company</legend>
              <div className="rt-form__row">
                <label><span>Company name *</span>
                  <input required value={form.company} onChange={update("company")} /></label>
                <label><span>VAT number *</span>
                  <input required value={form.vat} onChange={update("vat")} placeholder="ATU12345678" /></label>
              </div>
              <label><span>Country</span>
                <select value={form.country} onChange={update("country")}>
                  {["Hungary","Austria","Romania","Slovakia","Germany","Italy","Czech Republic","Poland","Other (EU)"].map(c => <option key={c}>{c}</option>)}
                </select></label>
            </fieldset>
            <fieldset>
              <legend>Primary contact</legend>
              <div className="rt-form__row">
                <label><span>Name *</span>
                  <input required value={form.name} onChange={update("name")} /></label>
                <label><span>Phone *</span>
                  <input required value={form.phone} onChange={update("phone")} placeholder="+43 1 234 5678" /></label>
              </div>
              <div className="rt-form__row">
                <label><span>Business email *</span>
                  <input required type="email" value={form.email} onChange={update("email")} /></label>
                <label><span>Choose password *</span>
                  <input required type="password" minLength={8} value={form.password} onChange={update("password")} /></label>
              </div>
            </fieldset>
            <label className="rt-checkout__terms">
              <input type="checkbox" required />
              <span>I confirm this is a B2B / trade enquiry and accept the Privacy Policy and General Terms of Sale.</span>
            </label>
            <button type="submit" className="rt-btn rt-btn--accent rt-btn--lg rt-auth__submit">
              Create account <RTIcon.arrow />
            </button>
          </form>
          <p className="rt-auth__legal">
            Already a customer? <button className="rt-auth__inline" onClick={() => navigate("signin")}>Sign in</button>.
          </p>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ACCOUNT DASHBOARD

function RTAccount({ navigate, user, orders, params }) {
  const [tab, setTab] = rtC(params.tab || "overview");
  rtD(() => { if (params.tab) setTab(params.tab); }, [params.tab]);

  if (!user) {
    return (
      <main className="rt-page" data-screen-label="Account (signed out)">
        <section className="rt-pagehead">
          <div className="rt-shell">
            <h1 className="rt-pagehead__title">Sign in to your account</h1>
            <p className="rt-pagehead__sub">Track orders, save addresses, and access Net-30 terms after verification.</p>
            <div style={{display:"flex", gap:12, marginTop:24}}>
              <button className="rt-btn rt-btn--accent rt-btn--lg" onClick={() => navigate("signin")}>Sign in</button>
              <button className="rt-btn rt-btn--outline rt-btn--lg" onClick={() => navigate("register")}>Open account</button>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="rt-page rt-account" data-screen-label="Account">
      <section className="rt-pagehead">
        <div className="rt-shell">
          <nav className="rt-crumbs"><button onClick={() => navigate("home")}>Home</button> / <span>My account</span></nav>
          <div className="rt-account__head">
            <div className="rt-account__avatar">{user.name[0]}</div>
            <div>
              <h1 style={{fontSize:36, marginBottom:4}}>Welcome back, {user.name.split(" ")[0]}.</h1>
              <p style={{color:"var(--rt-steel-600)", fontSize:15}}>{user.company} · {user.email}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="rt-section" style={{paddingTop:32}}>
        <div className="rt-shell rt-account__grid">
          <aside className="rt-account__nav">
            {[
              ["overview", "Overview"],
              ["orders", "Orders"],
              ["addresses", "Addresses"],
              ["company", "Company"],
            ].map(([k, l]) => (
              <button key={k} className={"rt-account__nav-btn" + (tab === k ? " is-active" : "")} onClick={() => setTab(k)}>
                {l}
              </button>
            ))}
          </aside>

          <div className="rt-account__body">
            {tab === "overview" && (
              <>
                <div className="rt-account__stats">
                  <div className="rt-account__stat">
                    <div className="rt-account__stat-value">{orders.length}</div>
                    <div className="rt-account__stat-label">Orders placed</div>
                  </div>
                  <div className="rt-account__stat">
                    <div className="rt-account__stat-value">
                      {orders.reduce((s, o) => s + o.totalPcs, 0).toLocaleString("en-US")}
                    </div>
                    <div className="rt-account__stat-label">Pieces ordered</div>
                  </div>
                  <div className="rt-account__stat">
                    <div className="rt-account__stat-value rt-account__stat-value--success">Verified</div>
                    <div className="rt-account__stat-label">Net-30 eligible</div>
                  </div>
                </div>
                <h3>Recent orders</h3>
                <RTOrdersTable orders={orders.slice(0, 5)} navigate={navigate} />
              </>
            )}
            {tab === "orders" && (
              <>
                <h3>All orders</h3>
                <RTOrdersTable orders={orders} navigate={navigate} />
              </>
            )}
            {tab === "addresses" && (
              <>
                <h3>Saved addresses</h3>
                <div className="rt-account__addresses">
                  <div className="rt-account__address">
                    <div className="rt-account__address-tag">Primary delivery</div>
                    <div className="rt-account__address-body">
                      <strong>{user.company}</strong>
                      <span>Industriestraße 12, Hall 3, ramp B</span>
                      <span>1100 Wien, Austria</span>
                    </div>
                    <button>Edit</button>
                  </div>
                  <button className="rt-account__address-add">
                    <RTIcon.plus /> Add another address
                  </button>
                </div>
              </>
            )}
            {tab === "company" && (
              <>
                <h3>Company information</h3>
                <div className="rt-account__company">
                  <div><span>Company</span><strong>{user.company}</strong></div>
                  <div><span>VAT number</span><strong>ATU12345678</strong></div>
                  <div><span>Country</span><strong>Austria</strong></div>
                  <div><span>Primary contact</span><strong>{user.name}</strong></div>
                  <div><span>Email</span><strong>{user.email}</strong></div>
                  <div><span>Credit terms</span><strong>Net 30 · approved</strong></div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

function RTOrdersTable({ orders, navigate }) {
  if (orders.length === 0) {
    return (
      <div className="rt-account__empty">
        <p>No orders yet.</p>
        <button className="rt-btn rt-btn--accent" onClick={() => navigate("products")}>
          Browse products <RTIcon.arrow />
        </button>
      </div>
    );
  }
  return (
    <div className="rt-account__orders">
      <div className="rt-account__orders-head">
        <span>Order</span><span>Placed</span><span>Pieces</span><span>Total</span><span>Status</span><span></span>
      </div>
      {orders.map(o => (
        <div key={o.id} className="rt-account__orders-row">
          <span className="rt-account__order-id">{o.id}</span>
          <span>{new Date(o.placed).toLocaleDateString("en-GB")}</span>
          <span>{o.totalPcs.toLocaleString("en-US")}</span>
          <span>{Math.round(o.total).toLocaleString("en-US")} HUF</span>
          <span><span className="rt-account__order-status">In production</span></span>
          <span><button className="rt-account__order-view">View</button></span>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, {
  RTMiniCart,
  RTCartPage,
  RTCheckout,
  RTOrderSuccess,
  RTSignIn,
  RTRegister,
  RTAccount,
});
