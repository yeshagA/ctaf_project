import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SlidersHorizontal, Search, X, Plus } from 'lucide-react';
import CountrySelect from '../components/CountrySelect';
import { TECH_CATEGORIES, flagFromCode, GGGI_COUNTRIES } from '../constants/gggiCountries';
import { fetchProposals } from '../utils/proposalsApi';
import './ProposalListPage.css';

const emptyFilters = {
  search: '',
  country: '',
  category: '',
  minBudget: '',
  maxBudget: '',
  startAfter: '',
  startBefore: '',
};

export default function ProposalListPage() {
  const navigate = useNavigate();
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [filters, setFilters] = useState(emptyFilters);

  const load = () => {
    setLoading(true);
    setError('');
    fetchProposals(filters)
      .then(setProposals)
      .catch(() => setError('Could not load proposals. Is the backend running?'))
      .finally(() => setLoading(false));
  };

  // Reload whenever filters change (basic debounce-free — fine at this scale).
  useEffect(() => {
    const timer = setTimeout(load, 250);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters]);

  const activeFilterCount = useMemo(
    () => Object.values(filters).filter((v) => v !== '').length,
    [filters]
  );

  const countryCode = (name) => GGGI_COUNTRIES.find((c) => c.name === name)?.code;

  return (
    <div className="list-page">
      <div className="list-page__header">
        <div>
          <h1>Proposals</h1>
          <p className="list-page__subtitle">
            {loading ? 'Loading…' : `${proposals.length} proposal${proposals.length === 1 ? '' : 's'}`}
          </p>
        </div>
        <Link to="/proposals/new" className="list-page__new-btn">
          <Plus size={16} /> New Submission
        </Link>
      </div>

      <div className="list-page__search-row">
        <div className="list-page__search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search by project name…"
            value={filters.search}
            onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
          />
        </div>
        <button
          className={`list-page__filter-toggle ${showAdvanced ? 'list-page__filter-toggle--active' : ''}`}
          onClick={() => setShowAdvanced((s) => !s)}
        >
          <SlidersHorizontal size={15} />
          Advanced Filters
          {activeFilterCount > 0 && <span className="list-page__filter-badge">{activeFilterCount}</span>}
        </button>
      </div>

      {showAdvanced && (
        <div className="list-page__advanced">
          <div className="list-page__advanced-field">
            <label>Country</label>
            <CountrySelect
              value={filters.country}
              onChange={(v) => setFilters((f) => ({ ...f, country: v }))}
            />
          </div>

          <div className="list-page__advanced-field">
            <label>Technology Category</label>
            <select
              className="select-input"
              value={filters.category}
              onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
            >
              <option value="">All categories</option>
              {TECH_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="list-page__advanced-field">
            <label>Budget range (USD)</label>
            <div className="list-page__range-row">
              <input
                type="number"
                placeholder="Min"
                value={filters.minBudget}
                onChange={(e) => setFilters((f) => ({ ...f, minBudget: e.target.value }))}
              />
              <span>–</span>
              <input
                type="number"
                placeholder="Max"
                value={filters.maxBudget}
                onChange={(e) => setFilters((f) => ({ ...f, maxBudget: e.target.value }))}
              />
            </div>
          </div>

          <div className="list-page__advanced-field">
            <label>Start date range</label>
            <div className="list-page__range-row">
              <input
                type="date"
                value={filters.startAfter}
                onChange={(e) => setFilters((f) => ({ ...f, startAfter: e.target.value }))}
              />
              <span>–</span>
              <input
                type="date"
                value={filters.startBefore}
                onChange={(e) => setFilters((f) => ({ ...f, startBefore: e.target.value }))}
              />
            </div>
          </div>

          {activeFilterCount > 0 && (
            <button className="list-page__clear" onClick={() => setFilters(emptyFilters)}>
              <X size={14} /> Clear all filters
            </button>
          )}
        </div>
      )}

      {error && <div className="list-page__error">{error}</div>}

      {!loading && !error && proposals.length === 0 && (
        <div className="list-page__empty">
          No proposals match your filters yet.
          {activeFilterCount === 0 && (
            <>
              {' '}
              <Link to="/proposals/new">Submit the first one.</Link>
            </>
          )}
        </div>
      )}

      {!loading && proposals.length > 0 && (
        <div className="list-page__table-wrap">
          <table className="list-page__table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Country</th>
                <th>Category</th>
                <th>Budget (USD)</th>
                <th>Start Date</th>
              </tr>
            </thead>
            <tbody>
              {proposals.map((p) => (
                <tr key={p.id} onClick={() => navigate(`/proposals/${p.id}`)}>
                  <td className="list-page__project-name">{p.projectName}</td>
                  <td>
                    <span className="list-page__flag">{flagFromCode(countryCode(p.targetCountry))}</span>
                    {p.targetCountry}
                  </td>
                  <td>
                    <span className="list-page__category-chip">{p.category}</span>
                  </td>
                  <td className="mono">${Number(p.budgetUsd).toLocaleString()}</td>
                  <td className="mono">{p.startDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}