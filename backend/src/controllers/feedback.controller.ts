
import type { Request, Response } from "express";
import { randomBytes } from "node:crypto";

import {
  FeedbackRecordSchema,
  type FeedbackRecord,
  FeedbackStatusSchema
} from "../schemas/feedback.schema.js";

import { extractFeedback } from "../services/ai-extraction.service.js";

import {
  saveFeedback,
  getAllFeedback,
  getFeedbackById,
  updateFeedbackStatus
} from "../store/feedback.store.js";

// POST /api/feedback
export async function submitFeedback(
  req: Request,
  res: Response
): Promise<void> {

  try {
    const { text } = req.body ?? {};

    // Validate user input
    if (
      typeof text !== "string" ||
      text.trim().length === 0 ||
      text.length > 5000
    ) {
      res.status(400).json({
        error: "Feedback text must be between 1 and 5000 characters.",
      });
      return;
    }

    // Extract structured feedback using Groq
    const extractedFeedback = await extractFeedback(text.trim());

    // Create complete feedback record
    const feedbackRecord: FeedbackRecord = {
      id: `fb_${randomBytes(4).toString("hex")}`,
      submittedAt: new Date().toISOString(),
      ...extractedFeedback,
      status: "new",
    };

    // Validate complete record
    const validationResult =
      FeedbackRecordSchema.safeParse(feedbackRecord);

    if (!validationResult.success) {
      res.status(500).json({
        error: "Generated feedback record failed validation.",
      });
      return;
    }

    // Store validated record
    saveFeedback(validationResult.data);

    res.status(201).json(validationResult.data);

  } catch (error) {
    console.error("Feedback submission failed:", error);

    res.status(502).json({
      error: "Unable to process feedback. Please try again.",
    });
  }
}

// GET /api/feedback
export function listFeedback(
  _req: Request,
  res: Response
): void {

  const records = getAllFeedback();

  res.status(200).json(records);
}

// GET /api/feedback/:id
export function getFeedback(
  req: Request,
  res: Response
): void {

  const record = getFeedbackById(req.params.id as string);

  if (!record) {
    res.status(404).json({
      error: "Feedback record not found.",
    });
    return;
  }

  res.status(200).json(record);
}


export function changeFeedbackStatus(
  req: Request,
  res: Response
): void {

  const id = req.params.id as string;
  const { status } = req.body ?? {};

  // Validate requested status
  const validationResult =
    FeedbackStatusSchema.safeParse(status);

  if (!validationResult.success) {
    res.status(400).json({
      error: "Invalid feedback status. Allowed values: new, triaged, resolved.",
    });
    return;
  }

  // Update feedback status
  const updatedRecord = updateFeedbackStatus(
    id,
    validationResult.data
  );

  if (!updatedRecord) {
    res.status(404).json({
      error: "Feedback record not found.",
    });
    return;
  }

  res.status(200).json(updatedRecord);
}

