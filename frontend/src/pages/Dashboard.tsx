import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getClaims, getDashboardStats } from "../api";
import type { Claim, DashboardStats } from "../api";
import StatusBadge from "../components/StatusBadge";

function Dashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentClaims, setRecentClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDashboardStats(), getClaims()])
      .then(([statsRes, claimsRes]) => {
        setStats(statsRes.data);
        setRecentClaims(claimsRes.data.claims.slice(0, 5));
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of all insurance claims</p>
      </div>

      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value">{stats.total_claims}</div>
            <div className="stat-label">Total Claims</div>
          </div>
          <div className="stat-card submitted">
            <div className="stat-value">{stats.submitted}</div>
            <div className="stat-label">Submitted</div>
          </div>
          <div className="stat-card under-review">
            <div className="stat-value">{stats.under_review}</div>
            <div className="stat-label">Under Review</div>
          </div>
          <div className="stat-card approved">
            <div className="stat-value">{stats.approved}</div>
            <div className="stat-label">Approved</div>
          </div>
          <div className="stat-card denied">
            <div className="stat-value">{stats.denied}</div>
            <div className="stat-label">Denied</div>
          </div>
        </div>
      )}

      <div className="card">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          <h2>Recent Claims</h2>
          <Link to="/claims" className="btn btn-outline btn-sm">
            View All
          </Link>
        </div>

        {recentClaims.length === 0 ? (
          <div className="empty-state">
            <h3>No claims yet</h3>
            <p>
              <Link to="/submit" className="claim-link">
                Submit your first claim
              </Link>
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
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentClaims.map((claim) => (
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
                    <td>
                      <StatusBadge status={claim.status} />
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

export default Dashboard;
