import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getClaim, updateClaimStatus, deleteClaim } from "../api";
import type { Claim } from "../api";
import StatusBadge from "../components/StatusBadge";

function ClaimDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [claim, setClaim] = useState<Claim | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    if (!id) return;
    getClaim(Number(id))
      .then((res) => setClaim(res.data))
      .catch(() => setError("Claim not found"))
      .finally(() => setLoading(false));
  }, [id]);

  const handleStatusChange = async (newStatus: string) => {
    if (!claim) return;
    try {
      const res = await updateClaimStatus(claim.id, newStatus);
      setClaim(res.data);
      setSuccessMsg(`Status updated to ${newStatus.replace("_", " ")}`);
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch {
      setError("Failed to update status");
    }
  };

  const handleDelete = async () => {
    if (!claim || !confirm("Are you sure you want to delete this claim?"))
      return;
    try {
      await deleteClaim(claim.id);
      navigate("/claims");
    } catch {
      setError("Failed to delete claim");
    }
  };

  if (loading) return <div className="container">Loading...</div>;
  if (error && !claim)
    return (
      <div className="container">
        <div className="alert alert-error">{error}</div>
        <Link to="/claims" className="btn btn-outline">
          Back to Claims
        </Link>
      </div>
    );
  if (!claim) return null;

  return (
    <div className="container">
      <div className="page-header">
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <h1>Claim #{claim.id}</h1>
          <StatusBadge status={claim.status} />
        </div>
        <p>
          Submitted on {new Date(claim.created_at).toLocaleDateString()} at{" "}
          {new Date(claim.created_at).toLocaleTimeString()}
        </p>
      </div>

      {successMsg && <div className="alert alert-success">{successMsg}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <div className="claim-detail">
          <div className="detail-item">
            <span className="detail-label">Policy Number</span>
            <span className="detail-value">{claim.policy_number}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Claimant Name</span>
            <span className="detail-value">{claim.claimant_name}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Email</span>
            <span className="detail-value">{claim.contact_email}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Phone</span>
            <span className="detail-value">{claim.contact_phone}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Date of Loss</span>
            <span className="detail-value">{claim.date_of_loss}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Type of Loss</span>
            <span className="detail-value" style={{ textTransform: "capitalize" }}>
              {claim.loss_type}
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Location</span>
            <span className="detail-value">
              {claim.location || "Not specified"}
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Last Updated</span>
            <span className="detail-value">
              {new Date(claim.updated_at).toLocaleString()}
            </span>
          </div>
          <div className="detail-item full-width">
            <span className="detail-label">Description</span>
            <span className="detail-value">{claim.description}</span>
          </div>
        </div>

        <div className="actions-bar">
          <span style={{ fontWeight: 600, marginRight: "0.5rem" }}>
            Update Status:
          </span>
          {["submitted", "under_review", "approved", "denied", "closed"]
            .filter((s) => s !== claim.status)
            .map((s) => (
              <button
                key={s}
                className="btn btn-outline btn-sm"
                onClick={() => handleStatusChange(s)}
              >
                {s.replace("_", " ")}
              </button>
            ))}

          <div style={{ marginLeft: "auto" }}>
            <button
              className="btn btn-danger btn-sm"
              onClick={handleDelete}
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      <div style={{ marginTop: "1rem" }}>
        <Link to="/claims" className="btn btn-outline">
          &larr; Back to Claims
        </Link>
      </div>
    </div>
  );
}

export default ClaimDetail;
