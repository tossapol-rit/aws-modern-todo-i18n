# ==========================================
# AWS Lambda Function - Backend API
# ==========================================

resource "aws_lambda_function" "api" {
  filename         = "${path.module}/lambda.zip"
  function_name    = "${var.project_name}-api"
  role             = aws_iam_role.lambda_role.arn
  handler          = "src/index.handler"
  runtime          = "nodejs20.x"
  timeout          = 30
  memory_size      = 256
  source_code_hash = filebase64sha256("${path.module}/lambda.zip")

  environment {
    variables = {
      TABLE_NAME = aws_dynamodb_table.todos.name
      NODE_ENV   = "production"
    }
  }

  tags = {
    Name = "${var.project_name}-lambda"
  }
}

# Permission: API Gateway เรียก Lambda ได้
resource "aws_lambda_permission" "api_gateway" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.api.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.http_api.execution_arn}/*/*"
}
