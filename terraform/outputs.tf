# ==========================================
# Outputs - ค่าสำคัญหลัง deploy เสร็จ
# ==========================================

output "cloudfront_url" {
  description = "URL ของเว็บไซต์ (CloudFront)"
  value       = "https://${aws_cloudfront_distribution.frontend.domain_name}"
}

output "api_gateway_url" {
  description = "URL ของ API Gateway (Backend)"
  value       = aws_apigatewayv2_stage.default.invoke_url
}

output "s3_bucket_name" {
  description = "ชื่อ S3 Bucket สำหรับ Frontend"
  value       = aws_s3_bucket.frontend.bucket
}

output "cloudfront_distribution_id" {
  description = "CloudFront Distribution ID (สำหรับ invalidate cache)"
  value       = aws_cloudfront_distribution.frontend.id
}

output "dynamodb_table_name" {
  description = "ชื่อ DynamoDB Table"
  value       = aws_dynamodb_table.todos.name
}

output "lambda_function_name" {
  description = "ชื่อ Lambda Function"
  value       = aws_lambda_function.api.function_name
}
