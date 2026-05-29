# ==========================================
# DynamoDB Table - เก็บข้อมูล Todo Items
# ใช้ PAY_PER_REQUEST เพื่อประหยัดค่าใช้จ่าย (Free Tier)
# ==========================================

resource "aws_dynamodb_table" "todos" {
  name         = "${var.project_name}-todos"
  billing_mode = "PAY_PER_REQUEST"
  hash_key     = "id"

  attribute {
    name = "id"
    type = "S"
  }

  tags = {
    Name = "${var.project_name}-todos-table"
  }
}
