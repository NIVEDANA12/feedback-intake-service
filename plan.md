1. Objective
The objective of this project is to build a small AI-powered Feedback Intake Service.

Users can submit freeform feedback through an Angular application. The backend uses an AI model to extract structured information from the feedback, validates the response using Zod, stores valid feedback records, and exposes them through REST APIs.

The application also provides a dashboard to view feedback records and summary statistics.

2. Technology Stack
Layer	                          Technology
Frontend	                      Angular
Backend	                          Node.js + Express
Programming Language	          TypeScript
AI Integration	                  Groq API
Validation	                      Zod
Testing	                          Mocha and Chai for Backend and Jest for infrastructure test
Storage	                          In-memory Map

3. Scope
In Scope
•	Develop an Angular application to submit feedback.
•	Create REST APIs using Node.js and Express.
•	Integrate an AI model to extract structured feedback.
•	Define a FeedbackRecord schema using Zod.
•	Validate AI-generated content before storing records.
•	Generate unique IDs and timestamps in the backend.
•	Store valid feedback records using an in-memory Map.
•	Provide APIs to submit feedback, list feedback and retrieve an individual record.
•	Build a dashboard to display feedback and aggregate statistics.
•	Write automated tests for valid and invalid AI responses.
•	Define AWS infrastructure using AWS CDK without deploying it.

Out of Scope
•	Authentication and authorization.
•	Persistent database integration.
•	Actual AWS deployment.
•	CI/CD pipeline.
•	Containerization.
•	Advanced UI design and styling.
•	Extensive automated test coverage.


4. Acceptance Criteria
```gherkin
Feature: Feedback Submission

  Scenario: Valid feedback submission produces a conforming record
    Given valid feedback text is provided
    And the AI model returns valid structured content
    When the user submits the feedback
    Then the backend should validate the AI response using Zod
    And generate a unique feedback ID
    And generate a submission timestamp
    And assign the default status as "new"
    And create a valid FeedbackRecord
    And store the record in memory
    And return the created feedback record successfully

  Scenario: AI returns invalid structured content
    Given valid feedback text is provided
    And the AI model returns structured content that does not satisfy the Zod schema
    When the user submits the feedback
    Then the backend should reject the invalid AI response
    And should not store an invalid feedback record
    And return an appropriate error response
    And the Angular application should display a meaningful error message
    And preserve the original feedback text so the user can retry
```

5. Risks and Considerations
•	The AI model may return invalid or incomplete structured content.
•	AI responses may take longer than expected.
•	Invalid user input should be rejected at the API boundary.
•	In-memory storage does not provide permanent data persistence.
•	API credentials must be stored securely and never exposed in the frontend.


The invalid AI response scenario will be implemented using Test-Driven Development (TDD).
The corresponding automated test will be written and committed before implementing the validation and rejection behaviour.
The tests will map directly to the acceptance scenarios defined in this plan.
