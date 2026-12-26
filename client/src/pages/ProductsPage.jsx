import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import ProductCard from '../components/common/ProductCard';
import { api } from '../services/api';
import './Pages.css';

const PAGE_SIZE = 24;

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ total: 0, totalPages: 1, totalCatalog: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = { page, limit: PAGE_SIZE, sort };
    if (selectedCategory !== 'All') params.category = selectedCategory;
    if (search.trim()) params.search = search.trim();

    api
      .getProducts(params)
      .then((res) => {
        setProducts(res.data || []);
        if (res.categories) setCategories(res.categories);
        setMeta({
          total: res.total ?? 0,
          totalPages: res.totalPages ?? 1,
          totalCatalog: res.totalCatalog ?? res.total ?? 0,
        });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [selectedCategory, search, sort, page]);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setPage(1);
  };

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  const handleSortChange = (e) => {
    setSort(e.target.value);
    setPage(1);
  };

  const goToPage = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 220, behavior: 'smooth' });
  };

  const startItem = meta.total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const endItem = Math.min(page * PAGE_SIZE, meta.total);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <h1>Shop Our Products</h1>
          <p>
            Browse all {meta.totalCatalog || 472} Green Global Landscape
            products — designer FRP &amp; GRC planters, drip irrigation
            fittings, hydroponic systems, and plant growing media.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-toolbar">
            <div className="filter-pills">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="toolbar-controls">
              <div className="search-box">
                <Search size={17} />
                <input
                  type="search"
                  placeholder="Search 472+ products..."
                  value={search}
                  onChange={handleSearchChange}
                />
              </div>
              <select
                className="sort-select"
                value={sort}
                onChange={handleSortChange}
                aria-label="Sort products"
              >
                <option value="newest">Sort: Featured / Latest</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="name_asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          <div className="catalog-count-bar">
            <span>
              Showing <strong>{startItem}–{endItem}</strong> of{' '}
              <strong>{meta.total}</strong> products
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
            </span>
          </div>

          {loading ? (
            <div className="grid-3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="skeleton-card" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <h3>No products matched your search</h3>
              <p>Try clearing your filter or searching for another item.</p>
            </div>
          ) : (
            <>
              <div className="grid-3">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {meta.totalPages > 1 && (
                <div className="pagination-bar">
                  <button
                    type="button"
                    className="btn btn-outline pagination-btn"
                    disabled={page <= 1}
                    onClick={() => goToPage(page - 1)}
                  >
                    <ChevronLeft size={16} /> Previous
                  </button>

                  <span className="pagination-info">
                    Page <strong>{page}</strong> of{' '}
                    <strong>{meta.totalPages}</strong>
                  </span>

                  <button
                    type="button"
                    className="btn btn-outline pagination-btn"
                    disabled={page >= meta.totalPages}
                    onClick={() => goToPage(page + 1)}
                  >
                    Next <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
