import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ListChecks, DollarSign, Globe2, ArrowRight, Inbox } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { flagFromCode, GGGI_COUNTRIES } from '../constants/gggiCountries';
import { fetchProposals } from '../utils/proposalsApi';
import './DashboardPage.css';

export default function DashboardPage() {
  const { user } = useAuth();
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProposals()
      .then(setProposals)
      .catch(() => setProposals([]))
      .finally(() => setLoading(false));
  }, []);

  const totalBudget = proposals.reduce((sum, p) => sum + Number(p.budgetUsd || 0), 0);
  const countriesCovered = new Set(proposals.map((p) => p.targetCountry)).size;

  const recent = [...proposals]
    .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
    .slice(0, 5);

  const categoryCounts = proposals.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + 1;
    return acc;
  }, {});
  const maxCategoryCount = Math.max(1, ...Object.values(categoryCounts));

  return (
    <div className="dashboard-page">
      <h1>Welcome back{user?.name ? `, ${user.name.split(' ')[0]}` : ''}</h1>
      <p className="dashboard-page__subtitle">Here's the current state of the proposal pipeline.</p>

      <div className="dashboard-page__stats">
        <div className="dashboard-page__stat">
          <div className="dashboard-page__stat-icon">
            <ListChecks size={18} />
          </div>
          <div>
            <span className="dashboard-page__stat-value">{loading ? '—' : proposals.length}</span>
            <span className="dashboard-page__stat-label">Total Proposals</span>
          </div>
        </div>

        <div className="dashboard-page__stat">
          <div className="dashboard-page__stat-icon">
            <DollarSign size={18} />
          </div>
          <div>
            <span className="dashboard-page__stat-value mono">
              {loading ? '—' : `$${totalBudget.toLocaleString()}`}
            </span>
            <span className="dashboard-page__stat-label">Total Requested Budget</span>
          </div>
        </div>

        <div className="dashboard-page__stat">
          <div className="dashboard-page__stat-icon">
            <Globe2 size={18} />
          </div>
          <div>
            <span className="dashboard-page__stat-value">{loading ? '—' : countriesCovered}</span>
            <span className="dashboard-page__stat-label">Countries Covered</span>
          </div>
        </div>
      </div>

      <div className="dashboard-page__panels">
        <div className="dashboard-page__panel">
          <div className="dashboard-page__panel-header">
            <h2>Recent Proposals</h2>
            {proposals.length > 0 && (
              <Link to="/proposals" className="dashboard-page__panel-link">
                View all <ArrowRight size={13} />
              </Link>
            )}
          </div>

          {!loading && recent.length === 0 && (
            <div className="dashboard-page__empty">
              <Inbox size={22} />
              <p>No proposals submitted yet.</p>
            </div>
          )}

          {recent.length > 0 && (
            <ul className="dashboard-page__recent-list">
              {recent.map((p) => {
                const code = GGGI_COUNTRIES.find((c) => c.name === p.targetCountry)?.code;
                return (
                  <li key={p.id}>
                    <Link to={`/proposals/${p.id}`}>
                      <span className="dashboard-page__recent-flag">{flagFromCode(code)}</span>
                      <span className="dashboard-page__recent-name">{p.projectName}</span>
                      <span className="dashboard-page__recent-budget mono">
                        ${Number(p.budgetUsd).toLocaleString()}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="dashboard-page__panel">
          <div className="dashboard-page__panel-header">
            <h2>By Technology Category</h2>
          </div>

          {!loading && Object.keys(categoryCounts).length === 0 && (
            <div className="dashboard-page__empty">
              <Inbox size={22} />
              <p>Nothing to break down yet.</p>
            </div>
          )}

          {Object.keys(categoryCounts).length > 0 && (
            <div className="dashboard-page__category-bars">
              {Object.entries(categoryCounts)
                .sort((a, b) => b[1] - a[1])
                .map(([category, count]) => (
                  <div className="dashboard-page__category-row" key={category}>
                    <span className="dashboard-page__category-label">{category}</span>
                    <div className="dashboard-page__category-track">
                      <div
                        className="dashboard-page__category-fill"
                        style={{ width: `${(count / maxCategoryCount) * 100}%` }}
                      />
                    </div>
                    <span className="dashboard-page__category-count">{count}</span>
                  </div>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}