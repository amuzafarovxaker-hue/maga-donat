
import React, { useState } from "react";
import {
  Home,
  ShoppingBag,
  Wallet,
  User,
  Headphones,
  Flame,
  Gamepad2,
  Star,
  Crown,
  ChevronRight,
  Plus,
  Search,
  ShieldCheck,
  Zap,
  Package,
  History,
  Gift
} from "lucide-react";

const categories = [
  {
    id: "freefire",
    name: "Free Fire",
    description: "Diamonds & Membership",
    icon: Flame,
    color: "#ff9b39"
  },
  {
    id: "pubg",
    name: "PUBG Mobile",
    description: "UC & Packages",
    icon: Gamepad2,
    color: "#e9b84b"
  },
  {
    id: "stars",
    name: "Telegram Stars",
    description: "Stars Packages",
    icon: Star,
    color: "#f5ca50"
  },
  {
    id: "premium",
    name: "Telegram Premium",
    description: "Premium Subscription",
    icon: Crown,
    color: "#c6a1ff"
  }
];

const navItems = [
  { id: "home", label: "Асосӣ", icon: Home },
  { id: "orders", label: "Фармоиш", icon: ShoppingBag },
  { id: "wallet", label: "Ҳамён", icon: Wallet },
  { id: "profile", label: "Профил", icon: User },
  { id: "support", label: "Ёрӣ", icon: Headphones }
];

