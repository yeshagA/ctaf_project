import { Link, Navigate } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, FileSpreadsheet } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './LandingPage.css';

export default function LandingPage() {
  const { isAuthenticated, loading } = useAuth();

  // Already signed in? Skip straight to the dashboard.
  if (!loading && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="landing">
      <section className="landing__hero">
        <span className="landing__eyebrow mono">INT_CTL015_E1 · CTAF Proposal Portal</span>
        <h1 className="landing__title">
          Submit and track climate technology
          <br />
          proposals across GGGI member countries.
        </h1>
        <p className="landing__subtitle">
          A structured intake system for the Climate Technology Accelerator Fund — from first
          submission through review.
        </p>

        <div className="landing__cta-row">
          <Link to="/signup" className="landing__cta-primary">
            Create an account <ArrowRight size={16} />
          </Link>
          <Link to="/login" className="landing__cta-secondary">
            Log in
          </Link>
        </div>
      </section>

      <section className="landing__features">
        <div className="landing__feature">
          <div className="landing__feature-icon">
            <FileSpreadsheet size={20} />
          </div>
          <h3>Structured intake</h3>
          <p>Country, technology category, budget, and timeline captured in one consistent form.</p>
        </div>
        <div className="landing__feature">
          <div className="landing__feature-icon">
            <Leaf size={20} />
          </div>
          <h3>52 member countries</h3>
          <p>Every GGGI member country available, organized for fast lookup.</p>
        </div>
        <div className="landing__feature">
          <div className="landing__feature-icon">
            <ShieldCheck size={20} />
          </div>
          <h3>Reviewed access</h3>
          <p>Sign in required to submit, track status, and manage proposals.</p>
        </div>
      </section>
    </div>
  );
}