interface StatusBadgeProps {
  status: string;
}

const STATUS_LABELS: Record<string, string> = {
  submitted: "Submitted",
  under_review: "Under Review",
  approved: "Approved",
  denied: "Denied",
  closed: "Closed",
};

function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={`badge ${status}`}>
      {STATUS_LABELS[status] || status}
    </span>
  );
}

export default StatusBadge;
