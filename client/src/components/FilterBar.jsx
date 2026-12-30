// Dropdown controls to filter the bug list by status and priority
function FilterBar({ filters, onFilterChange, onClearFilters }) {
  const hasActiveFilters = Boolean(filters.status || filters.priority);

  return (
    <section className="card filter-bar" aria-label="Filter bugs">
      <div className="filter-group">
        <label htmlFor="filter-status">Status</label>
        <select
          id="filter-status"
          name="status"
          value={filters.status}
          onChange={(e) => onFilterChange("status", e.target.value)}
        >
          <option value="">All</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-priority">Priority</label>
        <select
          id="filter-priority"
          name="priority"
          value={filters.priority}
          onChange={(e) => onFilterChange("priority", e.target.value)}
        >
          <option value="">All</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          className="btn btn-secondary btn-clear"
          onClick={onClearFilters}
        >
          Clear Filters
        </button>
      )}
    </section>
  );
}

export default FilterBar;
