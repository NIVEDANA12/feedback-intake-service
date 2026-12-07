import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class InfrastructureStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const feedbackFunction = new lambda.Function(this, 'FeedbackFunction', {
  runtime: lambda.Runtime.NODEJS_24_X,
  handler: 'index.handler',
  code: lambda.Code.fromInline(`
    exports.handler = async (event) => {
      return {
        statusCode: 200,
        body: JSON.stringify({
          message: 'Feedback service is running!'
        })
      };
    };
  `),
});

const api = new apigateway.LambdaRestApi(this, 'FeedbackApi', {
  handler: feedbackFunction,
  restApiName: 'Feedback Intake API',
});
  }
}
