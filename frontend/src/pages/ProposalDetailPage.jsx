import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { Pencil, Trash2, ArrowLeft } from 'lucide-react';
import ConfirmModal from '../components/ConfirmModal';
import { flagFromCode, GGGI_COUNTRIES } from '../constants/gggiCountries';
import { fetchProposal, deleteProposal } from '../utils/proposalsApi';
import './ProposalDetailPage.css';

export default function ProposalDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [proposal, setProposal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchProposal(id)
      .then(setProposal)
      .catch(() => setError('Could not find this proposal.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteProposal(id);
      navigate('/proposals');
    } catch {
      setError('Could not delete this proposal. Please try again.');
      setShowDeleteConfirm(false);
      setDeleting(false);
    }
  };

  if (loading) return <div className="detail-page__loading">Loading…</div>;
  if (error) return <div className="detail-page__error">{error}</div>;
  if (!proposal) return null;

  const countryCode = GGGI_COUNTRIES.find((c) => c.name === proposal.targetCountry)?.code;

  return (
    <div className="detail-page">
      <Link to="/proposals" className="detail-page__back">
        <ArrowLeft size={15} /> Back to proposals
      </Link>

      <div className="detail-page__header">
        <div>
          <span className="detail-page__category-chip">{proposal.category}</span>
          <h1>{proposal.projectName}</h1>
          <div className="detail-page__country">
            <span>{flagFromCode(countryCode)}</span> {proposal.targetCountry}
          </div>
        </div>

        <div className="detail-page__actions">
          <Link to={`/proposals/${id}/edit`} className="detail-page__edit-btn">
            <Pencil size={15} /> Edit
          </Link>
          <button className="detail-page__delete-btn" onClick={() => setShowDeleteConfirm(true)}>
            <Trash2 size={15} /> Delete
          </button>
        </div>
      </div>

      <div className="detail-page__grid">
        <div className="detail-page__stat">
          <span className="detail-page__stat-label">Estimated Budget</span>
          <span className="detail-page__stat-value mono">
            ${Number(proposal.budgetUsd).toLocaleString()}
          </span>
        </div>
        <div className="detail-page__stat">
          <span className="detail-page__stat-label">Planned Start Date</span>
          <span className="detail-page__stat-value mono">{proposal.startDate}</span>
        </div>
        {proposal.expectedCo2Reduction && (
          <div className="detail-page__stat">
            <span className="detail-page__stat-label">Expected CO₂ Reduction</span>
            <span className="detail-page__stat-value mono">{proposal.expectedCo2Reduction} tons/yr</span>
          </div>
        )}
      </div>

      <div className="detail-page__section">
        <h2>Project Summary</h2>
        <p>{proposal.summary}</p>
      </div>

      {(proposal.implementingOrg || proposal.contactEmail) && (
        <div className="detail-page__section">
          <h2>Contact</h2>
          {proposal.implementingOrg && <p>Organization: {proposal.implementingOrg}</p>}
          {proposal.contactEmail && <p>Email: {proposal.contactEmail}</p>}
        </div>
      )}

      {proposal.additionalNotes && (
        <div className="detail-page__section">
          <h2>Additional Notes</h2>
          <p>{proposal.additionalNotes}</p>
        </div>
      )}

      {showDeleteConfirm && (
        <ConfirmModal
          title="Delete this proposal?"
          message={`"${proposal.projectName}" will be permanently removed. This can't be undone.`}
          confirmLabel={deleting ? 'Deleting…' : 'Delete'}
          danger
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteConfirm(false)}
        />
      )}
    </div>
  );
}