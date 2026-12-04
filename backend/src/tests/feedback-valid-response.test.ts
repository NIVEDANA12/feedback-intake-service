
import { describe, it } from "mocha";
import { expect } from "chai";

import {
  AIExtractionSchema,
  FeedbackRecordSchema,
} from "../schemas/feedback.schema.js";

describe("Valid AI response produces a conforming feedback record", () => {

  it("should accept valid AI-generated feedback", () => {

    const aiResponse = {
      category: "bug",
      sentiment: "negative",
      severity: "high",
      summary: "Login page crashes",
      suggestedAction: "Investigate the login error",
    };

    const result = AIExtractionSchema.safeParse(aiResponse);

    expect(result.success).to.equal(true);

  });

  it("should accept a complete valid feedback record", () => {

    const feedbackRecord = {
      id: "fb_01ABC123",
      submittedAt: "2026-12-04T10:00:00Z",
      category: "bug",
      sentiment: "negative",
      severity: "high",
      summary: "Login page crashes",
      suggestedAction: "Investigate the login error",
      status: "new",
    };

    const result = FeedbackRecordSchema.safeParse(feedbackRecord);

    expect(result.success).to.equal(true);

  });

});
