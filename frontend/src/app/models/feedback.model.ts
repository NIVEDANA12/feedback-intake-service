export interface Feedback {
  id: string;
  submittedAt: string;
  category: 'bug' | 'feature_request' | 'praise' | 'other';
  sentiment: 'positive' | 'neutral' | 'negative';
  severity: 'low' | 'medium' | 'high';
  summary: string;
  suggestedAction: string;
  status: 'new' | 'triaged' | 'resolved';
}