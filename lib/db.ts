import { Pool } from "pg";
import type { LeadStatus } from "@/lib/constants";

let pool: Pool | undefined;
let initialized = false;

export type LeadInput = {
  name: string;
  organization: string;
  role: string;
  phone: string;
  email: string;
  inquiryType: string;
  message: string;
  preferredContactTime: string;
};

export type Lead = LeadInput & {
  id: number;
  status: LeadStatus;
  createdAt: string;
  updatedAt: string;
};

function getPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL 未配置");
  }

  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL
    });
  }

  return pool;
}

async function ensureSchema() {
  if (initialized) return;

  await getPool().query(`
    CREATE TABLE IF NOT EXISTS leads (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      organization TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT '',
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      inquiry_type TEXT NOT NULL,
      message TEXT NOT NULL,
      preferred_contact_time TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT '新线索',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);

  initialized = true;
}

function mapLead(row: Record<string, unknown>): Lead {
  return {
    id: Number(row.id),
    name: String(row.name),
    organization: String(row.organization),
    role: String(row.role ?? ""),
    phone: String(row.phone),
    email: String(row.email),
    inquiryType: String(row.inquiry_type),
    message: String(row.message),
    preferredContactTime: String(row.preferred_contact_time ?? ""),
    status: String(row.status) as LeadStatus,
    createdAt: new Date(String(row.created_at)).toISOString(),
    updatedAt: new Date(String(row.updated_at)).toISOString()
  };
}

export async function createLead(input: LeadInput) {
  await ensureSchema();

  const result = await getPool().query(
    `INSERT INTO leads
      (name, organization, role, phone, email, inquiry_type, message, preferred_contact_time)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [
      input.name,
      input.organization,
      input.role,
      input.phone,
      input.email,
      input.inquiryType,
      input.message,
      input.preferredContactTime
    ]
  );

  return mapLead(result.rows[0]);
}

export async function listLeads(status?: string, inquiryType?: string) {
  await ensureSchema();

  const clauses: string[] = [];
  const values: string[] = [];

  if (status) {
    values.push(status);
    clauses.push(`status = $${values.length}`);
  }

  if (inquiryType) {
    values.push(inquiryType);
    clauses.push(`inquiry_type = $${values.length}`);
  }

  const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
  const result = await getPool().query(`SELECT * FROM leads ${where} ORDER BY created_at DESC`, values);

  return result.rows.map(mapLead);
}

export async function getLead(id: number) {
  await ensureSchema();
  const result = await getPool().query("SELECT * FROM leads WHERE id = $1", [id]);
  return result.rowCount ? mapLead(result.rows[0]) : null;
}

export async function updateLeadStatus(id: number, status: LeadStatus) {
  await ensureSchema();
  const result = await getPool().query(
    "UPDATE leads SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *",
    [status, id]
  );
  return result.rowCount ? mapLead(result.rows[0]) : null;
}
