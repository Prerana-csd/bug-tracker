import { useEffect, useState } from "react";

// Default values for a new bug
const INITIAL_FORM = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Open",
};

// Reusable form component for both adding a new bug and editing an existing one
function BugForm({ editingBug, onSave, onCancel, isSubmitting }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [validationError, setValidationError] = useState("");

  // Fill the form when editing a bug, or reset it when adding a new bug
  useEffect(() => {
    if (editingBug) {
      setFormData({
        title: editingBug.title || "",
        description: editingBug.description || "",
        priority: editingBug.priority || "Medium",
        status: editingBug.status || "Open",
      });
    } else {
      setFormData(INITIAL_FORM);
    }
    setValidationError("");
  }, [editingBug]);

  // Update form state whenever an input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear the validation message once the user edits the title
    if (name === "title" && validationError) {
      setValidationError("");
    }
  };

  // Validate fields before sending data to the API
  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedTitle = formData.title.trim();
    if (!trimmedTitle) {
      setValidationError("Title is required.");
      return;
    }
    if (trimmedTitle.length > 100) {
      setValidationError("Title cannot be more than 100 characters.");
      return;
    }

    const success = await onSave({
      title: trimmedTitle,
      description: formData.description.trim(),
      priority: formData.priority,
      status: formData.status,
    });

    // Reset the form only after a successful save
    if (success && !editingBug) {
      setFormData(INITIAL_FORM);
    }
  };

  return (
    <section className="card form-card">
      <h2>{editingBug ? "Edit Bug" : "Add New Bug"}</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="title">
            Title <span className="required">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
            maxLength={100}
            placeholder="e.g. Login button does not work"
            value={formData.title}
            onChange={handleChange}
          />
          {validationError && (
            <p className="field-error" role="alert">
              {validationError}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            rows="3"
            placeholder="Describe what happened and how to reproduce it"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="priority">Priority</label>
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting
              ? "Saving..."
              : editingBug
                ? "Update Bug"
                : "Add Bug"}
          </button>

          {editingBug && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default BugForm;
