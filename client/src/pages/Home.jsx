import { useCallback, useEffect, useState } from "react";
import { createBug, deleteBug, getBugs, updateBug } from "../api/bugApi.js";
import BugForm from "../components/BugForm.jsx";
import BugList from "../components/BugList.jsx";
import FilterBar from "../components/FilterBar.jsx";

// Read a user-friendly error message from an axios error object
const getErrorMessage = (err) => {
  return (
    err.response?.data?.message ||
    err.message ||
    "Something went wrong. Please try again."
  );
};

// Main page that coordinates the form, filters, and bug list
function Home() {
  const [bugs, setBugs] = useState([]);
  const [filters, setFilters] = useState({ status: "", priority: "" });
  const [editingBug, setEditingBug] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Load bugs from the backend using the current filters
  const fetchBugs = useCallback(async () => {
    setIsLoading(true);
    setError("");
    try {
      const data = await getBugs(filters);
      setBugs(data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  // Re-fetch bugs whenever the page loads or filters change
  useEffect(() => {
    fetchBugs();
  }, [fetchBugs]);

  // Handle creating a new bug or updating an existing one
  const handleSaveBug = async (bugData) => {
    setIsSubmitting(true);
    setError("");
    try {
      if (editingBug) {
        await updateBug(editingBug._id, bugData);
        setEditingBug(null);
      } else {
        await createBug(bugData);
      }
      await fetchBugs();
      return true;
    } catch (err) {
      setError(getErrorMessage(err));
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  // Start editing a selected bug and scroll up to the form
  const handleEditClick = (bug) => {
    setEditingBug(bug);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Ask for confirmation before deleting a bug
  const handleDeleteClick = async (bug) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${bug.title}"?`
    );
    if (!confirmed) return;

    setError("");
    try {
      await deleteBug(bug._id);
      if (editingBug?._id === bug._id) {
        setEditingBug(null);
      }
      await fetchBugs();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  // Update a single filter field (status or priority)
  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  // Reset both filters back to "All"
  const handleClearFilters = () => {
    setFilters({ status: "", priority: "" });
  };

  return (
    <main className="container">
      <header className="page-header">
        <h1>Bug Tracker</h1>
        <p>Track, filter, and resolve project bugs in one place.</p>
      </header>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="error-close"
            onClick={() => setError("")}
            aria-label="Dismiss error"
          >
            x
          </button>
        </div>
      )}

      <BugForm
        editingBug={editingBug}
        onSave={handleSaveBug}
        onCancel={() => setEditingBug(null)}
        isSubmitting={isSubmitting}
      />

      <FilterBar
        filters={filters}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
      />

      <section aria-live="polite">
        <div className="list-header">
          <h2>Reported Bugs</h2>
          {!isLoading && (
            <span className="bug-count">
              {bugs.length} {bugs.length === 1 ? "bug" : "bugs"}
            </span>
          )}
        </div>

        {isLoading ? (
          <p className="loading-text">Loading bugs...</p>
        ) : (
          <BugList
            bugs={bugs}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        )}
      </section>
    </main>
  );
}

export default Home;
