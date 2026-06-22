"use client";

import { useState } from "react";
import { inquiryTypes } from "@/lib/constants";

type FormState = {
  name: string;
  organization: string;
  role: string;
  phone: string;
  email: string;
  inquiryType: string;
  message: string;
  preferredContactTime: string;
};

const initialState: FormState = {
  name: "",
  organization: "",
  role: "",
  phone: "",
  email: "",
  inquiryType: inquiryTypes[0],
  message: "",
  preferredContactTime: ""
};

export function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    const data = await response.json().catch(() => ({ message: "提交失败，请稍后重试。" }));

    if (!response.ok) {
      setStatus("error");
      setMessage(data.message);
      return;
    }

    setStatus("success");
    setMessage(data.message);
    setForm(initialState);
  }

  return (
    <form className="card" onSubmit={submit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">姓名</label>
          <input id="name" value={form.name} onChange={(event) => updateField("name", event.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="organization">机构</label>
          <input
            id="organization"
            value={form.organization}
            onChange={(event) => updateField("organization", event.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="role">职位</label>
          <input id="role" value={form.role} onChange={(event) => updateField("role", event.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="phone">电话</label>
          <input id="phone" value={form.phone} onChange={(event) => updateField("phone", event.target.value)} required />
        </div>
        <div className="field">
          <label htmlFor="email">邮箱</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="inquiryType">咨询类型</label>
          <select
            id="inquiryType"
            value={form.inquiryType}
            onChange={(event) => updateField("inquiryType", event.target.value)}
          >
            {inquiryTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="field full">
          <label htmlFor="preferredContactTime">期望联系时间</label>
          <input
            id="preferredContactTime"
            value={form.preferredContactTime}
            onChange={(event) => updateField("preferredContactTime", event.target.value)}
            placeholder="例如：工作日下午，或下周一上午"
          />
        </div>
        <div className="field full">
          <label htmlFor="message">需求描述</label>
          <textarea
            id="message"
            value={form.message}
            onChange={(event) => updateField("message", event.target.value)}
            required
          />
        </div>
      </div>
      <button className="button" disabled={status === "submitting"} type="submit">
        {status === "submitting" ? "提交中..." : "提交咨询"}
      </button>
      {message ? <div className={`notice ${status === "success" ? "success" : "error"}`}>{message}</div> : null}
    </form>
  );
}
