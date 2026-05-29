# 🚀 AWS Modern Todo App (i18n)

<div align="center">

![Architecture](https://img.shields.io/badge/Architecture-Serverless-orange?style=for-the-badge)
![AWS](https://img.shields.io/badge/AWS-Cloud-FF9900?style=for-the-badge&logo=amazon-aws)
![Terraform](https://img.shields.io/badge/IaC-Terraform-7B42BC?style=for-the-badge&logo=terraform)
![React](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react)

**Full-Stack Serverless Todo Application with Multilingual Support (Thai/English)**

แอปพลิเคชัน Todo แบบ Full-Stack Serverless พร้อมรองรับหลายภาษา (ไทย/อังกฤษ)

</div>

---

## 📋 สารบัญ / Table of Contents

- [สถาปัตยกรรม / Architecture](#-สถาปัตยกรรม--architecture)
- [เทคโนโลยีที่ใช้ / Tech Stack](#-เทคโนโลยีที่ใช้--tech-stack)
- [โครงสร้างโปรเจค / Project Structure](#-โครงสร้างโปรเจค--project-structure)
- [การตั้งค่า / Setup](#-การตั้งค่า--setup)
- [การ Deploy / Deployment](#-การ-deploy--deployment)
- [การลบทรัพยากร / Destroy](#-การลบทรัพยากร--destroy)
- [ค่าใช้จ่าย / Cost](#-ค่าใช้จ่าย--cost)

---

## 🏗️ สถาปัตยกรรม / Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         ผู้ใช้งาน / User                          │
└────────────────────────────────┬────────────────────────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │    CloudFront (CDN)     │
                    │    HTTPS + Caching      │
                    └────────────┬────────────┘
                                 │
              ┌──────────────────┼──────────────────┐
              │                                     │
   ┌──────────▼──────────┐             ┌───────────▼───────────┐
   │   S3 Bucket (OAC)   │             │   API Gateway (HTTP)  │
   │   Static Frontend   │             │   REST API Endpoint   │
   │   React + Tailwind  │             └───────────┬───────────┘
   └─────────────────────┘                         │
                                        ┌──────────▼──────────┐
                                        │   Lambda Function   │
                                        │   Node.js 20.x      │
                                        └──────────┬──────────┘
                                                   │
                                        ┌──────────▼──────────┐
                                        │   DynamoDB Table    │
                                        │   Pay-per-Request   │
                                        └─────────────────────┘
```

---

## 🛠️ เทคโนโลยีที่ใช้ / Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, Tailwind CSS, i18next, Vite |
| **Backend** | Node.js 20.x, AWS Lambda |
| **API** | AWS API Gateway (HTTP API v2) |
| **Database** | Amazon DynamoDB (On-Demand) |
| **CDN** | Amazon CloudFront (OAC + Price Class 100) |
| **Storage** | Amazon S3 (Private Bucket) |
| **IaC** | Terraform >= 1.5 |
| **CI/CD** | GitHub Actions (Manual Dispatch) |

---

## 📁 โครงสร้างโปรเจค / Project Structure

```
aws-modern-todo-i18n/
├── frontend/                    # React Frontend Application
│   ├── src/
│   │   ├── components/          # UI Components
│   │   │   ├── TodoInput.jsx    # ช่องเพิ่มรายการ
│   │   │   ├── TodoItem.jsx     # แต่ละรายการ (พร้อม Animation)
│   │   │   ├── TodoList.jsx     # รายการทั้งหมด
│   │   │   ├── FilterTabs.jsx   # ตัวกรอง (ทั้งหมด/ยังไม่เสร็จ/เสร็จแล้ว)
│   │   │   └── LanguageSwitcher.jsx  # ปุ่มเปลี่ยนภาษา
│   │   ├── i18n/                # ไฟล์แปลภาษา
│   │   │   ├── index.js
│   │   │   ├── th.json          # ภาษาไทย
│   │   │   └── en.json          # ภาษาอังกฤษ
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
├── backend/                     # Lambda Backend
│   ├── src/
│   │   └── index.mjs           # Lambda Handler (CRUD)
│   └── package.json
├── terraform/                   # Infrastructure as Code
│   ├── provider.tf             # AWS Provider Config
│   ├── variables.tf            # ตัวแปร
│   ├── s3.tf                   # S3 Bucket (Private)
│   ├── cloudfront.tf           # CloudFront + OAC
│   ├── lambda.tf               # Lambda Function
│   ├── apigateway.tf           # HTTP API Gateway
│   ├── dynamodb.tf             # DynamoDB Table
│   ├── iam.tf                  # IAM Roles & Policies
│   └── outputs.tf              # Output Values
├── .github/
│   └── workflows/
│       └── deploy.yml          # CI/CD Pipeline
└── README.md
```

---

## ⚙️ การตั้งค่า / Setup

### ข้อกำหนดเบื้องต้น / Prerequisites

- บัญชี AWS พร้อม Access Key
- GitHub Repository นี้

### ขั้นตอนที่ 1: ตั้งค่า GitHub Secrets

ไปที่ Repository → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

เพิ่ม Secrets ต่อไปนี้:

| Secret Name | Description |
|-------------|-------------|
| `AWS_ACCESS_KEY_ID` | AWS Access Key ID ของคุณ |
| `AWS_SECRET_ACCESS_KEY` | AWS Secret Access Key ของคุณ |

> ⚠️ **ข้อควรระวัง**: ใช้ IAM User ที่มีสิทธิ์จำกัดเฉพาะ Services ที่จำเป็น (S3, CloudFront, Lambda, API Gateway, DynamoDB, IAM)

### ขั้นตอนที่ 2: ตรวจสอบ Region

Region ตั้งค่าเริ่มต้นเป็น `ap-southeast-1` (Singapore) สามารถเปลี่ยนได้ที่ `terraform/variables.tf`

---

## 🚀 การ Deploy / Deployment

### วิธี Deploy อัตโนมัติผ่าน GitHub Actions:

1. ไปที่แท็บ **Actions** ใน GitHub Repository
2. เลือก workflow **"🚀 Deploy / 🗑️ Destroy - AWS Modern Todo"**
3. คลิก **"Run workflow"**
4. เลือก Action: **`deploy`**
5. คลิก **"Run workflow"** (ปุ่มสีเขียว)

### ระบบจะทำขั้นตอนต่อไปนี้อัตโนมัติ:

1. ✅ ติดตั้ง Backend dependencies + สร้าง Lambda ZIP
2. ✅ Terraform Init → Plan → Apply (สร้าง AWS Resources)
3. ✅ Build Frontend (Inject API URL จาก Terraform Output)
4. ✅ Upload Frontend ไปยัง S3
5. ✅ Invalidate CloudFront Cache
6. ✅ แสดง URL ของเว็บไซต์

> 🕐 ใช้เวลาประมาณ 3-5 นาที

---

## 🗑️ การลบทรัพยากร / Destroy

### เพื่อลบ AWS Resources ทั้งหมด (หยุดค่าใช้จ่าย):

1. ไปที่แท็บ **Actions**
2. เลือก workflow **"🚀 Deploy / 🗑️ Destroy - AWS Modern Todo"**
3. คลิก **"Run workflow"**
4. เลือก Action: **`destroy`**
5. คลิก **"Run workflow"**

> ⚡ ระบบจะลบ S3, CloudFront, Lambda, API Gateway, DynamoDB และ IAM Roles ทั้งหมด

---

## 💰 ค่าใช้จ่าย / Cost

โปรเจคนี้ออกแบบให้ประหยัดที่สุด โดยใช้ทรัพยากรที่อยู่ในขอบเขต AWS Free Tier:

| Service | Free Tier |
|---------|-----------|
| **Lambda** | 1M requests/เดือน ฟรี |
| **API Gateway** | 1M requests/เดือน ฟรี (12 เดือนแรก) |
| **DynamoDB** | 25GB storage + 25 WCU/RCU ฟรี |
| **S3** | 5GB storage ฟรี (12 เดือนแรก) |
| **CloudFront** | 1TB transfer/เดือน ฟรี (12 เดือนแรก) |

> 💡 **แนะนำ**: ใช้ Destroy workflow เมื่อไม่ใช้งาน เพื่อให้มั่นใจว่าค่าใช้จ่ายเป็น $0

---

## 🌐 คุณสมบัติ / Features

- ✨ **Futuristic Glassmorphism UI** - ดีไซน์โมเดิร์นระดับพรีเมียม
- 🌏 **i18n (ไทย/อังกฤษ)** - สลับภาษาได้ทันทีด้วยปุ่มเดียว
- 📱 **Responsive Design** - ใช้งานได้ทั้งมือถือและเดสก์ท็อป
- ⚡ **Serverless** - ไม่ต้องจัดการ Server, Scale อัตโนมัติ
- 🔒 **Secure** - S3 Private + OAC, HTTPS เท่านั้น
- 🎯 **Zero-Cost Destroy** - ลบทุกอย่างด้วยคลิกเดียว

---

## 📝 API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/todos` | ดึงรายการทั้งหมด |
| `POST` | `/todos` | เพิ่มรายการใหม่ |
| `PATCH` | `/todos/{id}` | สลับสถานะ completed |
| `DELETE` | `/todos/{id}` | ลบรายการ |

### ตัวอย่าง Request Body (POST):
```json
{
  "task": "เรียนรู้ AWS Serverless"
}
```

### ตัวอย่าง Response:
```json
{
  "id": "uuid-v4-string",
  "task": "เรียนรู้ AWS Serverless",
  "completed": false,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

---

## 📄 License

MIT License - ใช้งานได้อย่างอิสระ

---

<div align="center">

**สร้างด้วย ❤️ โดยใช้ AWS Serverless + React + Terraform**

</div>
