# Feedback Intake Service – Infrastructure

## Overview

This directory contains the AWS infrastructure definition for the Feedback Intake Service, written in TypeScript using AWS CDK.

The example defines a simple serverless architecture using:

- **AWS API Gateway:** Provides an HTTP API endpoint.
- **AWS Lambda:** Handles incoming API requests and returns a response.

API Gateway forwards requests to the Lambda function.

## Architecture

Client
  |
  v
API Gateway
  |
  v
AWS Lambda
  |
  v
JSON Response


## Prerequisites

- Node.js
- npm

## Setup

Navigate to the infrastructure directory and install dependencies:

npm install


## Useful Commands

| Command | Description |
|---|---|
| `npm run build` | Compile and type-check the TypeScript project |
| `npm test` | Run infrastructure unit tests |
| `npx cdk synth` | Generate the CloudFormation template |
| `npx cdk diff` | Compare the stack with deployed infrastructure |

## Testing

Run the infrastructure tests:

npm test


The tests verify that:

- An AWS Lambda function is defined with the expected runtime and handler.
- An API Gateway REST API is defined with the expected name.

## Deployment

The infrastructure has not been deployed to AWS. The CloudFormation template is generated locally using:

npx cdk synth

No AWS resources are created by running this command.

## Note 

he AWS infrastructure in this project is a basic proof of concept created using AWS CDK.

The Lambda function currently returns a simple JSON response to demonstrate the integration between API Gateway and Lambda.

It does not execute or integrate with the existing Express backend, Groq AI extraction service, or in-memory feedback store.