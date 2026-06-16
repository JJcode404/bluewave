import { useState } from "react";
import styles from "./HeroSection.module.css";

/* ─────────────────────────────────────────
   SVG Icon Primitives
───────────────────────────────────────── */
const IconSearch = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const IconChevronDown = ({ size = 13 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const IconChevronRight = ({ size = 15 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const IconArrowLeft = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
  </svg>
);

const IconArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
  </svg>
);

const IconCart = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const IconUser = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
  </svg>
);

const IconGrid = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
    <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
  </svg>
);

const IconBread = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 11l19-9-9 19-2-8-8-2z" />
  </svg>
);

const IconTag = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>
);

const IconFile = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </svg>
);

const IconStar = ({ filled }) => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill={filled ? "#fbbf24" : "none"} stroke={filled ? "#fbbf24" : "#d1d5db"} strokeWidth="1.5">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

const WatermarkCupcake = ({ flip = false }) => (
  <svg
    viewBox="0 0 110 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={styles.watermarkSvg}
    style={flip ? { transform: "scaleX(-1)" } : {}}
    aria-hidden="true"
  >
    <path d="M28 85 L34 120 L76 120 L82 85 Z" fill="#d9d0c5" />
    <line x1="40" y1="85" x2="36" y2="120" stroke="#c9c0b5" strokeWidth="1.5" />
    <line x1="55" y1="85" x2="55" y2="120" stroke="#c9c0b5" strokeWidth="1.5" />
    <line x1="70" y1="85" x2="74" y2="120" stroke="#c9c0b5" strokeWidth="1.5" />
    <path d="M20 88 Q30 60 55 55 Q80 60 90 88 Z" fill="#d9d0c5" />
    <path d="M30 80 Q42 55 55 52 Q68 55 80 80" fill="#c9c0b5" />
    <path d="M55 52 Q52 35 55 28 Q58 35 55 52" stroke="#c9c0b5" strokeWidth="2" fill="none" />
    <circle cx="55" cy="25" r="5" fill="#c9c0b5" />
    <circle cx="55" cy="19" r="4" fill="#c0b8ae" />
    <ellipse cx="55" cy="120" rx="28" ry="4" fill="#c9c0b5" />
    <circle cx="15" cy="40" r="2" fill="#d0c8bd" />
    <circle cx="95" cy="55" r="1.5" fill="#d0c8bd" />
    <circle cx="20" cy="110" r="1.5" fill="#d0c8bd" />
    <circle cx="90" cy="30" r="2.5" fill="#d0c8bd" />
  </svg>
);

function Header() {
  const [query, setQuery] = useState("");

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <a href="/" className={styles.logo} aria-label="Supermarket — go to homepage">
          Supermarket
        </a>

        <div className={styles.search} role="search">
          <span className={styles.searchIconWrap} aria-hidden="true">
            <IconSearch />
          </span>
          <input
            type="search"
            className={styles.searchInput}
            placeholder="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search products"
          />
          <button className={styles.searchCategoryBtn} type="button" aria-label="Filter by category">
            All Collections <IconChevronDown />
          </button>
        </div>

        <div className={styles.headerMeta} aria-label="Store hours">
          <span className={styles.metaLabel}>Monday - Friday:</span>
          <span className={styles.metaValue}>8:00 AM – 9:00 PM</span>
        </div>

        <div className={styles.headerMeta} aria-label="Customer support">
          <span className={styles.metaLabel}>Support 24/7:</span>
          <a href="tel:+120022241111" className={styles.metaPhone}>+12 002-224-111</a>
        </div>

        <button className={styles.iconBtn} aria-label="My account">
          <IconUser />
        </button>

        <button className={styles.dropdownBtn} aria-label="Language: English">
          <span className={styles.flag} aria-hidden="true">🇬🇧</span>
          English
          <IconChevronDown />
        </button>

        <button className={styles.dropdownBtn} aria-label="Currency: USD">
          <span className={styles.flag} aria-hidden="true">🇺🇸</span>
          USD
          <IconChevronDown />
        </button>

        <button className={styles.cartBtn} aria-label="My cart — 0 items, $0.00">
          <span className={styles.cartText}>
            <span className={styles.cartLabel}>My Cart:</span>
            <span className={styles.cartPrice}>$0.00</span>
          </span>
          <span className={styles.cartIconWrap} aria-hidden="true">
            <IconCart size={17} />
            <span className={styles.cartBadge}>0</span>
          </span>
        </button>
      </div>
    </header>
  );
}

const NAV_LINKS = [
  { label: "All Categories", icon: <IconGrid />, hasIcon: true },
  { label: "Products",       icon: <IconTag />,  hasIcon: true },
  { label: "Fruits",         icon: <IconTag />,  hasIcon: true },
  { label: "Nuts",           icon: <IconTag />,  hasIcon: true },
  { label: "Vegetables",     icon: <IconTag />,  hasIcon: true },
  { label: "Bakery",         icon: <IconBread />, hasIcon: true },
  { label: "Pages",          icon: <IconFile />, hasIcon: true },
];

