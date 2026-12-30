// Turn values like "In Progress" into CSS class names like "in-progress"
const toBadgeClass = (value = "") => value.toLowerCase().replace(/\s+/g, "-");

// Format createdAt timestamp into a short readable date
const formatDate = (dateString) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// Displays a single bug card with badges and Edit/Delete actions
function BugItem({ bug, onEdit, onDelete }) {
  return (
    <article className="card bug-item">
      <div className="bug-header">
        <h3 className="bug-title">{bug.title}</h3>
        <div className="badges">
          <span className={`badge badge-priority-${toBadgeClass(bug.priority)}`}>
            {bug.priority}
          </span>
          <span className={`badge badge-status-${toBadgeClass(bug.status)}`}>
            {bug.status}
          </span>
        </div>
      </div>

      {bug.description ? (
        <p className="bug-description">{bug.description}</p>
      ) : (
        <p className="bug-description muted">No description provided.</p>
      )}

      <div className="bug-footer">
        <span className="bug-date">
          {bug.createdAt ? `Reported: ${formatDate(bug.createdAt)}` : ""}
        </span>
        <div className="bug-actions">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onEdit(bug)}
          >
            Edit
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onDelete(bug)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

export default BugItem;
