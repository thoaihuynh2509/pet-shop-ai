"use client";

import { useState } from "react";

export default function BulkActions({ selectedWeek, onlyNeedsWork }) {
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function run(status) {
    setLoading(true);
    setMsg("");
    const res = await fetch("/api/publish/bulk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        week: selectedWeek,
        onlyNeedsWork,
        status
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMsg(data.error || "Bulk action that bai");
      setLoading(false);
      return;
    }
    setMsg(
      `Done: updated ${data.updated}/${data.total}, blocked ${data.blocked}`
    );
    setLoading(false);
    window.location.reload();
  }

  return (
    <div className="card" style={{ marginBottom: 16 }}>
      <strong>Bulk actions</strong>
      <p>
        Scope: week <strong>{selectedWeek}</strong>
        {onlyNeedsWork ? " + needs-work only" : ""}
      </p>
      <p>
        <button
          type="button"
          className="cta"
          disabled={loading}
          onClick={() => run("draft")}
        >
          Bulk to Draft
        </button>
        <button
          type="button"
          className="cta"
          disabled={loading}
          onClick={() => run("ready")}
        >
          Bulk to Ready
        </button>
        <button
          type="button"
          className="cta primary"
          disabled={loading}
          onClick={() => run("published")}
        >
          Bulk to Published
        </button>
      </p>
      {msg ? <p>{msg}</p> : null}
    </div>
  );
}
