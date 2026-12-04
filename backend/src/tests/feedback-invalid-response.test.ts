
import { describe, it } from "mocha";
import { expect } from "chai";

import {
  AIExtractionSchema,
} from "../schemas/feedback.schema.js";

describe("Invalid AI response is rejected", () => {

  it("should reject an invalid category returned by AI", () => {

    const aiResponse = {
      category: "wrong_category",
      sentiment: "negative",
      severity: "high",
      summary: "Login page crashes",
      suggestedAction: "Investigate the login error",
    };

    const result = AIExtractionSchema.safeParse(aiResponse);

    expect(result.success).to.equal(false);

  });

});
