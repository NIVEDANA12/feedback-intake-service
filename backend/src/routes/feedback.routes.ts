
import { Router } from "express";

import {
  submitFeedback,
  listFeedback,
  getFeedback,
  changeFeedbackStatus,
} from "../controllers/feedback.controller.js";

const router = Router();

// Submit new feedback
router.post("/", submitFeedback);

// Get all feedback records
router.get("/", listFeedback);

// Get one feedback record
router.get("/:id", getFeedback);

// Update feedback status
router.patch("/:id/status", changeFeedbackStatus);

export default router;
