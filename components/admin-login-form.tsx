"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminLoginForm() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({ message: "登录失败" }));
      setMessage(data.message);
      setLoading(false);
      return;
    }

    router.push("/admin/leads");
    router.refresh();
  }

  return (
    <form className="card" onSubmit={submit}>
      <div className="field">
        <label htmlFor="username">管理员账号</label>
        <input id="username" value={username} onChange={(event) => setUsername(event.target.value)} required />
      </div>
      <div className="field">
        <label htmlFor="password">管理员密码</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </div>
      <button className="button" disabled={loading} type="submit">
        {loading ? "登录中..." : "登录后台"}
      </button>
      {message ? <div className="notice error">{message}</div> : null}
    </form>
  );
}
