import express from "express";

import {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob
} from "../controllers/jobController.js";

import validateJob from "../middleware/validateJob.js";

const router = express.Router();

router.post("/", validateJob, createJob);

router.get("/", getAllJobs);

router.get("/:id", getJobById);

router.put("/:id", validateJob, updateJob);

router.delete("/:id", deleteJob);

export default router;