export default function App() {
  const [page, setPage] = useState("home");
  const [search, setSearch] = useState("");

  const tg = window.Telegram?.WebApp;
  const user = tg?.initDataUnsafe?.user;

  const username = user?.first_name || "Дӯстам";

  function navigate(id) {
    setPage(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
    tg?.HapticFeedback?.selectionChanged();
  }

  function support() {
    if (tg) {
      tg.openTelegramLink("https://t.me/maga_ezzze");
    } else {
      window.open("https://t.me/maga_ezzze", "_blank");
    }
  }

  function Header() {
    return (
      <header className="header">
        <div className="brand">
          <div className="brand-logo">M</div>
          <div>
            <h2>MAGA DONAT</h2>
            <span>PREMIUM GAMING STORE</span>
          </div>
        </div>

        <button
          className="profile-button"
          onClick={() => navigate("profile")}
          aria-label="Профил"
        >
          <User size={20} />
        </button>
      </header>
    );
  }

  function HomePage() {
    return (
      <>
        <section className="welcome">
          <p>Хуш омадед ба MAGA DONAT 👑</p>
          <h1>
            Салом, <span>{username}!</span>
          </h1>
          <div className="welcome-sub">
            Бозии худро бо мо қавӣ кун.
          </div>
        </section>

        <section className="hero">
          <div className="hero-content">
            <span className="hero-label">
              <Zap size={12} /> PREMIUM TOP UP
            </span>
            <h1>LEVEL UP<br />YOUR GAME</h1>
            <p>Fast • Secure • Reliable</p>
          </div>
          <div className="hero-crown">👑</div>
        </section>

        <section className="wallet-card">
          <div className="wallet-heading">
            <span><Wallet size={17} /> Баланси шумо</span>
            <ShieldCheck size={18} />
          </div>

          <h2>0.00 <small>TJS</small></h2>

          <button
            className="gold-button"
            onClick={() => navigate("wallet")}
          >
            <Plus size={17} /> Пур кардани баланс
          </button>
        </section>

        <section className="content-section">
          <div className="section-heading">
            <h2>🎮 Категорияҳо</h2>
            <span>МАГАЗИН</span>
          </div>

          <div className="category-grid">
            {categories.map(item => {
              const Icon = item.icon;

              return (
                <button
                  className="category-card"
                  key={item.id}
                  onClick={() => navigate(item.id)}
                >
                  <div
                    className="category-icon"
                    style={{ color: item.color }}
                  >
                    <Icon size={29} />
                  </div>

                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <ChevronRight className="category-arrow" size={16} />
                </button>
              );
            })}
          </div>
        </section>

        <section className="content-section">
          <div className="section-heading">
            <h2>🔥 Пешниҳодҳо</h2>
            <span>POPULAR</span>
          </div>

          <div className="empty-card">
            <Gift size={30} />
            <h3>Маҳсулоти нав омода мешавад</h3>
            <p>
              Каталог баъди пайваст кардани Donatix API
              намоиш дода мешавад.
            </p>
          </div>
        </section>
      </>
    );
  }

  function CatalogPage({ title, icon: Icon }) {
    return (
      <section className="content-section inner-page">
        <button className="back-button" onClick={() => navigate("home")}>
          ← Бозгашт
        </button>

        <div className="page-title">
          <Icon size={27} />
          <h2>{title}</h2>
        </div>

        <div className="search-box">
          <Search size={18} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Ҷустуҷӯи маҳсулот..."
          />
        </div>

        <div className="empty-card">
          <Package size={32} />
          <h3>Каталог ҳоло пайваст нашудааст</h3>
          <p>
            Маҳсулот ва нархҳои ҳақиқӣ аз Donatix API
            гирифта мешаванд.
          </p>
        </div>
      </section>
    );
  }

  function WalletPage() {
    return (
      <section className="content-section inner-page">
        <div className="page-title">
          <Wallet size={27} />
          <h2>Ҳамёни ман</h2>
        </div>

        <div className="wallet-card">
          <p>Баланс</p>
          <h2>0.00 <small>TJS</small></h2>
          <button className="gold-button" disabled>
            <Plus size={17} /> Пур кардани баланс
          </button>
        </div>

        <div className="empty-card">
          Пардохти дастӣ баъди пайваст кардани сервер фаъол мешавад.
        </div>
      </section>
    );
  }

  function OrdersPage() {
    return (
      <section className="content-section inner-page">
        <div className="page-title">
          <History size={27} />
          <h2>Фармоишҳои ман</h2>
        </div>

        <div className="empty-card">
          <ShoppingBag size={32} />
          <h3>Фармоиш нест</h3>
          <p>Фармоишҳои шумо дар ин ҷо намоиш дода мешаванд.</p>
        </div>
      </section>
    );
  }

  function ProfilePage() {
    return (
      <section className="content-section inner-page">
        <div className="page-title">
          <User size={27} />
          <h2>Профили ман</h2>
        </div>

        <div className="profile-card">
          <div className="avatar"><User size={30} /></div>
          <h3>{username}</h3>
          <p>{user?.username ? "@" + user.username : "Telegram User"}</p>
          <div className="profile-detail">
            <span>Telegram ID</span>
            <b>{user?.id || "Пайваст нашудааст"}</b>
          </div>
        </div>
      </section>
    );
  }

  function SupportPage() {
    return (
      <section className="content-section inner-page">
        <div className="page-title">
          <Headphones size={27} />
          <h2>Дастгирӣ</h2>
        </div>

        <div className="empty-card">
          <Headphones size={32} />
          <h3>Мо ҳамеша омодаем!</h3>
          <p>Барои саволҳо ба Admin муроҷиат кунед.</p>
          <button className="gold-button" onClick={support}>
            Муроҷиат ба Admin
          </button>
        </div>
      </section>
    );
  }

  function CurrentPage() {
    switch (page) {
      case "home":
        return <HomePage />;

      case "freefire":
        return <CatalogPage title="Free Fire" icon={Flame} />;

      case "pubg":
        return <CatalogPage title="PUBG Mobile" icon={Gamepad2} />;

      case "stars":
        return <CatalogPage title="Telegram Stars" icon={Star} />;

      case "premium":
        return <CatalogPage title="Telegram Premium" icon={Crown} />;

      case "wallet":
        return <WalletPage />;

      case "orders":
        return <OrdersPage />;

      case "profile":
        return <ProfilePage />;

      case "support":
        return <SupportPage />;

      default:
        return <HomePage />;
    }
  }

  return (
    <div className="app-shell">
      <Header />

      <main>
        <CurrentPage />
      </main>

      <nav className="bottom-nav">
        {navItems.map(item => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              className={`nav-item ${page === item.id ? "active" : ""}`}
              onClick={() => navigate(item.id)}
            >
              <Icon size={20} strokeWidth={2} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
