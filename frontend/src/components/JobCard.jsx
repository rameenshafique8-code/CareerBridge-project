function JobCard({ job, onEdit, onDelete }) {
  return (
    <article className="job-card">
      <span className="job-type">{job.type}</span>

      <h3>{job.title}</h3>

      <p><strong>Company:</strong> {job.company}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p className="job-description">{job.description}</p>
      <p><strong>Requirements:</strong> {job.requirements}</p>

      <p>
        <strong>Deadline:</strong>{" "}
        {new Date(job.deadline).toLocaleDateString()}
      </p>

      <p><strong>Status:</strong> {job.status}</p>

      <div className="job-actions">
        <button
          type="button"
          className="edit-button"
          onClick={() => onEdit(job)}
        >
          Edit
        </button>

        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(job._id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default JobCard;