function NavBar() {
  return (
    <nav className={styles.nav} aria-label="Primary navigation">
      <div className={styles.navInner}>
        <ul className={styles.navList} role="list">
          {NAV_LINKS.map(({ label, icon }) => (
            <li key={label}>
              <a href="#" className={styles.navLink}>
                <span className={styles.navLinkIcon} aria-hidden="true">{icon}</span>
                {label}
                <span className={styles.navChevron} aria-hidden="true"><IconChevronDown /></span>
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.navEmail}>
          <span className={styles.navEmailLabel}>Send Email:</span>
          <a href="mailto:contact@shop.com" className={styles.navEmailLink}>contact@shop.com</a>
        </div>
      </div>
    </nav>
  );
}

function ProductCard() {
  const [variant, setVariant] = useState("Choco");

  return (
    <article className={styles.productCard} aria-label="Featured product: Delicious Cookies Biscuits">
      <span className={styles.newBadge} aria-label="New product">New</span>

      <button className={`${styles.sliderBtn} ${styles.sliderBtnLeft}`} aria-label="Previous product">
        <IconArrowLeft />
      </button>
      <button className={`${styles.sliderBtn} ${styles.sliderBtnRight}`} aria-label="Next product">
        <IconArrowRight />
      </button>

      <div className={styles.productImgWrap}>
        <img
          src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=300&h=280&fit=crop&auto=format"
          alt="Stack of chocolate sandwich cookies"
          className={styles.productImg}
          loading="eager"
        />
      </div>

      <div className={styles.productDetails}>
        <h2 className={styles.productName}>Delicious Cookies Biscuits</h2>

        <div className={styles.stars} role="img" aria-label="2 out of 5 stars">
          {[1, 2, 3, 4, 5].map((n) => (
            <IconStar key={n} filled={n <= 2} />
          ))}
        </div>

        <div className={styles.priceRow}>
          <span className={styles.priceNow}>$210.00</span>
          <span className={styles.priceWas}>$250.00</span>
        </div>

        <div className={styles.selectWrap}>
          <select
            className={styles.variantSelect}
            value={variant}
            onChange={(e) => setVariant(e.target.value)}
            aria-label="Choose variant"
          >
            <option>Choco</option>
            <option>Vanilla</option>
            <option>Strawberry</option>
          </select>
          <span className={styles.selectChevron} aria-hidden="true">
            <IconChevronDown size={12} />
          </span>
        </div>

        <button className={styles.addToCartBtn} type="button">
          Add to Cart
          <IconCart size={15} />
        </button>
      </div>
    </article>
  );
}

function BestOfferCard() {
  return (
    <article className={styles.bestOfferCard} aria-label="Best offer — shop now">
      <img
        src="https://images.unsplash.com/photo-1452195100486-9cc805987862?w=600&h=420&fit=crop&auto=format"
        alt="Artisan cheese blocks with rosemary on a wooden board"
        className={styles.bestOfferImg}
        loading="eager"
      />
      <div className={styles.bestOfferOverlay} aria-hidden="true" />
      <div className={styles.bestOfferBody}>
        <h2 className={styles.bestOfferTitle}>Best Offer</h2>
        <button className={styles.showMoreBtn} type="button">
          Show more <IconChevronRight size={14} />
        </button>
      </div>
    </article>
  );
}

function SnackPromoCard() {
  return (
    <article className={styles.snackCard} aria-label="20% off all snacks">
      <div className={styles.snackContent}>
        <span className={styles.offBadge}>20% off</span>
        <h3 className={styles.snackTitle}>Get all snacks in your Pocket</h3>
        <button className={styles.showMoreBtnDark} type="button">
          Show more <IconChevronRight size={14} />
        </button>
      </div>
      <div className={styles.snackImgWrap} aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&h=200&fit=crop&auto=format"
          alt=""
          className={styles.snackImg}
          loading="eager"
        />
      </div>
    </article>
  );
}

function CashbackCard() {
  return (
    <article className={styles.cashbackCard} aria-label="Get 5% cash back on every order">
      <img
        src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&h=240&fit=crop&auto=format"
        alt="Colourful healthy salad bowl with grilled chicken"
        className={styles.cashbackImg}
        loading="eager"
      />
      <div className={styles.cashbackOverlay} aria-hidden="true" />
      <div className={styles.cashbackBody}>
        <span className={styles.cashbackBadge}>Get Cash back 5%</span>
        <h3 className={styles.cashbackTitle}>Get your earning back shop you needed</h3>
        <button className={styles.showMoreBtnDark} type="button">
          Show more <IconChevronRight size={14} />
        </button>
      </div>
    </article>
  );
}

const CATEGORIES = [
  { name: "Bakery",       count: 6, emoji: "🍞" },
  { name: "Dry-fruits",   count: 5, emoji: "🥜" },
  { name: "Vegetables",   count: 5, emoji: "🥦" },
  { name: "Fruits Juice", count: 7, emoji: "🧃" },
];

function CategoryStrip() {
  return (
    <section className={styles.catStrip} aria-label="Shop by category">
      <ul className={styles.catList} role="list">
        {CATEGORIES.map(({ name, count, emoji }) => (
          <li key={name} className={styles.catItem}>
            <a href="#" className={styles.catLink} aria-label={`${name} — ${count} products`}>
              <span className={styles.catIconCircle} aria-hidden="true">
                <span className={styles.catEmoji}>{emoji}</span>
              </span>
              <span className={styles.catText}>
                <span className={styles.catName}>{name}</span>
                <span className={styles.catCount}>Show more [{count}]</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function HeroSection() {
  return (
    <div className={styles.root}>
      <Header />
      <NavBar />

      <main className={styles.heroArea}>
        <div className={styles.watermarkLeft} aria-hidden="true">
          <WatermarkCupcake />
        </div>
        <div className={styles.watermarkRight} aria-hidden="true">
          <WatermarkCupcake flip />
        </div>

        <div className={styles.heroGrid}>
          <ProductCard />
          <BestOfferCard />
          <div className={styles.promoStack}>
            <SnackPromoCard />
            <CashbackCard />
          </div>
        </div>

        <CategoryStrip />
      </main>
    </div>
  );
}
