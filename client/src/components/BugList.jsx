import BugItem from "./BugItem.jsx";

// Renders the list of bugs or an empty-state message when none match
function BugList({ bugs, onEdit, onDelete }) {
  if (bugs.length === 0) {
    return (
      <div className="card empty-state">
        <p>No bugs found. Add a new bug or change your filters.</p>
      </div>
    );
  }

  return (
    <div className="bug-list">
      {bugs.map((bug) => (
        <BugItem key={bug._id} bug={bug} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default BugList;
