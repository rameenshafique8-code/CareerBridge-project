import JobCard from "./JobCard";

function JobList({
  jobs,
  loading,
  error,
  onEdit,
  onDelete,
  onRefresh
}) {
  return (
    <section className="jobs-section">
      <div className="section-heading">
        <div>
          <h2>Available Jobs & Internships</h2>
          <p className="section-description">
            Explore and manage the latest opportunities.
          </p>
        </div>

        <button
          type="button"
          className="refresh-button"
          onClick={onRefresh}
          disabled={loading}
        >
          {loading ? "Loading..." : "Refresh Jobs"}
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {loading && (
        <p className="info-message">Loading opportunities...</p>
      )}

      {!loading && !error && jobs.length === 0 && (
        <p className="info-message">
          No opportunities available currently. Add the first one above.
        </p>
      )}

      {!loading && jobs.length > 0 && (
        <div className="jobs-container">
          {jobs.map((job) => (
            <JobCard
              key={job._id}
              job={job}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default JobList;