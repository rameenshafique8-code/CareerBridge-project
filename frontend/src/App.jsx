import { useEffect, useState } from "react";
import "./App.css";

import JobForm from "./components/JobForm";
import JobList from "./components/JobList";

const API_URL = "https://career-bridge-project.vercel.app/api/jobs";

const initialForm = {
  title: "",
  company: "",
  location: "",
  type: "Job",
  description: "",
  requirements: "",
  deadline: ""
};

function App() {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to load jobs");
      }

      setJobs(result.data || []);
    } catch (err) {
      setError(err.message || "Server connection failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setMessage("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    try {
      setSubmitting(true);

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Operation failed");
      }

      const wasEditing = Boolean(editingId);

      setForm(initialForm);
      setEditingId(null);

      setMessage(
        wasEditing
          ? "Job updated successfully!"
          : "Job added successfully!"
      );

      await fetchJobs();
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (job) => {
    setForm({
      title: job.title || "",
      company: job.company || "",
      location: job.location || "",
      type: job.type || "Job",
      description: job.description || "",
      requirements: job.requirements || "",
      deadline: job.deadline
        ? new Date(job.deadline).toISOString().slice(0, 10)
        : ""
    });

    setEditingId(job._id);
    setMessage("");
    setError("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this opportunity?"
    );

    if (!confirmed) return;

    try {
      setError("");
      setMessage("");

      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete job");
      }

      setMessage("Job deleted successfully!");

      if (editingId === id) {
        setForm(initialForm);
        setEditingId(null);
      }

      await fetchJobs();
    } catch (err) {
      setError(err.message || "Unable to delete job");
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>CareerBridge</h1>
        <p>Find Jobs and Internship Opportunities</p>
      </header>

      <main className="container">
        <JobForm
          form={form}
          editingId={editingId}
          submitting={submitting}
          onChange={handleChange}
          onSubmit={handleSubmit}
          onCancel={resetForm}
        />

        {message && (
          <p className="success-message">{message}</p>
        )}

        <JobList
          jobs={jobs}
          loading={loading}
          error={error}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onRefresh={fetchJobs}
        />
      </main>
    </div>
  );
}

export default App;
