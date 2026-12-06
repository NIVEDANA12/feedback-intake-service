import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FeedbackService } from '../../services/feedback.service';
import { Feedback as FeedbackRecord } from '../../models/feedback.model';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  imports: [FormsModule],
  selector: 'app-feedback',
  styleUrl: './feedback.css',
  templateUrl: './feedback.html',
})
export class Feedback {
  feedbackText = '';
  submittedFeedback: FeedbackRecord | null = null;
  successMessage = '';
  errorMessage = '';
  isSubmitting = false;

  constructor(private feedbackService: FeedbackService,
      private cdr: ChangeDetectorRef
  ) {}

  clearForm(): void {
    this.feedbackText = '';
    this.successMessage = '';
    this.errorMessage = '';
    this.submittedFeedback = null;
  }

  submitFeedback(): void {
    if (!this.feedbackText.trim()) {
      this.errorMessage = 'Please enter your feedback.';
      return;
    }

    this.isSubmitting = true;
    this.successMessage = '';
    this.errorMessage = '';
    this.submittedFeedback = null;

    this.feedbackService.submitFeedback(this.feedbackText.trim()).subscribe({
      next: (response) => {
        this.submittedFeedback = response;
        this.successMessage = 'Feedback submitted successfully!';
        this.feedbackText = '';
        this.isSubmitting = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Feedback submission failed:', error);
        this.errorMessage = 'Unable to submit feedback. Please try again.';
        this.isSubmitting = false;
      },
    });
  }
}