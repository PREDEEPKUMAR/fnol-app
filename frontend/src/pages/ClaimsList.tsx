import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getClaims } from "../api";
import type { Claim } from "../api";
import StatusBadge from "../components/StatusBadge";

function ClaimsList() {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [total, setTotal] = useState(0);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getClaims(statusFilter || undefined)
      .then((res) => {
        setClaims(res.data.claims);
        setTotal(res.data.total);
      })
      .finally(() => setLoading(false));
  }, [statusFilter]);

  return (
    <div className="container">
      <div className="page-header">
        <h1>All Claims</h1>
        <p>{total} total claims</p>
      </div>

      <div className="filter-bar">
        <label>Filter by status:</label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="submitted">Submitted</option>
          <option value="under_review">Under Review</option>
          <option value="approved">Approved</option>
          <option value="denied">Denied</option>
          <option value="closed">Closed</option>
        </select>
        <Link to="/submit" className="btn btn-primary btn-sm">
          + New Claim
        </Link>
      </div>

      <div className="card">
        {loading ? (
          <div className="empty-state">Loading...</div>
        ) : claims.length === 0 ? (
          <div className="empty-state">
            <h3>No claims found</h3>
            <p>
              {statusFilter
                ? "No claims match the selected filter."
                : "Submit your first claim to get started."}
            </p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Policy #</th>
                  <th>Claimant</th>
                  <th>Loss Type</th>
                  <th>Date of Loss</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {claims.map((claim) => (
                  <tr key={claim.id}>
                    <td>
                      <Link to={`/claims/${claim.id}`} className="claim-link">
                        #{claim.id}
                      </Link>
                    </td>
                    <td>{claim.policy_number}</td>
                    <td>{claim.claimant_name}</td>
                    <td style={{ textTransform: "capitalize" }}>
                      {claim.loss_type}
                    </td>
                    <td>{claim.date_of_loss}</td>
                    <td>{claim.location || "—"}</td>
                    <td>
                      <StatusBadge status={claim.status} />
                    </td>
                    <td>
                      {new Date(claim.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ClaimsList;
