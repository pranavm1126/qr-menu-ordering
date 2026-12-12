import { useMemo, useRef, useState } from 'react';
import {
  Clock,
  QrCode,
  Search,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  DIETARY_FILTERS,
  MENU_ITEMS,
  RESTAURANT_INFO,
} from './data/menuData';
import DishCard from './components/DishCard';
import DishModal from './components/DishModal';
import MenuQrModal from './components/MenuQrModal';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [dietaryFilter, setDietaryFilter] = useState('all');
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].id);

  const [selectedDish, setSelectedDish] = useState(null);
  const [isQrOpen, setIsQrOpen] = useState(false);

  const sectionRefs = useRef({});

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesFilter = dietaryFilter === 'all' || item.tags.includes(dietaryFilter);
      if (!matchesFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, dietaryFilter]);

  function jumpToCategory(categoryId) {
    setActiveCategory(categoryId);
    const el = sectionRefs.current[categoryId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="app-shell" style={{ paddingBottom: 48 }}>
      {/* Sticky Top Header */}
      <header className="top-header">
        <div className="container header-inner">
          <div className="brand-block">
            <div className="brand-mark" aria-hidden="true">
              S
            </div>
            <div style={{ minWidth: 0 }}>
              <h1 className="brand-title">{RESTAURANT_INFO.name}</h1>
              <p className="brand-subtitle">{RESTAURANT_INFO.tagline}</p>
            </div>
          </div>

          <div className="header-actions">
            <button
              type="button"
              className="table-pill"
              onClick={() => setIsQrOpen(true)}
              title="View shared menu QR code"
            >
              <QrCode size={15} color="var(--accent)" />
              <span>Menu QR</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        {/* Welcome Banner */}
        <section className="hero-card">
          <div>
            <div className="hero-eyebrow">
              <Sparkles size={13} />
              Digital Bistro Menu
            </div>
            <h2 className="hero-title">Fresh from our white-oak hearth</h2>
            <p className="hero-desc">
              Explore seasonal plates, dietary highlights, and craft drinks. Tap any dish to view full details and available options.
            </p>
          </div>

          <div className="hero-meta">
            <div className="hero-chip">
              <Clock size={14} color="#fcd34d" />
              <span>Prep 10–20m</span>
            </div>
            <div className="hero-chip">
              <UtensilsCrossed size={14} color="#fcd34d" />
              <span>All-Day Menu</span>
            </div>
          </div>
        </section>

        {/* Search & Dietary Filters */}
        <section className="controls-bar" aria-label="Search and filters">
          <div className="search-box">
            <Search size={17} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search burrata, salmon, vegan, truffle..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="filter-scroll">
            {DIETARY_FILTERS.map((f) => (
              <button
                type="button"
                key={f.id}
                className={`filter-chip ${dietaryFilter === f.id ? 'active' : ''}`}
                onClick={() => setDietaryFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </section>

        {/* Sticky Category Tabs */}
        <nav className="category-nav-wrap" aria-label="Menu categories">
          <div className="category-tabs">
            {CATEGORIES.map((cat) => (
              <button
                type="button"
                key={cat.id}
                className={`category-tab ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => jumpToCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </nav>

        {/* Menu Sections */}
        {filteredItems.length === 0 ? (
          <div className="empty-state">
            <div style={{ fontSize: 36, marginBottom: 8 }}>🍽️</div>
            <div style={{ fontWeight: 700, color: 'var(--ink)', marginBottom: 4 }}>
              No matching dishes found
            </div>
            <div style={{ fontSize: 13.5, marginBottom: 14 }}>
              Try clearing your search or switching dietary filters.
            </div>
            <button
              type="button"
              className="secondary-btn"
              onClick={() => {
                setSearchQuery('');
                setDietaryFilter('all');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          CATEGORIES.map((cat) => {
            const items = filteredItems.filter((m) => m.categoryId === cat.id);
            if (items.length === 0) return null;
            return (
              <section
                key={cat.id}
                ref={(el) => {
                  sectionRefs.current[cat.id] = el;
                }}
                className="menu-section"
              >
                <div className="section-header">
                  <div>
                    <h2 className="section-title">{cat.name}</h2>
                    <p className="section-subtitle">{cat.subtitle}</p>
                  </div>
                </div>

                <div className="menu-grid">
                  {items.map((item) => (
                    <DishCard
                      key={item.id}
                      item={item}
                      onOpenDish={setSelectedDish}
                    />
                  ))}
                </div>
              </section>
            );
          })
        )}
      </main>

      {/* Read-Only Dish Details & Universal QR Modal */}
      <DishModal item={selectedDish} onClose={() => setSelectedDish(null)} />
      <MenuQrModal isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} />
    </div>
  );
}
