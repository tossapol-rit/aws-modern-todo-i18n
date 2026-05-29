# ==========================================
# ตัวแปรสำหรับ Terraform Configuration
# ==========================================

variable "aws_region" {
  description = "AWS Region สำหรับ deploy ทรัพยากรทั้งหมด"
  type        = string
  default     = "ap-southeast-1"
}

variable "project_name" {
  description = "ชื่อโปรเจค (ใช้ตั้งชื่อทรัพยากรต่างๆ)"
  type        = string
  default     = "aws-modern-todo-i18n"
}

variable "environment" {
  description = "ชื่อ environment (production, staging, dev)"
  type        = string
  default     = "production"
}
