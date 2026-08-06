import { useState, useEffect, useRef } from "react";

const COLORS = {
  primary: "#0F172A",
  accent: "#F59E0B",
  accentDark: "#D97706",
  bg: "#FAFAF8",
  surface: "#FFFFFF",
  muted: "#64748B",
  border: "#E2E8F0",
  danger: "#EF4444",
  success: "#10B981",
  info: "#3B82F6",
};

const mockProducts = [
  { id: 1, name: "Lumina Silk Blazer", price: 289, oldPrice: 389, category: "Women", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&q=80", rating: 4.8, reviews: 124, stock: 15, featured: true, tags: ["blazer", "silk", "formal"] },
  { id: 2, name: "Obsidian Leather Watch", price: 549, oldPrice: 699, category: "Accessories", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80", rating: 4.9, reviews: 89, stock: 8, featured: true, tags: ["watch", "leather", "luxury"] },
  { id: 3, name: "Merino Wool Crewneck", price: 145, category: "Men", image: "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=400&q=80", rating: 4.7, reviews: 203, stock: 30, featured: false, tags: ["sweater", "merino", "casual"] },
  { id: 4, name: "Vintage Canvas Tote", price: 89, category: "Bags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=80", rating: 4.6, reviews: 156, stock: 45, featured: true, tags: ["tote", "canvas", "everyday"] },
  { id: 5, name: "Cashmere Wrap Coat", price: 425, oldPrice: 520, category: "Women", image: "https://images.unsplash.com/photo-1548624313-0396c75e4b1a?w=400&q=80", rating: 4.9, reviews: 67, stock: 5, featured: false, tags: ["coat", "cashmere", "winter"] },
  { id: 6, name: "Oxford Derby Shoes", price: 235, category: "Footwear", image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400&q=80", rating: 4.7, reviews: 91, stock: 18, featured: true, tags: ["shoes", "oxford", "formal"] },
  { id: 7, name: "Linen Shirt Dress", price: 175, oldPrice: 220, category: "Women", image: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=400&q=80", rating: 4.5, reviews: 178, stock: 22, featured: false, tags: ["dress", "linen", "summer"] },
  { id: 8, name: "Structured Tote Bag", price: 315, category: "Bags", image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400&q=80", rating: 4.8, reviews: 44, stock: 10, featured: false, tags: ["tote", "structured", "office"] },
];

const mockOrders = [
  { id: "ORD-2024-001", user: "Priya Sharma", email: "priya@email.com", total: 534, status: "delivered", date: "2024-11-15", items: 3, payment: "razorpay" },
  { id: "ORD-2024-002", user: "Rohan Mehta", email: "rohan@email.com", total: 289, status: "shipped", date: "2024-11-18", items: 1, payment: "cod" },
  { id: "ORD-2024-003", user: "Ananya Patel", email: "ananya@email.com", total: 780, status: "processing", date: "2024-11-20", items: 2, payment: "stripe" },
  { id: "ORD-2024-004", user: "Vikram Singh", email: "vikram@email.com", total: 145, status: "pending", date: "2024-11-21", items: 1, payment: "cod" },
  { id: "ORD-2024-005", user: "Neha Gupta", email: "neha@email.com", total: 960, status: "delivered", date: "2024-11-10", items: 4, payment: "razorpay" },
];

const mockBlogs = [
  { id: 1, title: "The Art of Slow Fashion: Why Quality Wins", category: "Style", date: "Nov 20, 2024", reads: 2840, image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80", excerpt: "In a world of fast fashion, investing in quality pieces is the ultimate luxury statement." },
  { id: 2, title: "How to Build a Capsule Wardrobe in 2024", category: "Guide", date: "Nov 15, 2024", reads: 4210, image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=400&q=80", excerpt: "A capsule wardrobe is about curating timeless pieces that work effortlessly together." },
  { id: 3, title: "Caring for Your Luxury Fabrics", category: "Care", date: "Nov 8, 2024", reads: 1560, image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=400&q=80", excerpt: "Proper care ensures your investment pieces last for decades, not seasons." },
];

const mockFAQs = [
  { q: "What is your return policy?", a: "We offer a 30-day hassle-free return policy. Items must be unworn and in original packaging." },
  { q: "How long does shipping take?", a: "Standard delivery takes 5-7 business days. Express shipping available in 2-3 days." },
  { q: "Do you ship internationally?", a: "Yes, we ship to 50+ countries. International orders typically take 10-15 business days." },
  { q: "How do I track my order?", a: "Once shipped, you'll receive a tracking link via email. You can also track in your account dashboard." },
  { q: "Are your products ethically made?", a: "Absolutely. All our products are crafted in certified ethical factories with fair wages." },
];

const mockTestimonials = [
  { name: "Kavya Nair", role: "Fashion Blogger", rating: 5, text: "The quality of their blazers is unmatched. I've received countless compliments at events!", avatar: "KN" },
  { name: "Arjun Kapoor", role: "Business Executive", rating: 5, text: "The Oxford shoes are worth every rupee. Premium craftsmanship that speaks for itself.", avatar: "AK" },
  { name: "Deepika Menon", role: "Interior Designer", rating: 5, text: "Finally a brand that understands timeless elegance. My wardrobe has been transformed.", avatar: "DM" },
];

const StatusBadge = ({ status }) => {
  const colors = { delivered: "#10B981", shipped: "#3B82F6", processing: "#F59E0B", pending: "#94A3B8" };
  return (
    <span style={{ background: colors[status] + "20", color: colors[status], padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, textTransform: "capitalize" }}>
      {status}
    </span>
  );
};

const StarRating = ({ rating }) => (
  <span style={{ color: "#F59E0B", fontSize: 13 }}>
    {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    <span style={{ color: COLORS.muted, marginLeft: 4, fontSize: 12 }}>{rating}</span>
  </span>
);

function AdminPanel({ onLogout }) {
  const [section, setSection] = useState("dashboard");
  const [products, setProducts] = useState(mockProducts);
  const [orders, setOrders] = useState(mockOrders);
  const [blogs, setBlogs] = useState(mockBlogs);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({ name: "", price: "", category: "Women", stock: "", featured: false });
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [cmsContent, setCmsContent] = useState({
    heroTitle: "Dress to Impress, Always.",
    heroSubtitle: "Premium fashion curated for the discerning individual.",
    aboutText: "We are a premium fashion house dedicated to timeless elegance and sustainable luxury.",
    contactEmail: "hello@luxora.com",
    contactPhone: "+91 98765 43210",
    footerText: "© 2024 Luxora. All rights reserved.",
  });

  const navItems = [
    { id: "dashboard", icon: "📊", label: "Dashboard" },
    { id: "products", icon: "🛍️", label: "Products" },
    { id: "orders", icon: "📦", label: "Orders" },
    { id: "users", icon: "👥", label: "Users" },
    { id: "blogs", icon: "✍️", label: "Blogs" },
    { id: "cms", icon: "🎨", label: "CMS" },
    { id: "media", icon: "🖼️", label: "Media" },
    { id: "settings", icon: "⚙️", label: "Settings" },
  ];

  const stats = [
    { label: "Total Revenue", value: "₹4,82,340", change: "+18.4%", up: true },
    { label: "Total Orders", value: "1,284", change: "+12.1%", up: true },
    { label: "Total Users", value: "8,459", change: "+24.7%", up: true },
    { label: "Total Products", value: products.length, change: "+2", up: true },
  ];

  const mockUsers = [
    { name: "Priya Sharma", email: "priya@email.com", orders: 7, spent: "₹12,450", status: "active", joined: "Jan 2024" },
    { name: "Rohan Mehta", email: "rohan@email.com", orders: 3, spent: "₹4,290", status: "active", joined: "Mar 2024" },
    { name: "Ananya Patel", email: "ananya@email.com", orders: 12, spent: "₹28,760", status: "active", joined: "Oct 2023" },
    { name: "Vikram Singh", email: "vikram@email.com", orders: 1, spent: "₹1,450", status: "blocked", joined: "Nov 2024" },
    { name: "Neha Gupta", email: "neha@email.com", orders: 9, spent: "₹18,930", status: "active", joined: "Feb 2024" },
  ];

  const handleSaveProduct = () => {
    if (editProduct) {
      setProducts(p => p.map(x => x.id === editProduct.id ? { ...x, ...newProduct } : x));
    } else {
      setProducts(p => [...p, { ...newProduct, id: Date.now(), price: +newProduct.price, stock: +newProduct.stock, rating: 4.5, reviews: 0, image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", tags: [] }]);
    }
    setShowProductForm(false);
    setEditProduct(null);
    setNewProduct({ name: "", price: "", category: "Women", stock: "", featured: false });
  };

  const sidebarW = sidebarOpen ? 220 : 64;

  return (
    <div style={{ display: "flex", height: "100vh", background: "#F1F5F9", fontFamily: "'DM Sans', sans-serif", overflow: "hidden" }}>
      {/* Sidebar */}
      <div style={{ width: sidebarW, background: COLORS.primary, transition: "width 0.3s", flexShrink: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 16px", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => setSidebarOpen(!sidebarOpen)}>
          <span style={{ fontSize: 22, color: COLORS.accent }}>⬡</span>
          {sidebarOpen && <span style={{ color: "#fff", fontWeight: 700, fontSize: 18, letterSpacing: "-0.5px" }}>Luxora</span>}
        </div>
        <div style={{ flex: 1, padding: "12px 8px", overflowY: "auto" }}>
          {navItems.map(item => (
            <div key={item.id} onClick={() => setSection(item.id)}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 10, cursor: "pointer", marginBottom: 4, background: section === item.id ? "rgba(245,158,11,0.15)" : "transparent", color: section === item.id ? COLORS.accent : "rgba(255,255,255,0.65)", transition: "all 0.2s" }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>{item.icon}</span>
              {sidebarOpen && <span style={{ fontSize: 14, fontWeight: 500, whiteSpace: "nowrap" }}>{item.label}</span>}
            </div>
          ))}
        </div>
        <div style={{ padding: "16px 8px", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <div onClick={onLogout} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 10, cursor: "pointer", color: "rgba(255,255,255,0.5)" }}>
            <span>🚪</span>
            {sidebarOpen && <span style={{ fontSize: 14 }}>Logout</span>}
          </div>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Topbar */}
        <div style={{ background: "#fff", padding: "14px 24px", borderBottom: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <span style={{ fontSize: 20, fontWeight: 700, color: COLORS.primary }}>{navItems.find(n => n.id === section)?.label}</span>
            <span style={{ fontSize: 13, color: COLORS.muted, marginLeft: 10 }}>Admin Panel</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <input placeholder="Search..." style={{ padding: "8px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 13, outline: "none", width: 180 }} />
            <div style={{ width: 36, height: 36, borderRadius: "50%", background: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14 }}>A</div>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: 24 }}>
          {/* DASHBOARD */}
          {section === "dashboard" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
                {stats.map((s, i) => (
                  <div key={i} style={{ background: "#fff", borderRadius: 14, padding: 20, border: `1px solid ${COLORS.border}` }}>
                    <p style={{ color: COLORS.muted, fontSize: 13, margin: 0 }}>{s.label}</p>
                    <p style={{ fontSize: 28, fontWeight: 700, color: COLORS.primary, margin: "6px 0 4px" }}>{s.value}</p>
                    <span style={{ fontSize: 12, color: s.up ? COLORS.success : COLORS.danger, background: s.up ? "#10B98115" : "#EF444415", padding: "2px 8px", borderRadius: 20 }}>{s.change} this month</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 16, marginBottom: 20 }}>
                <div style={{ background: "#fff", borderRadius: 14, padding: 20, border: `1px solid ${COLORS.border}` }}>
                  <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600 }}>Recent Orders</h3>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                    <thead><tr style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                      {["Order ID", "Customer", "Total", "Status"].map(h => <th key={h} style={{ textAlign: "left", padding: "6px 8px", color: COLORS.muted, fontWeight: 500 }}>{h}</th>)}
                    </tr></thead>
                    <tbody>
                      {orders.slice(0, 4).map(o => (
                        <tr key={o.id} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                          <td style={{ padding: "10px 8px", fontWeight: 600, color: COLORS.info }}>{o.id}</td>
                          <td style={{ padding: "10px 8px" }}>{o.user}</td>
                          <td style={{ padding: "10px 8px", fontWeight: 600 }}>₹{o.total}</td>
                          <td style={{ padding: "10px 8px" }}><StatusBadge status={o.status} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div style={{ background: "#fff", borderRadius: 14, padding: 20, border: `1px solid ${COLORS.border}` }}>
                  <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600 }}>Top Products</h3>
                  {products.slice(0, 4).map(p => (
                    <div key={p.id} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                      <img src={p.image} alt={p.name} style={{ width: 44, height: 44, borderRadius: 8, objectFit: "cover" }} />
                      <div style={{ flex: 1 }}>
                        <p style={{ margin: 0, fontSize: 13, fontWeight: 600 }}>{p.name}</p>
                        <p style={{ margin: 0, fontSize: 12, color: COLORS.muted }}>₹{p.price}</p>
                      </div>
                      <span style={{ fontSize: 12, color: COLORS.muted }}>{p.reviews} sales</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ background: "#fff", borderRadius: 14, padding: 20, border: `1px solid ${COLORS.border}` }}>
                <h3 style={{ margin: "0 0 16px", fontSize: 16, fontWeight: 600 }}>Revenue Overview</h3>
                <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 120 }}>
                  {[42, 68, 55, 80, 65, 90, 78, 95, 72, 88, 100, 85].map((h, i) => (
                    <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                      <div style={{ width: "100%", height: h * 1.1, background: i === 11 ? COLORS.accent : `${COLORS.accent}40`, borderRadius: "4px 4px 0 0" }} />
                      <span style={{ fontSize: 9, color: COLORS.muted }}>{["J","F","M","A","M","J","J","A","S","O","N","D"][i]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PRODUCTS */}
          {section === "products" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                <input placeholder="Search products..." style={{ padding: "10px 16px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 13, width: 240, outline: "none" }} />
                <button onClick={() => { setShowProductForm(true); setEditProduct(null); }} style={{ background: COLORS.accent, color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>+ Add Product</button>
              </div>
              {showProductForm && (
                <div style={{ background: "#fff", borderRadius: 14, padding: 24, border: `1px solid ${COLORS.border}`, marginBottom: 20 }}>
                  <h3 style={{ margin: "0 0 20px", fontSize: 16 }}>{editProduct ? "Edit Product" : "Add New Product"}</h3>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
                    {[["Product Name", "name", "text"], ["Price (₹)", "price", "number"], ["Stock", "stock", "number"]].map(([label, key, type]) => (
                      <div key={key}>
                        <label style={{ fontSize: 12, color: COLORS.muted, fontWeight: 500 }}>{label}</label>
                        <input type={type} value={newProduct[key]} onChange={e => setNewProduct(p => ({ ...p, [key]: e.target.value }))}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, marginTop: 4, boxSizing: "border-box" }} />
                      </div>
                    ))}
                    <div>
                      <label style={{ fontSize: 12, color: COLORS.muted, fontWeight: 500 }}>Category</label>
                      <select value={newProduct.category} onChange={e => setNewProduct(p => ({ ...p, category: e.target.value }))}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, marginTop: 4 }}>
                        {["Women", "Men", "Accessories", "Bags", "Footwear"].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, paddingTop: 20 }}>
                      <input type="checkbox" checked={newProduct.featured} onChange={e => setNewProduct(p => ({ ...p, featured: e.target.checked }))} />
                      <label style={{ fontSize: 14 }}>Featured Product</label>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                    <button onClick={handleSaveProduct} style={{ background: COLORS.accent, color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 600 }}>Save Product</button>
                    <button onClick={() => setShowProductForm(false)} style={{ background: "#F1F5F9", color: COLORS.primary, border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer" }}>Cancel</button>
                  </div>
                </div>
              )}
              <div style={{ background: "#fff", borderRadius: 14, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead><tr style={{ background: "#F8FAFC", borderBottom: `1px solid ${COLORS.border}` }}>
                    {["Product", "Category", "Price", "Stock", "Rating", "Status", "Actions"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "12px 16px", color: COLORS.muted, fontWeight: 500, fontSize: 12 }}>{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                        <td style={{ padding: "12px 16px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <img src={p.image} alt={p.name} style={{ width: 40, height: 40, borderRadius: 8, objectFit: "cover" }} />
                            <div>
                              <p style={{ margin: 0, fontWeight: 600 }}>{p.name}</p>
                              {p.featured && <span style={{ fontSize: 10, background: "#FEF3C7", color: "#92400E", padding: "1px 6px", borderRadius: 10 }}>Featured</span>}
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: "12px 16px", color: COLORS.muted }}>{p.category}</td>
                        <td style={{ padding: "12px 16px", fontWeight: 600 }}>₹{p.price}</td>
                        <td style={{ padding: "12px 16px" }}>
                          <span style={{ color: p.stock < 10 ? COLORS.danger : COLORS.success, fontWeight: 600 }}>{p.stock}</span>
                        </td>
                        <td style={{ padding: "12px 16px" }}><StarRating rating={p.rating} /></td>
                        <td style={{ padding: "12px 16px" }}>
                          <span style={{ background: "#DCFCE7", color: "#166534", padding: "3px 8px", borderRadius: 10, fontSize: 11 }}>Active</span>
                        </td>
                        <td style={{ padding: "12px 16px" }}>
                          <button onClick={() => { setEditProduct(p); setNewProduct({ name: p.name, price: p.price, category: p.category, stock: p.stock, featured: p.featured }); setShowProductForm(true); }}
                            style={{ background: "#EFF6FF", color: COLORS.info, border: "none", padding: "5px 10px", borderRadius: 6, cursor: "pointer", marginRight: 6, fontSize: 12 }}>Edit</button>
                          <button onClick={() => setProducts(ps => ps.filter(x => x.id !== p.id))}
                            style={{ background: "#FEF2F2", color: COLORS.danger, border: "none", padding: "5px 10px", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>Del</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ORDERS */}
          {section === "orders" && (
            <div>
              <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
                {["All", "Pending", "Processing", "Shipped", "Delivered"].map(s => (
                  <button key={s} style={{ padding: "8px 16px", borderRadius: 8, border: `1px solid ${COLORS.border}`, background: s === "All" ? COLORS.primary : "#fff", color: s === "All" ? "#fff" : COLORS.primary, cursor: "pointer", fontSize: 13, fontWeight: 500 }}>{s}</button>
                ))}
              </div>
              <div style={{ background: "#fff", borderRadius: 14, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                  <thead><tr style={{ background: "#F8FAFC", borderBottom: `1px solid ${COLORS.border}` }}>
                    {["Order ID", "Customer", "Date", "Items", "Total", "Payment", "Status", "Action"].map(h => (
                      <th key={h} style={{ textAlign: "left", padding: "12px 16px", color: COLORS.muted, fontWeight: 500, fontSize: 12 }}>{h}</th>
                    ))}
                  </tr></thead>
                  <tbody>
                    {orders.map(o => (
                      <tr key={o.id} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                        <td style={{ padding: "12px 16px", color: COLORS.info, fontWeight: 600 }}>{o.id}</td>
                        <td style={{ padding: "12px 16px" }}>{o.user}</td>
                        <td style={{ padding: "12px 16px", color: COLORS.muted }}>{o.date}</td>
                        <td style={{ padding: "12px 16px" }}>{o.items} items</td>
                        <td style={{ padding: "12px 16px", fontWeight: 700 }}>₹{o.total}</td>
                        <td style={{ padding: "12px 16px", textTransform: "capitalize", color: COLORS.muted }}>{o.payment}</td>
                        <td style={{ padding: "12px 16px" }}><StatusBadge status={o.status} /></td>
                        <td style={{ padding: "12px 16px" }}>
                          <select defaultValue={o.status} onChange={e => setOrders(prev => prev.map(x => x.id === o.id ? { ...x, status: e.target.value } : x))}
                            style={{ padding: "5px 8px", borderRadius: 6, border: `1px solid ${COLORS.border}`, fontSize: 12 }}>
                            {["pending", "processing", "shipped", "delivered"].map(s => <option key={s}>{s}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* USERS */}
          {section === "users" && (
            <div style={{ background: "#fff", borderRadius: 14, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                <thead><tr style={{ background: "#F8FAFC", borderBottom: `1px solid ${COLORS.border}` }}>
                  {["Customer", "Orders", "Total Spent", "Joined", "Status", "Actions"].map(h => (
                    <th key={h} style={{ textAlign: "left", padding: "12px 16px", color: COLORS.muted, fontWeight: 500, fontSize: 12 }}>{h}</th>
                  ))}
                </tr></thead>
                <tbody>
                  {mockUsers.map((u, i) => (
                    <tr key={i} style={{ borderBottom: `1px solid ${COLORS.border}` }}>
                      <td style={{ padding: "12px 16px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <div style={{ width: 36, height: 36, borderRadius: "50%", background: COLORS.accent + "30", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: COLORS.accentDark }}>
                            {u.name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <div><p style={{ margin: 0, fontWeight: 600 }}>{u.name}</p><p style={{ margin: 0, color: COLORS.muted, fontSize: 12 }}>{u.email}</p></div>
                        </div>
                      </td>
                      <td style={{ padding: "12px 16px", fontWeight: 600 }}>{u.orders}</td>
                      <td style={{ padding: "12px 16px", fontWeight: 600 }}>{u.spent}</td>
                      <td style={{ padding: "12px 16px", color: COLORS.muted }}>{u.joined}</td>
                      <td style={{ padding: "12px 16px" }}>
                        <span style={{ background: u.status === "active" ? "#DCFCE7" : "#FEF2F2", color: u.status === "active" ? "#166534" : COLORS.danger, padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{u.status}</span>
                      </td>
                      <td style={{ padding: "12px 16px" }}>
                        <button style={{ background: "#F1F5F9", border: "none", padding: "5px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12, marginRight: 6 }}>{u.status === "active" ? "Block" : "Unblock"}</button>
                        <button style={{ background: "#EFF6FF", color: COLORS.info, border: "none", padding: "5px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12 }}>View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* BLOGS */}
          {section === "blogs" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                <h3 style={{ margin: 0, fontSize: 16 }}>Blog Posts ({blogs.length})</h3>
                <button style={{ background: COLORS.accent, color: "#fff", border: "none", padding: "10px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>+ New Post</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {blogs.map(b => (
                  <div key={b.id} style={{ background: "#fff", borderRadius: 14, border: `1px solid ${COLORS.border}`, overflow: "hidden" }}>
                    <img src={b.image} alt={b.title} style={{ width: "100%", height: 150, objectFit: "cover" }} />
                    <div style={{ padding: 16 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                        <span style={{ background: "#EFF6FF", color: COLORS.info, fontSize: 11, padding: "2px 8px", borderRadius: 10 }}>{b.category}</span>
                        <span style={{ fontSize: 12, color: COLORS.muted }}>{b.reads} reads</span>
                      </div>
                      <h4 style={{ margin: "0 0 8px", fontSize: 14, fontWeight: 600 }}>{b.title}</h4>
                      <p style={{ margin: "0 0 12px", fontSize: 12, color: COLORS.muted, lineHeight: 1.5 }}>{b.excerpt}</p>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button style={{ flex: 1, background: "#EFF6FF", color: COLORS.info, border: "none", padding: "7px", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>Edit</button>
                        <button style={{ flex: 1, background: "#FEF2F2", color: COLORS.danger, border: "none", padding: "7px", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CMS */}
          {section === "cms" && (
            <div>
              <p style={{ color: COLORS.muted, marginTop: 0 }}>Manage your website content without any coding.</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[
                  { key: "heroTitle", label: "Hero Title", type: "text" },
                  { key: "heroSubtitle", label: "Hero Subtitle", type: "text" },
                  { key: "contactEmail", label: "Contact Email", type: "email" },
                  { key: "contactPhone", label: "Contact Phone", type: "text" },
                ].map(f => (
                  <div key={f.key} style={{ background: "#fff", borderRadius: 12, padding: 16, border: `1px solid ${COLORS.border}` }}>
                    <label style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600, display: "block", marginBottom: 6 }}>{f.label}</label>
                    <input type={f.type} value={cmsContent[f.key]} onChange={e => setCmsContent(c => ({ ...c, [f.key]: e.target.value }))}
                      style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                ))}
                <div style={{ background: "#fff", borderRadius: 12, padding: 16, border: `1px solid ${COLORS.border}`, gridColumn: "1 / -1" }}>
                  <label style={{ fontSize: 12, color: COLORS.muted, fontWeight: 600, display: "block", marginBottom: 6 }}>About Us Text</label>
                  <textarea value={cmsContent.aboutText} onChange={e => setCmsContent(c => ({ ...c, aboutText: e.target.value }))}
                    style={{ width: "100%", padding: "8px 12px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box", minHeight: 80, resize: "vertical" }} />
                </div>
              </div>
              <button style={{ marginTop: 16, background: COLORS.accent, color: "#fff", border: "none", padding: "12px 28px", borderRadius: 10, cursor: "pointer", fontWeight: 600, fontSize: 15 }}>Save All Changes</button>
            </div>
          )}

          {/* MEDIA */}
          {section === "media" && (
            <div>
              <div style={{ border: `2px dashed ${COLORS.border}`, borderRadius: 14, padding: 40, textAlign: "center", background: "#fff", marginBottom: 20 }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>🖼️</div>
                <p style={{ fontWeight: 600, marginBottom: 6 }}>Drop files here to upload</p>
                <p style={{ color: COLORS.muted, fontSize: 13, marginBottom: 16 }}>PNG, JPG, WEBP up to 10MB</p>
                <button style={{ background: COLORS.accent, color: "#fff", border: "none", padding: "10px 24px", borderRadius: 8, cursor: "pointer", fontWeight: 600 }}>Browse Files</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 10 }}>
                {mockProducts.map(p => (
                  <div key={p.id} style={{ borderRadius: 10, overflow: "hidden", border: `1px solid ${COLORS.border}`, position: "relative" }}>
                    <img src={p.image} alt="" style={{ width: "100%", height: 100, objectFit: "cover", display: "block" }} />
                    <div style={{ padding: "6px 8px", background: "#fff" }}>
                      <p style={{ margin: 0, fontSize: 10, color: COLORS.muted, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>product-{p.id}.jpg</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* SETTINGS */}
          {section === "settings" && (
            <div style={{ maxWidth: 600 }}>
              {[
                { title: "Store Name", val: "Luxora Fashion" },
                { title: "Store Email", val: "admin@luxora.com" },
                { title: "Currency", val: "INR (₹)" },
                { title: "Tax Rate (%)", val: "18" },
              ].map((s, i) => (
                <div key={i} style={{ background: "#fff", borderRadius: 12, padding: 20, border: `1px solid ${COLORS.border}`, marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>{s.title}</p>
                    <p style={{ margin: 0, color: COLORS.muted, fontSize: 13 }}>{s.val}</p>
                  </div>
                  <button style={{ background: "#F1F5F9", border: "none", padding: "7px 14px", borderRadius: 8, cursor: "pointer", fontSize: 13 }}>Edit</button>
                </div>
              ))}
              <div style={{ background: "#fff", borderRadius: 12, padding: 20, border: `1px solid ${COLORS.border}`, marginTop: 16 }}>
                <h4 style={{ margin: "0 0 12px" }}>Payment Gateways</h4>
                {["Razorpay", "Stripe", "Cash on Delivery"].map(g => (
                  <div key={g} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid ${COLORS.border}` }}>
                    <span style={{ fontSize: 14 }}>{g}</span>
                    <div style={{ width: 44, height: 24, borderRadius: 12, background: COLORS.success, display: "flex", alignItems: "center", padding: "0 3px", cursor: "pointer" }}>
                      <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#fff", marginLeft: "auto" }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function UserWebsite({ onGoAdmin }) {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [products] = useState(mockProducts);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);
  const [toast, setToast] = useState(null);
  const [userLoggedIn, setUserLoggedIn] = useState(false);
  const [showUserLogin, setShowUserLogin] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const addToCart = (p) => {
    setCart(c => {
      const ex = c.find(x => x.id === p.id);
      if (ex) return c.map(x => x.id === p.id ? { ...x, qty: x.qty + 1 } : x);
      return [...c, { ...p, qty: 1 }];
    });
    showToast(`${p.name} added to cart!`);
  };

  const toggleWishlist = (p) => {
    setWishlist(w => w.find(x => x.id === p.id) ? w.filter(x => x.id !== p.id) : [...w, p]);
    showToast(wishlist.find(x => x.id === p.id) ? "Removed from wishlist" : "Added to wishlist ❤️");
  };

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  let filtered = products.filter(p =>
    (filterCat === "All" || p.category === filterCat) &&
    (!search || p.name.toLowerCase().includes(search.toLowerCase()))
  );
  if (sortBy === "price-asc") filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === "rating") filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  const navLinks = [
    { id: "home", label: "Home" },
    { id: "shop", label: "Shop" },
    { id: "blog", label: "Blog" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: COLORS.bg, minHeight: "100vh" }}>
      {/* Toast */}
      {toast && (
        <div style={{ position: "fixed", top: 20, right: 20, background: COLORS.primary, color: "#fff", padding: "12px 20px", borderRadius: 10, zIndex: 9999, fontSize: 14, fontWeight: 500, boxShadow: "0 8px 30px rgba(0,0,0,0.15)", animation: "slideIn 0.3s ease" }}>
          {toast}
        </div>
      )}

      {/* Navbar */}
      <nav style={{ position: "sticky", top: 0, background: "rgba(255,255,255,0.95)", backdropFilter: "blur(10px)", borderBottom: `1px solid ${COLORS.border}`, zIndex: 100 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => setPage("home")}>
            <span style={{ fontSize: 22, color: COLORS.accent }}>⬡</span>
            <span style={{ fontWeight: 800, fontSize: 20, letterSpacing: "-0.5px", color: COLORS.primary }}>Luxora</span>
          </div>
          <div style={{ display: "flex", gap: 32 }}>
            {navLinks.map(l => (
              <span key={l.id} onClick={() => setPage(l.id)}
                style={{ fontSize: 14, fontWeight: 500, color: page === l.id ? COLORS.accent : COLORS.primary, cursor: "pointer", paddingBottom: 4, borderBottom: page === l.id ? `2px solid ${COLORS.accent}` : "2px solid transparent", transition: "all 0.2s" }}>
                {l.label}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <span onClick={() => setPage("shop")} style={{ cursor: "pointer", fontSize: 20 }}>🔍</span>
            <span onClick={() => setPage("wishlist")} style={{ cursor: "pointer", fontSize: 20 }}>🤍</span>
            <div style={{ position: "relative", cursor: "pointer" }} onClick={() => setPage("cart")}>
              <span style={{ fontSize: 20 }}>🛒</span>
              {cartCount > 0 && <span style={{ position: "absolute", top: -8, right: -8, background: COLORS.accent, color: "#fff", borderRadius: "50%", width: 18, height: 18, fontSize: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>{cartCount}</span>}
            </div>
            {userLoggedIn
              ? <div onClick={() => setPage("account")} style={{ width: 36, height: 36, borderRadius: "50%", background: COLORS.primary, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontWeight: 700 }}>U</div>
              : <button onClick={() => setShowUserLogin(true)} style={{ background: COLORS.primary, color: "#fff", border: "none", padding: "8px 18px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 13 }}>Login</button>}
            <button onClick={onGoAdmin} style={{ background: "#F59E0B20", color: COLORS.accentDark, border: `1px solid ${COLORS.accent}`, padding: "6px 14px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>Admin</button>
          </div>
        </div>
      </nav>

      {/* User Login Modal */}
      {showUserLogin && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "#fff", borderRadius: 20, padding: 40, width: 380, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
            <h2 style={{ margin: "0 0 24px", fontSize: 22, fontWeight: 700 }}>Welcome Back</h2>
            {[["Email", "email"], ["Password", "password"]].map(([l, t]) => (
              <div key={t} style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.muted, display: "block", marginBottom: 6 }}>{l}</label>
                <input type={t} placeholder={`Enter your ${l.toLowerCase()}`} style={{ width: "100%", padding: "10px 14px", borderRadius: 10, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box" }} />
              </div>
            ))}
            <button onClick={() => { setUserLoggedIn(true); setShowUserLogin(false); showToast("Welcome back! 👋"); }}
              style={{ width: "100%", background: COLORS.primary, color: "#fff", border: "none", padding: 14, borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 15, marginBottom: 12 }}>Login</button>
            <p style={{ textAlign: "center", fontSize: 13, color: COLORS.muted }}>Don't have an account? <span style={{ color: COLORS.accent, cursor: "pointer", fontWeight: 600 }}>Sign up</span></p>
            <p style={{ textAlign: "center", fontSize: 12, color: COLORS.muted, cursor: "pointer", marginTop: 8 }}>Forgot password?</p>
            <button onClick={() => setShowUserLogin(false)} style={{ position: "absolute", top: 20, right: 20, background: "none", border: "none", fontSize: 20, cursor: "pointer", color: COLORS.muted }}>✕</button>
          </div>
        </div>
      )}

      {/* HOME PAGE */}
      {page === "home" && (
        <div>
          {/* Hero */}
          <div style={{ background: `linear-gradient(135deg, ${COLORS.primary} 0%, #1E293B 100%)`, color: "#fff", padding: "100px 24px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -80, right: -80, width: 300, height: 300, borderRadius: "50%", background: "rgba(245,158,11,0.08)" }} />
            <div style={{ position: "absolute", bottom: -60, left: -60, width: 200, height: 200, borderRadius: "50%", background: "rgba(245,158,11,0.06)" }} />
            <div style={{ maxWidth: 700, margin: "0 auto", position: "relative", zIndex: 1 }}>
              <span style={{ background: "rgba(245,158,11,0.2)", color: COLORS.accent, padding: "6px 16px", borderRadius: 20, fontSize: 12, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>New Collection 2024</span>
              <h1 style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.1, margin: "20px 0", letterSpacing: "-2px" }}>Dress to Impress,<br /><span style={{ color: COLORS.accent }}>Always.</span></h1>
              <p style={{ fontSize: 18, color: "rgba(255,255,255,0.65)", marginBottom: 36, lineHeight: 1.6 }}>Premium fashion curated for the discerning individual. Timeless pieces, extraordinary quality.</p>
              <div style={{ display: "flex", gap: 14, justifyContent: "center" }}>
                <button onClick={() => setPage("shop")} style={{ background: COLORS.accent, color: "#fff", border: "none", padding: "16px 36px", borderRadius: 12, cursor: "pointer", fontWeight: 700, fontSize: 16 }}>Shop Collection</button>
                <button style={{ background: "rgba(255,255,255,0.1)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)", padding: "16px 36px", borderRadius: 12, cursor: "pointer", fontWeight: 600, fontSize: 16 }}>View Lookbook</button>
              </div>
            </div>
          </div>

          {/* Categories */}
          <div style={{ maxWidth: 1200, margin: "60px auto", padding: "0 24px" }}>
            <h2 style={{ textAlign: "center", fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Shop by Category</h2>
            <p style={{ textAlign: "center", color: COLORS.muted, marginBottom: 36 }}>Explore our curated collections</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14 }}>
              {["Women", "Men", "Accessories", "Bags", "Footwear"].map((cat, i) => (
                <div key={cat} onClick={() => { setPage("shop"); setFilterCat(cat); }}
                  style={{ background: ["#0F172A", "#1E293B", "#F59E0B", "#292524", "#1C1917"][i], borderRadius: 16, padding: "28px 16px", textAlign: "center", cursor: "pointer", transition: "transform 0.2s" }}
                  onMouseOver={e => e.currentTarget.style.transform = "translateY(-4px)"}
                  onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}>
                  <div style={{ fontSize: 32, marginBottom: 10 }}>{"👗👔⌚👜👟"[i * 2]}{"👗👔⌚👜👟"[i * 2 + 1]}</div>
                  <p style={{ color: "#fff", fontWeight: 700, fontSize: 15, margin: 0 }}>{cat}</p>
                  <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, margin: "4px 0 0" }}>{products.filter(p => p.category === cat).length} items</p>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Products */}
          <div style={{ maxWidth: 1200, margin: "0 auto 60px", padding: "0 24px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
              <div><h2 style={{ fontSize: 32, fontWeight: 700, margin: 0 }}>Featured Products</h2><p style={{ color: COLORS.muted, margin: "4px 0 0" }}>Handpicked for you</p></div>
              <button onClick={() => setPage("shop")} style={{ background: "none", border: `1px solid ${COLORS.border}`, padding: "10px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 13 }}>View All →</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
              {products.filter(p => p.featured).map(p => (
                <ProductCard key={p.id} product={p} onView={() => { setSelectedProduct(p); setPage("product"); }} onAddToCart={() => addToCart(p)} onToggleWishlist={() => toggleWishlist(p)} isWishlisted={wishlist.some(x => x.id === p.id)} />
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div style={{ background: COLORS.primary, padding: "60px 24px" }}>
            <div style={{ maxWidth: 1200, margin: "0 auto" }}>
              <h2 style={{ textAlign: "center", color: "#fff", fontSize: 32, fontWeight: 700, marginBottom: 8 }}>What Our Customers Say</h2>
              <p style={{ textAlign: "center", color: "rgba(255,255,255,0.5)", marginBottom: 40 }}>Real stories from real people</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
                {mockTestimonials.map((t, i) => (
                  <div key={i} style={{ background: "rgba(255,255,255,0.05)", borderRadius: 16, padding: 24, border: "1px solid rgba(255,255,255,0.08)" }}>
                    <div style={{ color: COLORS.accent, fontSize: 18, marginBottom: 12 }}>{"★".repeat(t.rating)}</div>
                    <p style={{ color: "rgba(255,255,255,0.75)", lineHeight: 1.6, marginBottom: 20, fontSize: 14 }}>"{t.text}"</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 40, height: 40, borderRadius: "50%", background: COLORS.accent, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13 }}>{t.avatar}</div>
                      <div><p style={{ color: "#fff", margin: 0, fontWeight: 600, fontSize: 14 }}>{t.name}</p><p style={{ color: "rgba(255,255,255,0.4)", margin: 0, fontSize: 12 }}>{t.role}</p></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div style={{ maxWidth: 600, margin: "60px auto", padding: "0 24px", textAlign: "center" }}>
            <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Stay in Style</h2>
            <p style={{ color: COLORS.muted, marginBottom: 24 }}>Subscribe for exclusive offers and new arrivals.</p>
            <div style={{ display: "flex", gap: 10 }}>
              <input placeholder="Enter your email" style={{ flex: 1, padding: "12px 16px", borderRadius: 10, border: `1px solid ${COLORS.border}`, fontSize: 14 }} />
              <button style={{ background: COLORS.accent, color: "#fff", border: "none", padding: "12px 24px", borderRadius: 10, cursor: "pointer", fontWeight: 600, whiteSpace: "nowrap" }}>Subscribe</button>
            </div>
          </div>
        </div>
      )}

      {/* SHOP PAGE */}
      {page === "shop" && (
        <div style={{ maxWidth: 1200, margin: "40px auto", padding: "0 24px" }}>
          <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Our Collection</h1>
          <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
            <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)}
              style={{ flex: 1, minWidth: 200, padding: "10px 16px", borderRadius: 10, border: `1px solid ${COLORS.border}`, fontSize: 14 }} />
            <select value={filterCat} onChange={e => setFilterCat(e.target.value)}
              style={{ padding: "10px 16px", borderRadius: 10, border: `1px solid ${COLORS.border}`, fontSize: 14, background: "#fff" }}>
              {["All", "Women", "Men", "Accessories", "Bags", "Footwear"].map(c => <option key={c}>{c}</option>)}
            </select>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              style={{ padding: "10px 16px", borderRadius: 10, border: `1px solid ${COLORS.border}`, fontSize: 14, background: "#fff" }}>
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
          <p style={{ color: COLORS.muted, fontSize: 13, marginBottom: 20 }}>{filtered.length} products found</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
            {filtered.map(p => (
              <ProductCard key={p.id} product={p} onView={() => { setSelectedProduct(p); setPage("product"); }} onAddToCart={() => addToCart(p)} onToggleWishlist={() => toggleWishlist(p)} isWishlisted={wishlist.some(x => x.id === p.id)} />
            ))}
          </div>
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: 80 }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
              <h3>No products found</h3>
              <p style={{ color: COLORS.muted }}>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      )}

      {/* PRODUCT DETAIL */}
      {page === "product" && selectedProduct && (
        <div style={{ maxWidth: 1100, margin: "40px auto", padding: "0 24px" }}>
          <button onClick={() => setPage("shop")} style={{ background: "none", border: "none", cursor: "pointer", color: COLORS.muted, fontSize: 14, marginBottom: 20 }}>← Back to Shop</button>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
            <div>
              <img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: "100%", borderRadius: 20, objectFit: "cover", height: 500 }} />
            </div>
            <div>
              <span style={{ background: "#F1F5F9", padding: "4px 12px", borderRadius: 20, fontSize: 12, color: COLORS.muted, fontWeight: 600 }}>{selectedProduct.category}</span>
              <h1 style={{ fontSize: 32, fontWeight: 800, margin: "12px 0", letterSpacing: "-0.5px" }}>{selectedProduct.name}</h1>
              <StarRating rating={selectedProduct.rating} />
              <span style={{ fontSize: 13, color: COLORS.muted, marginLeft: 8 }}>({selectedProduct.reviews} reviews)</span>
              <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
                <span style={{ fontSize: 32, fontWeight: 800, color: COLORS.primary }}>₹{selectedProduct.price}</span>
                {selectedProduct.oldPrice && <span style={{ fontSize: 18, color: COLORS.muted, textDecoration: "line-through" }}>₹{selectedProduct.oldPrice}</span>}
                {selectedProduct.oldPrice && <span style={{ background: "#DCFCE7", color: "#166534", padding: "4px 10px", borderRadius: 20, fontSize: 13, fontWeight: 700 }}>Save ₹{selectedProduct.oldPrice - selectedProduct.price}</span>}
              </div>
              <p style={{ color: COLORS.muted, lineHeight: 1.7, marginBottom: 24 }}>Experience the pinnacle of craftsmanship with this premium piece. Designed for those who appreciate the finer things in life, this item combines exceptional quality with timeless elegance.</p>
              <div style={{ marginBottom: 20 }}>
                <p style={{ fontWeight: 600, marginBottom: 8 }}>Select Size</p>
                <div style={{ display: "flex", gap: 8 }}>
                  {["XS", "S", "M", "L", "XL"].map(s => (
                    <button key={s} style={{ width: 44, height: 44, borderRadius: 8, border: `1px solid ${COLORS.border}`, background: "#fff", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>{s}</button>
                  ))}
                </div>
              </div>
              <p style={{ fontSize: 13, color: selectedProduct.stock < 10 ? COLORS.danger : COLORS.success, fontWeight: 600, marginBottom: 20 }}>
                {selectedProduct.stock < 10 ? `⚠️ Only ${selectedProduct.stock} left!` : `✓ In Stock (${selectedProduct.stock} available)`}
              </p>
              <div style={{ display: "flex", gap: 12 }}>
                <button onClick={() => addToCart(selectedProduct)} style={{ flex: 1, background: COLORS.primary, color: "#fff", border: "none", padding: 16, borderRadius: 12, cursor: "pointer", fontWeight: 700, fontSize: 15 }}>Add to Cart</button>
                <button onClick={() => toggleWishlist(selectedProduct)} style={{ width: 52, height: 52, border: `1px solid ${COLORS.border}`, borderRadius: 12, background: "#fff", cursor: "pointer", fontSize: 22 }}>
                  {wishlist.some(x => x.id === selectedProduct.id) ? "❤️" : "🤍"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CART */}
      {page === "cart" && (
        <div style={{ maxWidth: 900, margin: "40px auto", padding: "0 24px" }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24 }}>Shopping Cart ({cartCount} items)</h1>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: 80 }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
              <h3>Your cart is empty</h3>
              <button onClick={() => setPage("shop")} style={{ background: COLORS.primary, color: "#fff", border: "none", padding: "12px 24px", borderRadius: 10, cursor: "pointer", fontWeight: 600, marginTop: 12 }}>Continue Shopping</button>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 24 }}>
              <div>
                {cart.map(item => (
                  <div key={item.id} style={{ background: "#fff", borderRadius: 14, padding: 16, marginBottom: 12, display: "flex", gap: 16, border: `1px solid ${COLORS.border}` }}>
                    <img src={item.image} alt={item.name} style={{ width: 80, height: 80, borderRadius: 10, objectFit: "cover" }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontWeight: 700, marginBottom: 4 }}>{item.name}</p>
                      <p style={{ color: COLORS.muted, fontSize: 13 }}>{item.category}</p>
                      <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 8 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: "4px 12px" }}>
                          <button onClick={() => setCart(c => c.map(x => x.id === item.id ? { ...x, qty: Math.max(1, x.qty - 1) } : x))} style={{ background: "none", border: "none", cursor: "pointer", fontWeight: 700 }}>−</button>
                          <span style={{ fontWeight: 600 }}>{item.qty}</span>
                          <button onClick={() => setCart(c => c.map(x => x.id === item.id ? { ...x, qty: x.qty + 1 } : x))} style={{ background: "none", border: "none", cursor: "pointer", fontWeight: 700 }}>+</button>
                        </div>
                        <button onClick={() => setCart(c => c.filter(x => x.id !== item.id))} style={{ background: "#FEF2F2", color: COLORS.danger, border: "none", padding: "6px 12px", borderRadius: 8, cursor: "pointer", fontSize: 12 }}>Remove</button>
                      </div>
                    </div>
                    <p style={{ fontWeight: 800, fontSize: 18 }}>₹{item.price * item.qty}</p>
                  </div>
                ))}
              </div>
              <div style={{ background: "#fff", borderRadius: 14, padding: 24, border: `1px solid ${COLORS.border}`, height: "fit-content" }}>
                <h3 style={{ marginTop: 0 }}>Order Summary</h3>
                <div style={{ borderBottom: `1px solid ${COLORS.border}`, paddingBottom: 16, marginBottom: 16 }}>
                  {cart.map(i => <div key={i.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 13 }}><span>{i.name} × {i.qty}</span><span>₹{i.price * i.qty}</span></div>)}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14 }}><span>Subtotal</span><span>₹{cartTotal}</span></div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14 }}><span>Shipping</span><span style={{ color: COLORS.success }}>Free</span></div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontSize: 14 }}><span>Tax (18%)</span><span>₹{Math.round(cartTotal * 0.18)}</span></div>
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 18, borderTop: `1px solid ${COLORS.border}`, paddingTop: 16, marginBottom: 20 }}><span>Total</span><span>₹{Math.round(cartTotal * 1.18)}</span></div>
                <input placeholder="Coupon code" style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 13, marginBottom: 10, boxSizing: "border-box" }} />
                <button onClick={() => setPage("checkout")} style={{ width: "100%", background: COLORS.primary, color: "#fff", border: "none", padding: 14, borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 15 }}>Proceed to Checkout</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* CHECKOUT */}
      {page === "checkout" && (
        <div style={{ maxWidth: 900, margin: "40px auto", padding: "0 24px" }}>
          {orderPlaced ? (
            <div style={{ textAlign: "center", padding: 80, background: "#fff", borderRadius: 20, border: `1px solid ${COLORS.border}` }}>
              <div style={{ fontSize: 64, marginBottom: 20 }}>🎉</div>
              <h2 style={{ fontSize: 28, fontWeight: 700 }}>Order Placed Successfully!</h2>
              <p style={{ color: COLORS.muted }}>Your order has been confirmed. You'll receive an email confirmation shortly.</p>
              <p style={{ fontWeight: 700, color: COLORS.info, fontSize: 18, marginBottom: 24 }}>Order ID: #ORD-2024-{Math.floor(Math.random() * 900) + 100}</p>
              <button onClick={() => { setPage("home"); setCart([]); setOrderPlaced(false); setCheckoutStep(1); }}
                style={{ background: COLORS.primary, color: "#fff", border: "none", padding: "14px 32px", borderRadius: 12, cursor: "pointer", fontWeight: 700, fontSize: 15 }}>Continue Shopping</button>
            </div>
          ) : (
            <div>
              <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24 }}>Checkout</h1>
              <div style={{ display: "flex", gap: 8, marginBottom: 28 }}>
                {["Shipping", "Payment", "Review"].map((s, i) => (
                  <div key={s} style={{ flex: 1, textAlign: "center" }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: i + 1 <= checkoutStep ? COLORS.primary : COLORS.border, color: i + 1 <= checkoutStep ? "#fff" : COLORS.muted, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 6px", fontWeight: 700, fontSize: 14 }}>{i + 1}</div>
                    <span style={{ fontSize: 12, fontWeight: i + 1 === checkoutStep ? 700 : 400, color: i + 1 === checkoutStep ? COLORS.primary : COLORS.muted }}>{s}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 24 }}>
                <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: `1px solid ${COLORS.border}` }}>
                  {checkoutStep === 1 && (
                    <div>
                      <h3 style={{ marginTop: 0 }}>Shipping Address</h3>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                        {[["First Name", "text"], ["Last Name", "text"], ["Email", "email"], ["Phone", "tel"], ["Address", "text"], ["City", "text"], ["State", "text"], ["Pincode", "text"]].map(([l, t]) => (
                          <div key={l} style={{ gridColumn: l === "Address" ? "1 / -1" : "auto" }}>
                            <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.muted, display: "block", marginBottom: 4 }}>{l}</label>
                            <input type={t} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box" }} />
                          </div>
                        ))}
                      </div>
                      <button onClick={() => setCheckoutStep(2)} style={{ width: "100%", background: COLORS.primary, color: "#fff", border: "none", padding: 14, borderRadius: 10, cursor: "pointer", fontWeight: 700, marginTop: 20, fontSize: 15 }}>Continue to Payment</button>
                    </div>
                  )}
                  {checkoutStep === 2 && (
                    <div>
                      <h3 style={{ marginTop: 0 }}>Payment Method</h3>
                      {[["💳", "Razorpay", "Credit/Debit Cards, UPI, Wallets"], ["🏦", "Stripe", "International Cards"], ["📦", "Cash on Delivery", "Pay when you receive"]].map(([icon, name, desc]) => (
                        <div key={name} style={{ border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: 16, marginBottom: 12, cursor: "pointer" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                            <span style={{ fontSize: 24 }}>{icon}</span>
                            <div><p style={{ margin: 0, fontWeight: 600 }}>{name}</p><p style={{ margin: 0, fontSize: 12, color: COLORS.muted }}>{desc}</p></div>
                            <input type="radio" name="payment" style={{ marginLeft: "auto" }} defaultChecked={name === "Razorpay"} />
                          </div>
                        </div>
                      ))}
                      <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                        <button onClick={() => setCheckoutStep(1)} style={{ flex: 1, background: "#F1F5F9", border: "none", padding: 14, borderRadius: 10, cursor: "pointer", fontWeight: 600 }}>← Back</button>
                        <button onClick={() => setCheckoutStep(3)} style={{ flex: 2, background: COLORS.primary, color: "#fff", border: "none", padding: 14, borderRadius: 10, cursor: "pointer", fontWeight: 700 }}>Review Order →</button>
                      </div>
                    </div>
                  )}
                  {checkoutStep === 3 && (
                    <div>
                      <h3 style={{ marginTop: 0 }}>Review Your Order</h3>
                      {cart.map(i => (
                        <div key={i.id} style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "center" }}>
                          <img src={i.image} alt={i.name} style={{ width: 50, height: 50, borderRadius: 8, objectFit: "cover" }} />
                          <div style={{ flex: 1 }}><p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>{i.name}</p><p style={{ margin: 0, fontSize: 12, color: COLORS.muted }}>Qty: {i.qty}</p></div>
                          <span style={{ fontWeight: 700 }}>₹{i.price * i.qty}</span>
                        </div>
                      ))}
                      <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                        <button onClick={() => setCheckoutStep(2)} style={{ flex: 1, background: "#F1F5F9", border: "none", padding: 14, borderRadius: 10, cursor: "pointer", fontWeight: 600 }}>← Back</button>
                        <button onClick={() => setOrderPlaced(true)} style={{ flex: 2, background: COLORS.success, color: "#fff", border: "none", padding: 14, borderRadius: 10, cursor: "pointer", fontWeight: 700 }}>Place Order 🎉</button>
                      </div>
                    </div>
                  )}
                </div>
                <div style={{ background: "#fff", borderRadius: 16, padding: 20, border: `1px solid ${COLORS.border}`, height: "fit-content" }}>
                  <h3 style={{ marginTop: 0, fontSize: 16 }}>Order Summary</h3>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14 }}><span>Subtotal</span><span>₹{cartTotal}</span></div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 14 }}><span>Shipping</span><span style={{ color: COLORS.success }}>Free</span></div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, fontSize: 14 }}><span>Tax</span><span>₹{Math.round(cartTotal * 0.18)}</span></div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: 18, borderTop: `1px solid ${COLORS.border}`, paddingTop: 12 }}><span>Total</span><span>₹{Math.round(cartTotal * 1.18)}</span></div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* WISHLIST */}
      {page === "wishlist" && (
        <div style={{ maxWidth: 1200, margin: "40px auto", padding: "0 24px" }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24 }}>My Wishlist ({wishlist.length})</h1>
          {wishlist.length === 0 ? (
            <div style={{ textAlign: "center", padding: 80 }}>
              <div style={{ fontSize: 64, marginBottom: 16 }}>🤍</div>
              <h3>Your wishlist is empty</h3>
              <button onClick={() => setPage("shop")} style={{ background: COLORS.primary, color: "#fff", border: "none", padding: "12px 24px", borderRadius: 10, cursor: "pointer", fontWeight: 600 }}>Discover Products</button>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
              {wishlist.map(p => <ProductCard key={p.id} product={p} onView={() => { setSelectedProduct(p); setPage("product"); }} onAddToCart={() => addToCart(p)} onToggleWishlist={() => toggleWishlist(p)} isWishlisted={true} />)}
            </div>
          )}
        </div>
      )}

      {/* BLOG */}
      {page === "blog" && (
        <div style={{ maxWidth: 1100, margin: "40px auto", padding: "0 24px" }}>
          <h1 style={{ fontSize: 36, fontWeight: 800, marginBottom: 8 }}>Style Journal</h1>
          <p style={{ color: COLORS.muted, marginBottom: 36 }}>Insights, guides, and inspiration from our fashion experts</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
            {mockBlogs.map(b => (
              <div key={b.id} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", border: `1px solid ${COLORS.border}`, cursor: "pointer" }}
                onMouseOver={e => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseOut={e => e.currentTarget.style.transform = "translateY(0)"}>
                <img src={b.image} alt={b.title} style={{ width: "100%", height: 180, objectFit: "cover" }} />
                <div style={{ padding: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                    <span style={{ background: "#EFF6FF", color: COLORS.info, fontSize: 11, padding: "3px 10px", borderRadius: 20, fontWeight: 600 }}>{b.category}</span>
                    <span style={{ fontSize: 12, color: COLORS.muted }}>{b.date}</span>
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, lineHeight: 1.3 }}>{b.title}</h3>
                  <p style={{ fontSize: 13, color: COLORS.muted, lineHeight: 1.6, marginBottom: 14 }}>{b.excerpt}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 12, color: COLORS.muted }}>📖 {b.reads.toLocaleString()} reads</span>
                    <span style={{ color: COLORS.accent, fontWeight: 600, fontSize: 13 }}>Read More →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ABOUT */}
      {page === "about" && (
        <div style={{ maxWidth: 900, margin: "60px auto", padding: "0 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <h1 style={{ fontSize: 42, fontWeight: 800, marginBottom: 16 }}>Our Story</h1>
            <p style={{ fontSize: 18, color: COLORS.muted, lineHeight: 1.7, maxWidth: 600, margin: "0 auto" }}>We are a premium fashion house dedicated to timeless elegance and sustainable luxury, founded with a passion for craftsmanship.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, marginBottom: 60 }}>
            {[["2018", "Founded", "Started with a vision"], ["50K+", "Happy Customers", "Across India"], ["100%", "Ethical", "Certified factories"]].map(([val, title, sub]) => (
              <div key={title} style={{ background: COLORS.primary, borderRadius: 16, padding: 28, textAlign: "center" }}>
                <p style={{ color: COLORS.accent, fontSize: 36, fontWeight: 800, margin: 0 }}>{val}</p>
                <p style={{ color: "#fff", fontWeight: 700, margin: "8px 0 4px" }}>{title}</p>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, margin: 0 }}>{sub}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* FAQ */}
      {page === "faq" && (
        <div style={{ maxWidth: 700, margin: "60px auto", padding: "0 24px" }}>
          <h1 style={{ fontSize: 32, fontWeight: 700, textAlign: "center", marginBottom: 36 }}>Frequently Asked Questions</h1>
          {mockFAQs.map((f, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 12, border: `1px solid ${COLORS.border}`, marginBottom: 12, overflow: "hidden" }}>
              <div onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ padding: "18px 20px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: 600, fontSize: 15 }}>{f.q}</span>
                <span style={{ color: COLORS.muted, fontSize: 18 }}>{openFaq === i ? "−" : "+"}</span>
              </div>
              {openFaq === i && <div style={{ padding: "0 20px 18px", color: COLORS.muted, lineHeight: 1.7, fontSize: 14 }}>{f.a}</div>}
            </div>
          ))}
        </div>
      )}

      {/* CONTACT */}
      {page === "contact" && (
        <div style={{ maxWidth: 900, margin: "60px auto", padding: "0 24px" }}>
          <h1 style={{ fontSize: 32, fontWeight: 700, textAlign: "center", marginBottom: 8 }}>Get in Touch</h1>
          <p style={{ textAlign: "center", color: COLORS.muted, marginBottom: 40 }}>We'd love to hear from you</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 40 }}>
            <div>
              {[["📧", "Email", "hello@luxora.com"], ["📞", "Phone", "+91 98765 43210"], ["📍", "Address", "Mumbai, India 400001"], ["🕐", "Hours", "Mon-Sat: 9am - 6pm"]].map(([icon, label, val]) => (
                <div key={label} style={{ background: "#fff", borderRadius: 12, padding: 20, border: `1px solid ${COLORS.border}`, marginBottom: 12, display: "flex", gap: 14, alignItems: "center" }}>
                  <span style={{ fontSize: 24 }}>{icon}</span>
                  <div><p style={{ margin: 0, fontWeight: 600, fontSize: 14 }}>{label}</p><p style={{ margin: 0, color: COLORS.muted, fontSize: 13 }}>{val}</p></div>
                </div>
              ))}
            </div>
            <div style={{ background: "#fff", borderRadius: 16, padding: 28, border: `1px solid ${COLORS.border}` }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {["Name", "Email", "Phone", "Subject"].map(f => (
                  <div key={f} style={{ gridColumn: f === "Subject" ? "1 / -1" : "auto" }}>
                    <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.muted, display: "block", marginBottom: 4 }}>{f}</label>
                    <input style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: COLORS.muted, display: "block", marginBottom: 4 }}>Message</label>
                <textarea rows={5} style={{ width: "100%", padding: "10px 14px", borderRadius: 8, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box", resize: "vertical" }} />
              </div>
              <button onClick={() => showToast("Message sent successfully! We'll get back to you soon.")} style={{ width: "100%", background: COLORS.primary, color: "#fff", border: "none", padding: 14, borderRadius: 10, cursor: "pointer", fontWeight: 700, fontSize: 15, marginTop: 16 }}>Send Message</button>
            </div>
          </div>
        </div>
      )}

      {/* ACCOUNT */}
      {page === "account" && userLoggedIn && (
        <div style={{ maxWidth: 900, margin: "40px auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: 24 }}>
            <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: `1px solid ${COLORS.border}`, height: "fit-content" }}>
              <div style={{ textAlign: "center", marginBottom: 20 }}>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: COLORS.primary, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px", fontSize: 28, fontWeight: 700 }}>U</div>
                <p style={{ fontWeight: 700, marginBottom: 2 }}>User Account</p>
                <p style={{ fontSize: 13, color: COLORS.muted }}>user@email.com</p>
              </div>
              {["My Orders", "My Wishlist", "Profile Settings", "Addresses"].map(m => (
                <div key={m} style={{ padding: "10px 14px", borderRadius: 8, cursor: "pointer", fontSize: 14, marginBottom: 4, color: COLORS.muted }}>{m}</div>
              ))}
              <button onClick={() => { setUserLoggedIn(false); setPage("home"); }} style={{ width: "100%", background: "#FEF2F2", color: COLORS.danger, border: "none", padding: "10px", borderRadius: 8, cursor: "pointer", marginTop: 16, fontWeight: 600 }}>Logout</button>
            </div>
            <div style={{ background: "#fff", borderRadius: 16, padding: 24, border: `1px solid ${COLORS.border}` }}>
              <h2 style={{ marginTop: 0 }}>My Orders</h2>
              {mockOrders.slice(0, 3).map(o => (
                <div key={o.id} style={{ border: `1px solid ${COLORS.border}`, borderRadius: 12, padding: 16, marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <p style={{ fontWeight: 700, color: COLORS.info, margin: 0 }}>{o.id}</p>
                    <p style={{ color: COLORS.muted, fontSize: 13, margin: "4px 0" }}>{o.date} • {o.items} items</p>
                    <StatusBadge status={o.status} />
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <p style={{ fontWeight: 800, fontSize: 18, margin: 0 }}>₹{o.total}</p>
                    <button style={{ background: "#EFF6FF", color: COLORS.info, border: "none", padding: "6px 14px", borderRadius: 8, cursor: "pointer", fontSize: 12, marginTop: 8 }}>Track Order</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      {!["cart", "checkout", "product", "account"].includes(page) && (
        <footer style={{ background: COLORS.primary, color: "rgba(255,255,255,0.7)", padding: "50px 24px 24px", marginTop: 60 }}>
          <div style={{ maxWidth: 1200, margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 36 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                  <span style={{ fontSize: 22, color: COLORS.accent }}>⬡</span>
                  <span style={{ color: "#fff", fontWeight: 800, fontSize: 20 }}>Luxora</span>
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.7 }}>Premium fashion for the discerning individual. Quality, elegance, and timeless style.</p>
              </div>
              {[["Shop", ["Women", "Men", "Accessories", "Bags", "Footwear"]], ["Company", ["About Us", "Blog", "Careers", "Press"]], ["Help", ["FAQ", "Shipping", "Returns", "Contact"]]].map(([title, links]) => (
                <div key={title}>
                  <h4 style={{ color: "#fff", marginBottom: 14, fontSize: 14 }}>{title}</h4>
                  {links.map(l => <p key={l} onClick={() => setPage(l.toLowerCase().replace(" ", ""))} style={{ margin: "0 0 10px", cursor: "pointer", fontSize: 13 }}>{l}</p>)}
                </div>
              ))}
            </div>
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 20, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13 }}>
              <span>© 2024 Luxora. All rights reserved.</span>
              <div style={{ display: "flex", gap: 16 }}>
                {["Privacy Policy", "Terms & Conditions"].map(l => (
                  <span key={l} style={{ cursor: "pointer" }}>{l}</span>
                ))}
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

function ProductCard({ product, onView, onAddToCart, onToggleWishlist, isWishlisted }) {
  const discount = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : null;
  return (
    <div style={{ background: "#fff", borderRadius: 16, overflow: "hidden", border: `1px solid ${COLORS.border}`, transition: "transform 0.2s, box-shadow 0.2s", cursor: "pointer" }}
      onMouseOver={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(0,0,0,0.08)"; }}
      onMouseOut={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
      <div style={{ position: "relative" }}>
        <img src={product.image} alt={product.name} style={{ width: "100%", height: 220, objectFit: "cover", display: "block" }} onClick={onView} />
        {discount && <span style={{ position: "absolute", top: 12, left: 12, background: COLORS.danger, color: "#fff", padding: "4px 8px", borderRadius: 8, fontSize: 11, fontWeight: 700 }}>-{discount}%</span>}
        <button onClick={onToggleWishlist} style={{ position: "absolute", top: 10, right: 10, background: "rgba(255,255,255,0.9)", border: "none", width: 34, height: 34, borderRadius: "50%", cursor: "pointer", fontSize: 16 }}>
          {isWishlisted ? "❤️" : "🤍"}
        </button>
      </div>
      <div style={{ padding: "14px 16px" }}>
        <p style={{ margin: "0 0 4px", fontSize: 11, color: COLORS.muted, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5 }}>{product.category}</p>
        <p style={{ margin: "0 0 6px", fontWeight: 700, fontSize: 14, lineHeight: 1.3 }} onClick={onView}>{product.name}</p>
        <StarRating rating={product.rating} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
          <div>
            <span style={{ fontWeight: 800, fontSize: 16 }}>₹{product.price}</span>
            {product.oldPrice && <span style={{ color: COLORS.muted, fontSize: 12, textDecoration: "line-through", marginLeft: 6 }}>₹{product.oldPrice}</span>}
          </div>
          <button onClick={onAddToCart} style={{ background: COLORS.primary, color: "#fff", border: "none", padding: "7px 14px", borderRadius: 8, cursor: "pointer", fontWeight: 600, fontSize: 12 }}>+ Cart</button>
        </div>
      </div>
    </div>
  );
}

function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = () => {
    setLoading(true);
    setTimeout(() => {
      if (email === "admin@luxora.com" && pass === "admin123") {
        onLogin();
      } else {
        setError("Invalid credentials. Try admin@luxora.com / admin123");
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div style={{ minHeight: "100vh", background: `linear-gradient(135deg, ${COLORS.primary} 0%, #1E293B 100%)`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif" }}>
      <div style={{ background: "#fff", borderRadius: 24, padding: 48, width: 400, boxShadow: "0 30px 80px rgba(0,0,0,0.3)" }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <span style={{ fontSize: 36, color: COLORS.accent }}>⬡</span>
          <h1 style={{ fontSize: 26, fontWeight: 800, margin: "12px 0 4px", letterSpacing: "-0.5px" }}>Luxora Admin</h1>
          <p style={{ color: COLORS.muted, fontSize: 14 }}>Sign in to your dashboard</p>
        </div>
        {[["Email", "email", email, setEmail], ["Password", "password", pass, setPass]].map(([l, t, v, sv]) => (
          <div key={l} style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, fontWeight: 700, color: COLORS.muted, display: "block", marginBottom: 6 }}>{l}</label>
            <input type={t} value={v} onChange={e => sv(e.target.value)} onKeyDown={e => e.key === "Enter" && handle()}
              placeholder={t === "email" ? "admin@luxora.com" : "admin123"}
              style={{ width: "100%", padding: "12px 16px", borderRadius: 10, border: `1px solid ${COLORS.border}`, fontSize: 14, boxSizing: "border-box" }} />
          </div>
        ))}
        {error && <p style={{ color: COLORS.danger, fontSize: 12, marginBottom: 12 }}>{error}</p>}
        <button onClick={handle} disabled={loading}
          style={{ width: "100%", background: COLORS.primary, color: "#fff", border: "none", padding: 15, borderRadius: 12, cursor: "pointer", fontWeight: 700, fontSize: 16, marginBottom: 16 }}>
          {loading ? "Signing in..." : "Sign In →"}
        </button>
        <p style={{ textAlign: "center", fontSize: 12, color: COLORS.muted }}>🔐 Credentials: admin@luxora.com / admin123</p>
      </div>
    </div>
  );
}

export default function App() {
  const [mode, setMode] = useState("user");
  const [adminAuthed, setAdminAuthed] = useState(false);

  if (mode === "admin") {
    if (!adminAuthed) return <AdminLogin onLogin={() => setAdminAuthed(true)} />;
    return <AdminPanel onLogout={() => { setAdminAuthed(false); setMode("user"); }} />;
  }
  return <UserWebsite onGoAdmin={() => setMode("admin")} />;
}
