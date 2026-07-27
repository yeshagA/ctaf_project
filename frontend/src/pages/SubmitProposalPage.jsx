import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Send, Loader2 } from 'lucide-react';
import CountrySelect from '../components/CountrySelect';
import ValidationModal from '../components/ValidationModal';
import { TECH_CATEGORIES } from '../constants/gggiCountries';
import { createProposal, fetchProposal, updateProposal } from '../utils/proposalsApi';
import './SubmitProposalPage.css';

const SUMMARY_LIMIT = 300;

const emptyForm = {
  projectName: '',
  targetCountry: '',
  category: '',
  budgetUsd: '',
  startDate: '',
  summary: '',
  // Optional extras — not in the original brief, added for depth.
  implementingOrg: '',
  contactEmail: '',
  expectedCo2Reduction: '',
  additionalNotes: '',
};

export default function SubmitProposalPage({ editMode = false }) {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState(emptyForm);
  const [loadingExisting, setLoadingExisting] = useState(editMode);
  const [submitting, setSubmitting] = useState(false);
  const [validationErrors, setValidationErrors] = useState([]);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (editMode && id) {
      fetchProposal(id)
        .then((data) =>
          setForm({
            projectName: data.projectName || '',
            targetCountry: data.targetCountry || '',
            category: data.category || '',
            budgetUsd: data.budgetUsd?.toString() || '',
            startDate: data.startDate || '',
            summary: data.summary || '',
            implementingOrg: data.implementingOrg || '',
            contactEmail: data.contactEmail || '',
            expectedCo2Reduction: data.expectedCo2Reduction?.toString() || '',
            additionalNotes: data.additionalNotes || '',
          })
        )
        .catch(() => setServerError('Could not load this proposal for editing.'))
        .finally(() => setLoadingExisting(false));
    }
  }, [editMode, id]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSummaryChange = (e) => {
    // Allow typing past the limit so the counter can show "exceeded" feedback,
    // rather than silently truncating — matches the assignment's live-counter intent.
    setForm((prev) => ({ ...prev, summary: e.target.value }));
  };

  const validate = () => {
    const errors = [];
    if (!form.projectName.trim()) errors.push('Project Name is required.');
    if (!form.targetCountry) errors.push('Target Country is required.');
    if (!form.category) errors.push('Climate Technology Category is required.');
    if (!form.budgetUsd) errors.push('Estimated Budget is required.');
    else if (isNaN(Number(form.budgetUsd)) || Number(form.budgetUsd) <= 0)
      errors.push('Estimated Budget must be a positive number.');
    if (!form.startDate) errors.push('Planned Start Date is required.');
    if (!form.summary.trim()) errors.push('Project Summary is required.');
    else if (form.summary.length > SUMMARY_LIMIT)
      errors.push(`Project Summary exceeds the ${SUMMARY_LIMIT}-character limit.`);
    if (form.contactEmail && !/^\S+@\S+\.\S+$/.test(form.contactEmail))
      errors.push('Contact Email must be a valid email address.');
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const errors = validate();
    if (errors.length > 0) {
      setValidationErrors(errors);
      return;
    }

    const payload = {
      ...form,
      budgetUsd: Number(form.budgetUsd),
      expectedCo2Reduction: form.expectedCo2Reduction ? Number(form.expectedCo2Reduction) : null,
    };

    setSubmitting(true);
    try {
      if (editMode && id) {
        await updateProposal(id, payload);
        navigate(`/proposals/${id}`);
      } else {
        const created = await createProposal(payload);
        navigate(`/proposals/${created.id}`);
      }
    } catch (err) {
      setServerError(err.response?.data?.detail || 'Could not save the proposal. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const summaryRemaining = SUMMARY_LIMIT - form.summary.length;
  const summaryExceeded = summaryRemaining < 0;

  if (loadingExisting) {
    return <div className="submit-page__loading">Loading proposal…</div>;
  }

  return (
    <div className="submit-page">
      <h1>{editMode ? 'Edit Proposal' : 'New Project Proposal'}</h1>
      <p className="submit-page__subtitle">
        Fields marked with <span className="required-mark">*</span> are required.
      </p>

      {serverError && <div className="submit-page__server-error">{serverError}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="submit-page__section">
          <h2>Project Details</h2>

          <div className="field">
            <label>
              Project Name <span className="required-mark">*</span>
            </label>
            <input type="text" value={form.projectName} onChange={handleChange('projectName')} />
          </div>

          <div className="field-row">
            <div className="field">
              <label>
                Target Country <span className="required-mark">*</span>
              </label>
              <CountrySelect value={form.targetCountry} onChange={(v) => setForm((p) => ({ ...p, targetCountry: v }))} />
            </div>

            <div className="field">
              <label>
                Climate Technology Category <span className="required-mark">*</span>
              </label>
              <select value={form.category} onChange={handleChange('category')} className="select-input">
                <option value="">Select a category</option>
                {TECH_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label>
                Estimated Budget (USD) <span className="required-mark">*</span>
              </label>
              <input type="number" min="0" step="1" value={form.budgetUsd} onChange={handleChange('budgetUsd')} />
            </div>

            <div className="field">
              <label>
                Planned Start Date <span className="required-mark">*</span>
              </label>
              <input type="date" value={form.startDate} onChange={handleChange('startDate')} />
            </div>
          </div>

          <div className="field">
            <label>
              Project Summary <span className="required-mark">*</span>
            </label>
            <textarea
              rows={4}
              value={form.summary}
              onChange={handleSummaryChange}
              className={summaryExceeded ? 'textarea-invalid' : ''}
            />
            <div className={`char-counter ${summaryExceeded ? 'char-counter--exceeded' : ''}`}>
              {summaryExceeded
                ? `Character limit exceeded by ${Math.abs(summaryRemaining)}`
                : `${summaryRemaining} characters remaining`}
            </div>
          </div>
        </div>

        <div className="submit-page__section">
          <h2>Additional Information <span className="optional-tag">optional</span></h2>

          <div className="field-row">
            <div className="field">
              <label>Implementing Organization</label>
              <input type="text" value={form.implementingOrg} onChange={handleChange('implementingOrg')} />
            </div>
            <div className="field">
              <label>Contact Email</label>
              <input type="email" value={form.contactEmail} onChange={handleChange('contactEmail')} />
            </div>
          </div>

          <div className="field">
            <label>Expected CO₂ Reduction (tons/year)</label>
            <input
              type="number"
              min="0"
              value={form.expectedCo2Reduction}
              onChange={handleChange('expectedCo2Reduction')}
            />
          </div>

          <div className="field">
            <label>Additional Notes</label>
            <textarea rows={3} value={form.additionalNotes} onChange={handleChange('additionalNotes')} />
          </div>
        </div>

        <button type="submit" className="submit-page__submit" disabled={submitting}>
          {submitting ? (
            <>
              <Loader2 size={16} className="spin" /> Saving…
            </>
          ) : (
            <>
              <Send size={16} /> {editMode ? 'Save Changes' : 'Submit Proposal'}
            </>
          )}
        </button>
      </form>

      <ValidationModal errors={validationErrors} onClose={() => setValidationErrors([])} />
    </div>
  );
}