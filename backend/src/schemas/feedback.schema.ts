import { z } from "zod";

export const FeedbackCategorySchema = z.enum([
  "bug",
  "feature_request",
  "praise",
  "other",
]);

// Allowed customer sentiments
export const FeedbackSentimentSchema = z.enum([
  "positive",
  "neutral",
  "negative",
]);

// Allowed severity levels
export const FeedbackSeveritySchema = z.enum([
  "low",
  "medium",
  "high",
]);

// Feedback processing status
export const FeedbackStatusSchema = z.enum([
  "new",
  "triaged",
  "resolved",
]);

// Complete feedback record contract
export const FeedbackRecordSchema = z.object({
  id: z.string().regex(/^fb_[a-zA-Z0-9]+$/),

  submittedAt: z.iso.datetime(),

  category: FeedbackCategorySchema,

  sentiment: FeedbackSentimentSchema,

  severity: FeedbackSeveritySchema,

  summary: z.string().min(1).max(200),

  suggestedAction: z.string().min(1).max(300),

  status: FeedbackStatusSchema,
});

// TypeScript type inferred directly from Zod
export type FeedbackRecord = z.infer<
  typeof FeedbackRecordSchema
>;

// AI is responsible only for these fields.
// ID, timestamp and status are controlled by our application.
export const AIExtractionSchema = z.object({
  category: FeedbackCategorySchema,
  sentiment: FeedbackSentimentSchema,
  severity: FeedbackSeveritySchema,
  summary: z.string().min(1).max(200),
  suggestedAction: z.string().min(1).max(300),
});

export type AIExtraction = z.infer<
  typeof AIExtractionSchema
>;