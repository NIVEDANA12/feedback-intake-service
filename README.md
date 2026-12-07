# Feedback Intake Service

## Overview

The Feedback Intake Service is a full-stack application that accepts user feedback, uses AI to extract structured information, and displays the processed feedback in an Angular dashboard.

The application helps organize feedback by category, sentiment, severity, and status.

## Key Features

- Submit feedback through an Angular form.
- Use Groq AI to extract structured information from feedback.
- Validate extracted data using Zod schemas.
- Store feedback records in an in-memory store.
- View all submitted feedback on a dashboard.
- Update feedback status (`new`, `triaged`, or `resolved`).
- Test backend APIs and infrastructure definitions.

## Technology Stack

- **Frontend:** Angular, TypeScript
- **Backend:** Node.js, Express, TypeScript
- **AI Integration:** Groq
- **Validation:** Zod
- **Testing:** Mocha and Chai (backend), Jest (infrastructure)
- **Infrastructure as Code:** AWS CDK with TypeScript

## Infrastructure

AWS CDK defines an illustrative serverless architecture using:

API Gateway

AWS Lambda

The infrastructure is synthesized into a CloudFormation template but has not been deployed to AWS. The example Lambda is not connected to the existing Express backend.

## Steps to Run the Application

### Prerequisites

Make sure the following are installed:

- Node.js and npm
- Angular CLI
- Git

### 1. Clone the Repository

git clone <your-repository-url>
cd FeedbackIntakeApplication

### 2. Run the Backend

Open a terminal:

cd backend
npm install

Create a `.env` file inside the backend directory and configure your Groq API key:

GROQ_API_KEY=your_groq_api_key


Start the backend:

npm run dev

The backend runs at:

`http://localhost:3000`

Run test :

npm test

### 3. Run the Frontend

Open another terminal:

cd frontend
npm install
npm start

Open the Angular application in your browser at:

`http://localhost:4200`

### 4. Use the Application

- Navigate to the Feedback page to submit feedback.
- The backend processes the feedback using Groq AI.
- Structured feedback is stored in the in-memory store.
- Navigate to the Dashboard to view submitted feedback.
- Update feedback status to `triaged` or `resolved`.

**Note:** Keep the backend running while using the frontend. Since feedback is stored in memory, records are lost when the backend restarts.