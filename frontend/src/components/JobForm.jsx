function JobForm({
  form,
  editingId,
  submitting,
  onChange,
  onSubmit,
  onCancel
}) {
  return (
    <section className="form-section">
      <h2>
        {editingId ? "Update Job or Internship" : "Post a Job or Internship"}
      </h2>

      <p className="section-description">
        Fill in the details below to manage an opportunity.
      </p>

      <form onSubmit={onSubmit} className="job-form">
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="title">Job Title</label>
            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g. Frontend Developer"
              value={form.title}
              onChange={onChange}
              required
              minLength={2}
            />
          </div>

          <div className="form-group">
            <label htmlFor="company">Company Name</label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Enter company name"
              value={form.company}
              onChange={onChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              name="location"
              type="text"
              placeholder="e.g. Lahore"
              value={form.location}
              onChange={onChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="type">Opportunity Type</label>
            <select
              id="type"
              name="type"
              value={form.type}
              onChange={onChange}
              required
            >
              <option value="Job">Job</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="deadline">Application Deadline</label>
            <input
              id="deadline"
              name="deadline"
              type="date"
              value={form.deadline}
              onChange={onChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            placeholder="Write opportunity details..."
            value={form.description}
            onChange={onChange}
            required
            rows="4"
          />
        </div>

        <div className="form-group">
          <label htmlFor="requirements">Requirements</label>
          <textarea
            id="requirements"
            name="requirements"
            placeholder="Write required skills and qualifications..."
            value={form.requirements}
            onChange={onChange}
            required
            rows="4"
          />
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="primary-button"
            disabled={submitting}
          >
            {submitting
              ? "Please wait..."
              : editingId
                ? "Update Opportunity"
                : "Add Opportunity"}
          </button>

          {editingId && (
            <button
              type="button"
              className="cancel-button"
              onClick={onCancel}
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default JobForm;