"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { leadStatuses } from "@/lib/constants";
import type { LeadStatus } from "@/lib/constants";

export function LeadStatusForm({ id, status }: { id: number; status: LeadStatus }) {
  const router = useRouter();
  const [value, setValue] = useState(status);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const response = await fetch(`/api/admin/leads/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: value })
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({ message: "更新失败" }));
      setMessage(data.message);
      setLoading(false);
      return;
    }

    setMessage("状态已更新");
    setLoading(false);
    router.refresh();
  }

  return (
    <form className="admin-actions" onSubmit={submit}>
      <select value={value} onChange={(event) => setValue(event.target.value as LeadStatus)}>
        {leadStatuses.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
      <button className="button" disabled={loading} type="submit">
        {loading ? "更新中..." : "更新状态"}
      </button>
      {message ? <span>{message}</span> : null}
    </form>
  );
}
