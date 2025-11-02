import React, { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";

const API_URL = "https://fakestoreapi.com/products";

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(true);
  const [visibleCount, setVisibleCount] = useState(12);
  const [sortOption, setSortOption] = useState("recommended");
  const [isSortOpen, setIsSortOpen] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data || []);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load products.");
        setLoading(false);
      });
  }, []);

  const categories = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.category)));
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (q && !p.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [products, query]);

  const sorted = useMemo(() => {
    const copy = [...filtered];
    if (sortOption === "newest") {
      copy.sort((a, b) => b.id - a.id);
    } else if (sortOption === "popular") {
      copy.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    } else if (sortOption === "price-desc") {
      copy.sort((a, b) => b.price - a.price);
    } else if (sortOption === "price-asc") {
      copy.sort((a, b) => a.price - b.price);
    }
    return copy;
  }, [filtered, sortOption]);

  const visibleProducts = useMemo(() => sorted.slice(0, visibleCount), [sorted, visibleCount]);

  function clearFilters() {
    setQuery("");
    setVisibleCount(12);
  }

  return (
    <div className="app-root">
      <Header query={query} setQuery={setQuery} />

      <main>
        <section className="hero">
          <div className="container hero-inner">
            <h1 className="hero-title">DISCOVER OUR PRODUCTS</h1>
            <p className="hero-sub">
              Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus scelerisque.
              Dolor integer scelerisque nibh amet mi ut elementum dolor.
            </p>
          </div>
        </section>

        <div className="container results-bar">
          <div className="results-left">
            <div className="items-count"><strong>{sorted.length}</strong> ITEMS</div>
            <button className="toggle-filters" onClick={() => setShowFilters((s) => !s)}>
              {showFilters ? "< HIDE FILTER" : "> SHOW FILTER"}
            </button>
          </div>

          <div className="results-right">
            <div className="sort-wrapper">
              <button
                className="sort-button"
                onClick={() => setIsSortOpen((s) => !s)}
                aria-haspopup="true"
                aria-expanded={isSortOpen}
              >
                {sortOption === "recommended" ? "RECOMMENDED"
                 : sortOption === "newest" ? "NEWEST FIRST"
                 : sortOption === "popular" ? "POPULAR"
                 : sortOption === "price-desc" ? "PRICE : HIGH TO LOW"
                 : "PRICE : LOW TO HIGH"
                } <span className="chev">▾</span>
              </button>

              {isSortOpen && (
                <div className="sort-dropdown">
                  <div className={`sort-item ${sortOption === "recommended" ? "selected" : ""}`}
                    onClick={() => { setSortOption("recommended"); setIsSortOpen(false); }}>
                    <span className="check">{sortOption === "recommended" ? "✓" : ""}</span>
                    <span>RECOMMENDED</span>
                  </div>
                  <div className={`sort-item ${sortOption === "newest" ? "selected" : ""}`}
                    onClick={() => { setSortOption("newest"); setIsSortOpen(false); }}>
                    <span className="check">{sortOption === "newest" ? "✓" : ""}</span>
                    <span>NEWEST FIRST</span>
                  </div>
                  <div className={`sort-item ${sortOption === "popular" ? "selected" : ""}`}
                    onClick={() => { setSortOption("popular"); setIsSortOpen(false); }}>
                    <span className="check">{sortOption === "popular" ? "✓" : ""}</span>
                    <span>POPULAR</span>
                  </div>
                  <div className={`sort-item ${sortOption === "price-desc" ? "selected" : ""}`}
                    onClick={() => { setSortOption("price-desc"); setIsSortOpen(false); }}>
                    <span className="check">{sortOption === "price-desc" ? "✓" : ""}</span>
                    <span>PRICE : HIGH TO LOW</span>
                  </div>
                  <div className={`sort-item ${sortOption === "price-asc" ? "selected" : ""}`}
                    onClick={() => { setSortOption("price-asc"); setIsSortOpen(false); }}>
                    <span className="check">{sortOption === "price-asc" ? "✓" : ""}</span>
                    <span>PRICE : LOW TO HIGH</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={`container layout-wrapper ${showFilters ? "" : "no-sidebar"}`}>
          <div className={`layout ${showFilters ? "" : "no-sidebar"}`}>
            {showFilters && (
              <aside className="sidebar">
                <Filters onClear={clearFilters} categories={categories}/>
              </aside>
            )}

            <section className="main-content">
              {loading && <div className="status">Loading products…</div>}
              {error && <div className="status error">{error}</div>}

              {!loading && !error && (
                <>
                  <ProductGrid products={visibleProducts} />
                  {sorted.length === 0 && <div className="status">No products match filters.</div>}
                </>
              )}
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
