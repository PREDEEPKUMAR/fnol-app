import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createClaim } from "../api";
import type { ClaimCreate } from "../api";

const INITIAL_FORM: ClaimCreate = {
  policy_number: "",
  claimant_name: "",
  contact_email: "",
  contact_phone: "",
  date_of_loss: "",
  loss_type: "auto",
  description: "",
  location: "",
};

function SubmitClaim() {
  const navigate = useNavigate();
  const [form, setForm] = useState<ClaimCreate>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await createClaim(form);
      navigate(`/claims/${res.data.id}`);
    } catch {
      setError("Failed to submit claim. Please check all fields and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h1>Submit New Claim</h1>
        <p>File a First Notice of Loss</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="policy_number">Policy Number</label>
              <input
                id="policy_number"
                name="policy_number"
                value={form.policy_number}
                onChange={handleChange}
                placeholder="e.g. POL-2024-001"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="claimant_name">Claimant Name</label>
              <input
                id="claimant_name"
                name="claimant_name"
                value={form.claimant_name}
                onChange={handleChange}
                placeholder="Full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact_email">Email</label>
              <input
                id="contact_email"
                name="contact_email"
                type="email"
                value={form.contact_email}
                onChange={handleChange}
                placeholder="email@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact_phone">Phone</label>
              <input
                id="contact_phone"
                name="contact_phone"
                type="tel"
                value={form.contact_phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="date_of_loss">Date of Loss</label>
              <input
                id="date_of_loss"
                name="date_of_loss"
                type="date"
                value={form.date_of_loss}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="loss_type">Type of Loss</label>
              <select
                id="loss_type"
                name="loss_type"
                value={form.loss_type}
                onChange={handleChange}
              >
                <option value="auto">Auto</option>
                <option value="property">Property</option>
                <option value="liability">Liability</option>
                <option value="health">Health</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="location">Location of Incident</label>
              <input
                id="location"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Address or description"
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="description">Description of Loss</label>
              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Provide a detailed description of what happened..."
                required
              />
            </div>
          </div>

          <div className="actions-bar">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit Claim"}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default SubmitClaim;
