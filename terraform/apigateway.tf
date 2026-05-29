# ==========================================
# API Gateway (HTTP API v2) - Entry Point สำหรับ Backend
# ==========================================

resource "aws_apigatewayv2_api" "http_api" {
  name          = "${var.project_name}-api"
  protocol_type = "HTTP"

  cors_configuration {
    allow_origins = ["*"]
    allow_methods = ["GET", "POST", "PATCH", "DELETE", "OPTIONS"]
    allow_headers = ["Content-Type", "Authorization"]
    max_age       = 86400
  }

  tags = {
    Name = "${var.project_name}-http-api"
  }
}

# Integration: เชื่อม API Gateway กับ Lambda
resource "aws_apigatewayv2_integration" "lambda_integration" {
  api_id                 = aws_apigatewayv2_api.http_api.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.api.invoke_arn
  payload_format_version = "2.0"
}

# Route: GET /todos
resource "aws_apigatewayv2_route" "get_todos" {
  api_id    = aws_apigatewayv2_api.http_api.id
  route_key = "GET /todos"
  target    = "integrations/${aws_apigatewayv2_integration.lambda_integration.id}"
}

# Route: POST /todos
resource "aws_apigatewayv2_route" "post_todos" {
  api_id    = aws_apigatewayv2_api.http_api.id
  route_key = "POST /todos"
  target    = "integrations/${aws_apigatewayv2_integration.lambda_integration.id}"
}

# Route: PATCH /todos/{id}
resource "aws_apigatewayv2_route" "patch_todo" {
  api_id    = aws_apigatewayv2_api.http_api.id
  route_key = "PATCH /todos/{id}"
  target    = "integrations/${aws_apigatewayv2_integration.lambda_integration.id}"
}

# Route: DELETE /todos/{id}
resource "aws_apigatewayv2_route" "delete_todo" {
  api_id    = aws_apigatewayv2_api.http_api.id
  route_key = "DELETE /todos/{id}"
  target    = "integrations/${aws_apigatewayv2_integration.lambda_integration.id}"
}

# Stage: Auto Deploy
resource "aws_apigatewayv2_stage" "default" {
  api_id      = aws_apigatewayv2_api.http_api.id
  name        = "$default"
  auto_deploy = true

  tags = {
    Name = "${var.project_name}-api-stage"
  }
}
