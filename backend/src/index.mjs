import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  ScanCommand,
  PutCommand,
  DeleteCommand,
  UpdateCommand,
} from '@aws-sdk/lib-dynamodb';
import { v4 as uuidv4 } from 'uuid';

const client = new DynamoDBClient({});
const dynamo = DynamoDBDocumentClient.from(client);
const TABLE_NAME = process.env.TABLE_NAME || 'todos';

// ==========================================
// CORS Headers
// ==========================================
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json',
};

// ==========================================
// Helper: สร้าง Response
// ==========================================
function response(statusCode, body) {
  return {
    statusCode,
    headers: corsHeaders,
    body: JSON.stringify(body),
  };
}

// ==========================================
// Lambda Handler
// ==========================================
export const handler = async (event) => {
  const { httpMethod, routeKey } = event;
  const method = httpMethod || event.requestContext?.http?.method;
  const path = event.path || event.rawPath || '';
  const pathParams = event.pathParameters || {};

  try {
    // OPTIONS (CORS Preflight)
    if (method === 'OPTIONS') {
      return response(200, { message: 'OK' });
    }

    // GET /todos - ดึงรายการทั้งหมด
    if (method === 'GET' && path.match(/\/todos\/?$/)) {
      const result = await dynamo.send(new ScanCommand({ TableName: TABLE_NAME }));
      return response(200, result.Items || []);
    }

    // POST /todos - เพิ่มรายการใหม่
    if (method === 'POST' && path.match(/\/todos\/?$/)) {
      const body = JSON.parse(event.body || '{}');
      if (!body.task || !body.task.trim()) {
        return response(400, { error: 'กรุณาระบุชื่อรายการ (task)' });
      }

      const item = {
        id: uuidv4(),
        task: body.task.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
      };

      await dynamo.send(new PutCommand({ TableName: TABLE_NAME, Item: item }));
      return response(201, item);
    }

    // PATCH /todos/:id - สลับสถานะ completed
    if (method === 'PATCH' && pathParams.id) {
      const { id } = pathParams;
      const body = JSON.parse(event.body || '{}');

      const result = await dynamo.send(
        new UpdateCommand({
          TableName: TABLE_NAME,
          Key: { id },
          UpdateExpression: 'SET completed = :completed',
          ExpressionAttributeValues: {
            ':completed': body.completed ?? true,
          },
          ReturnValues: 'ALL_NEW',
        })
      );

      return response(200, result.Attributes);
    }

    // DELETE /todos/:id - ลบรายการ
    if (method === 'DELETE' && pathParams.id) {
      const { id } = pathParams;
      await dynamo.send(new DeleteCommand({ TableName: TABLE_NAME, Key: { id } }));
      return response(200, { message: 'ลบรายการเรียบร้อยแล้ว', id });
    }

    // Route not found
    return response(404, { error: 'ไม่พบ API Endpoint นี้' });
  } catch (err) {
    console.error('Lambda Error:', err);
    return response(500, { error: 'เกิดข้อผิดพลาดภายในระบบ', detail: err.message });
  }
};
