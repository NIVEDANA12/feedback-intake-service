import { Component, OnInit, ChangeDetectorRef  } from '@angular/core';
import { FeedbackService } from '../../services/feedback.service';
import { Feedback } from '../../models/feedback.model';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  imports: [],
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  feedbacks: Feedback[] = [];

  errorMessage = '';
  updatingFeedbackId: string | null = null;
statusSuccessMessage = '';

  constructor(private feedbackService: FeedbackService,
      private router: Router,
        private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
  console.log('Dashboard ngOnInit called');

  this.loadFeedback();
}

  loadFeedback(): void {
  this.feedbackService.getAllFeedback().subscribe({
    next: (data) => {
      this.feedbacks = data;
      this.errorMessage = '';
        this.cdr.markForCheck();
    },
    error: (error) => {
      console.error('Error fetching feedback:', error);
      this.errorMessage = 'Unable to load feedback records.';
    },
  });
}

  get totalRecords(): number {
    return this.feedbacks.length;
  }

  getStatusCount(status: Feedback['status']): number {
    return this.feedbacks.filter(
      (feedback) => feedback.status === status
    ).length;
  }

updateStatus(id: string, status: Feedback['status']): void {
  this.updatingFeedbackId = id;
  this.statusSuccessMessage = '';
  this.errorMessage = '';

  this.feedbackService
    .updateFeedbackStatus(id, status)
    .pipe(
      finalize(() => {
        this.updatingFeedbackId = null;
        this.cdr.markForCheck();
      })
    )
    .subscribe({
      next: (updatedFeedback) => {
        this.feedbacks = this.feedbacks.map((feedback) =>
          feedback.id === id ? updatedFeedback : feedback
        );

        this.statusSuccessMessage = 'Feedback status updated successfully!';
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error updating feedback status:', error);
        this.errorMessage = 'Unable to update feedback status.';
        this.cdr.markForCheck();
      },
    });
}
}