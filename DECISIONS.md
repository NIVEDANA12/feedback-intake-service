# Technical Decisions

## 1. Angular for Frontend

**Decision:** Use Angular with TypeScript.

**Reason:** I chose Angular because I had previous project experience working with it. This helped me develop the feedback submission form and dashboard within the assessment time.

## 2. Node.js and Express for Backend

**Decision:** Use Node.js with Express and TypeScript.

**Reason:** I had previous project experience with Node.js, which helped me implement REST APIs, integrate the AI service, and manage feedback records efficiently.

## 3. Groq for AI Integration

**Decision:** Use the Groq API for AI-powered feedback extraction.

**Reason:** Initially, I explored using the OpenAI API for structured feedback extraction. However, accessing the API required credits. I then explored Groq as an alternative and selected it because it allowed me to continue implementing and testing the AI extraction functionality.

## 4. Zod for Schema Validation

**Decision:** Use Zod to define and validate feedback schemas.

**Reason:** AI-generated responses may be incomplete or invalid. Zod ensures that extracted information satisfies the expected contract before a feedback record is stored.

## 5. In-Memory Map for Storage

**Decision:** Use a JavaScript Map as the feedback store.

**Reason:** An in-memory Map provides a simple way to store and retrieve feedback records without introducing database setup. This was suitable for the assessment scope.

**Trade-off:** Records are lost when the backend process restarts.

## 6. Mocha and Chai for Backend Testing

**Decision:** Use Mocha and Chai for backend tests.

**Reason:** I had previous project experience using Mocha and Chai, so I chose them to implement backend tests efficiently. They provide a straightforward way to test schema validation, AI extraction behaviour, and feedback storage. Mocking the AI client also allows tests to run without depending on actual AI responses.

## 7. AWS CDK for Infrastructure as Code

**Decision:** Use AWS CDK with TypeScript to define an illustrative API Gateway and Lambda architecture.

**Reason:** CDK allows infrastructure to be defined using TypeScript and synthesized into a CloudFormation template. This demonstrates the Infrastructure as Code approach without requiring deployment.

**Trade-off:** The current Lambda function is a demonstration and is not connected to the existing Express backend or Groq service.