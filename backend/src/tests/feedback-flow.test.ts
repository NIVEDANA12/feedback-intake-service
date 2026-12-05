import { describe, it } from "mocha";
import { expect } from "chai";

import { extractFeedback } from "../services/ai-extraction.service.js";

import {
  saveFeedback,
  getFeedbackById,
} from "../store/feedback.store.js";

const mockClient = {
  chat: {
    completions: {
      create: async () => ({
        choices: [
          {
            message: {
              content: JSON.stringify({
                category: "bug",
                sentiment: "negative",
                severity: "high",
                summary: "Login page crashes",
                suggestedAction: "Investigate the login error",
              }),
            },
          },
        ],
      }),
    },
  },
};

const invalidMockClient = {
  chat: {
    completions: {
      create: async () => ({
        choices: [
          {
            message: {
              content: JSON.stringify({
                category: "wrong_category",
                sentiment: "negative",
                severity: "high",
                summary: "Login page crashes",
                suggestedAction: "Investigate the login error",
              }),
            },
          },
        ],
      }),
    },
  },
};

describe("Feedback flow", () => {
it("should extract valid AI response and save feedback in the store", async () => {

  // 1. Call AI extraction using mock Groq client
  const aiResult = await extractFeedback(
    "Login page crashes",
    mockClient as any
  );

  // 2. Create a complete feedback record
  const feedbackRecord = {
    id: "fb_test1234",
    submittedAt: new Date().toISOString(),
    ...aiResult,
    status: "new" as const,
  };

  // 3. Save feedback in the Map
  saveFeedback(feedbackRecord);

  // 4. Retrieve feedback from the Map
  const savedFeedback = getFeedbackById("fb_test1234");

  // 5. Verify it was saved successfully
  expect(savedFeedback).to.deep.equal(feedbackRecord);

});
});

describe("Feedback flow", () => {
it("should reject invalid AI response and not save feedback", async () => {

  let error: Error | undefined;

  try {
    await extractFeedback(
      "Login page crashes",
      invalidMockClient as any
    );
  } catch (err) {
    error = err as Error;
  }

  expect(error).to.be.instanceOf(Error);

  expect(error?.message).to.equal(
    "AI response does not satisfy the extraction contract"
  );

});

});
