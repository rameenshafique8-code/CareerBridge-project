const validateJob = (req, res, next) => {
  const {
    title,
    company,
    location,
    type,
    description,
    requirements,
    deadline
  } = req.body;

  const errors = [];

  if (!title || !title.trim()) {
    errors.push("Job title is required");
  }

  if (!company || !company.trim()) {
    errors.push("Company name is required");
  }

  if (!location || !location.trim()) {
    errors.push("Location is required");
  }

  if (!["Job", "Internship"].includes(type)) {
    errors.push("Type must be Job or Internship");
  }

  if (!description || !description.trim()) {
    errors.push("Description is required");
  }

  if (!requirements || !requirements.trim()) {
    errors.push("Requirements are required");
  }

  if (!deadline || isNaN(Date.parse(deadline))) {
    errors.push("A valid application deadline is required");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors
    });
  }

  next();
};

export default validateJob;