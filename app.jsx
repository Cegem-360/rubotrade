// Main router + auth state + cart state for Rubo Trade B2B webshop.

const { useState: rtA, useEffect: rtB } = React;

const RT_ACCENTS = {
  "#2E6BD8": { hover: "#1E54B6", ink: "#FFFFFF", name: "Steel blue" },
  "#C2693A": { hover: "#9F5128", ink: "#FFFFFF", name: "Copper" },
  "#1F8A5B": { hover: "#0F6B45", ink: "#FFFFFF", name: "Emerald" },
  "#C8323A": { hover: "#A2222A", ink: "#FFFFFF", name: "Crimson" },
};

// Seed orders for the demo account so the dashboard isn't empty.
const RT_SEED_ORDERS = [
  {
    id: "RT-70014823",
    placed: "2026-04-12T10:30:00Z",
    totalPcs: 800000,
    total: 39624000,
    subtotal: 31200000,
    vat: 8424000,
    shippingCost: 0,
    payment: "transfer",
    shipping: "ownfleet",
    lines: [],
  },
  {
    id: "RT-70012108",
    placed: "2026-02-28T08:15:00Z",
    totalPcs: 500000,
    total: 27940000,
    subtotal: 22000000,
    vat: 5940000,
    shippingCost: 0,
    payment: "net30",
    shipping: "ownfleet",
    lines: [],
  },
];

function RTApp() {
  const [route, setRoute] = rtA({ name: "home", params: {} });
  const navigate = (name, params = {}) => {
    setRoute({ name, params });
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  // Cart
  const [items, setItems] = rtA([]);
  const [drawerOpen, setDrawerOpen] = rtA(false);

  const addCart = (code, opts = {}) => {
    const p = RT_PRODUCTS.find((x) => x.code === code);
    if (!p) return;
    const qty = opts.qty || p.moq;
    setItems((prev) => {
      const existing = prev.findIndex((x) => x.code === code);
      if (existing >= 0) {
        const next = [...prev];
        next[existing] = { ...next[existing], qty: next[existing].qty + qty };
        return next;
      }
      return [...prev, {
        code, qty,
        finish: opts.finish || p.finishes[0],
        lidding: opts.lidding || "None"
      }];
    });
    setDrawerOpen(true);
  };
  rtB(() => { window.__rtAddCart = addCart; });

  // Auth
  const [user, setUser] = rtA(null);
  const [orders, setOrders] = rtA([]);
  const signIn = (u) => {
    setUser(u);
    setOrders(RT_SEED_ORDERS);
  };
  const signOut = () => { setUser(null); setOrders([]); navigate("home"); };
  const placeOrder = (order) => {
    setOrders((prev) => [order, ...prev]);
    setItems([]);
  };

  // Tweaks
  const TWEAKS_DEFAULT = /*EDITMODE-BEGIN*/{
    "accent": "#2E6BD8",
    "compact": false,
    "showPricing": true
  }/*EDITMODE-END*/;
  const [tweaks, setTweak] = useTweaks(TWEAKS_DEFAULT);

  rtB(() => {
    const root = document.documentElement;
    const a = RT_ACCENTS[tweaks.accent] || RT_ACCENTS["#2E6BD8"];
    root.style.setProperty("--rt-accent", tweaks.accent);
    root.style.setProperty("--rt-accent-hover", a.hover);
    root.style.setProperty("--rt-accent-ink", a.ink);
  }, [tweaks.accent]);

  rtB(() => {
    document.documentElement.classList.toggle("rt-compact", !!tweaks.compact);
  }, [tweaks.compact]);

  rtB(() => {
    try { window.parent.postMessage({ slideIndexChanged: 0 }, "*"); } catch (e) {}
  }, [route.name]);

  const screen = (() => {
    switch (route.name) {
      case "home":           return <RTHome navigate={navigate} />;
      case "products":       return <RTProducts navigate={navigate} />;
      case "product":        return <RTProductDetail slug={route.params.slug} navigate={navigate} />;
      case "capabilities":   return <RTCapabilities navigate={navigate} />;
      case "certifications": return <RTCertifications navigate={navigate} />;
      case "about":          return <RTAbout navigate={navigate} />;
      case "contact":        return <RTContact navigate={navigate} />;
      case "cart":           return <RTCartPage items={items} setItems={setItems} navigate={navigate} />;
      case "checkout":       return <RTCheckout items={items} navigate={navigate} user={user} onPlaceOrder={placeOrder} />;
      case "order-success":  return <RTOrderSuccess orderId={route.params.id} lastOrder={orders[0]} navigate={navigate} />;
      case "signin":         return <RTSignIn navigate={navigate} onSignIn={signIn} />;
      case "register":       return <RTRegister navigate={navigate} onSignIn={signIn} />;
      case "account":        return <RTAccount navigate={navigate} user={user} orders={orders} params={route.params} />;
      default:               return <RTHome navigate={navigate} />;
    }
  })();

  return (
    <div className="rt-root" data-screen-label={route.name}>
      <RTHeader
        route={route}
        navigate={navigate}
        cartCount={items.length}
        openCart={() => setDrawerOpen(true)}
        user={user}
        signOut={signOut}
      />
      {screen}
      <RTFooter navigate={navigate} />
      <RTMiniCart
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={items}
        setItems={setItems}
        navigate={navigate}
      />

      <TweaksPanel title="Tweaks">
        <TweakSection title="Brand accent">
          <TweakColor
            label="Accent colour"
            value={tweaks.accent}
            options={Object.keys(RT_ACCENTS)}
            onChange={(v) => setTweak("accent", v)}
          />
        </TweakSection>
        <TweakSection title="Layout">
          <TweakToggle
            label="Compact density"
            value={tweaks.compact}
            onChange={(v) => setTweak("compact", v)}
          />
          <TweakToggle
            label="Show piece pricing"
            value={tweaks.showPricing}
            onChange={(v) => setTweak("showPricing", v)}
          />
        </TweakSection>
      </TweaksPanel>

      {!tweaks.showPricing && (
        <style>{`.rt-pcard__price-row .rt-pcard__price{display:none}`}</style>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("rt-app")).render(<RTApp />);
