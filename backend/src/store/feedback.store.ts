
import type { FeedbackRecord } from "../schemas/feedback.schema.js";

// In-memory storage for feedback records
const feedbackStore = new Map<string, FeedbackRecord>();

// Store a feedback record
export function saveFeedback(
  record: FeedbackRecord
): FeedbackRecord {
  feedbackStore.set(record.id, record);

  return record;
}

// Retrieve all feedback records
export function getAllFeedback(): FeedbackRecord[] {
  return Array.from(feedbackStore.values());
}

// Retrieve one feedback record using its ID
export function getFeedbackById(
  id: string
): FeedbackRecord | undefined {
  return feedbackStore.get(id);
}


export function updateFeedbackStatus(
  id: string,
  status: FeedbackRecord["status"]
): FeedbackRecord | undefined {

  const record = feedbackStore.get(id);

  if (!record) {
    return undefined;
  }

  const updatedRecord: FeedbackRecord = {
    ...record,
    status,
  };

  feedbackStore.set(id, updatedRecord);

  return updatedRecord;
}

