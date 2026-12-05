
import "dotenv/config";

import { extractFeedback } from "./services/ai-extraction.service.js";

// Application entry point
async function main(): Promise<void> {
  console.log("Starting Feedback Intake Service...");

  // Check Groq AI configuration
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is not configured");
  }

  console.log("OpenAI configuration loaded successfully.");

  // Temporary feedback for Step 4 AI integration testing
  const feedbackText =
    "The application crashes whenever I upload my profile picture.";

  try {
    console.log("\nSubmitting feedback to Groq...");

    const extractedFeedback = await extractFeedback(feedbackText);

    console.log("\nAI extraction completed successfully.");
    console.log("Extracted feedback:");

    console.log(
      JSON.stringify(extractedFeedback, null, 2)
    );

  } catch (error) {
    console.error("\nFeedback extraction failed:", error);
    process.exitCode = 1;
  }
}

main().catch((error: unknown) => {
  console.error("Application startup failed:", error);
  process.exitCode = 1;
});
