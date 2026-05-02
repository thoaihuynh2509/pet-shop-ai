"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function DraftEditorClient({ urlPath }) {
  const [content, setContent] = useState("");
  const [initialContent, setInitialContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [versions, setVersions] = useState([]);
  const [autosaveAt, setAutosaveAt] = useState("");
  const [publishStatus, setPublishStatus] = useState("draft");

  useEffect(() => {
    let canceled = false;
    async function load() {
      if (!urlPath) {
        setMessage("Thieu url");
        setLoading(false);
        return;
      }
      setLoading(true);
      setMessage("");
      const res = await fetch(`/api/draft?url=${encodeURIComponent(urlPath)}`);
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        if (!canceled) setMessage(data.error || "Khong tai duoc draft");
        setLoading(false);
        return;
      }
      const data = await res.json();
      if (!canceled) {
        setContent(data.content || "");
        setInitialContent(data.content || "");
      }
      setLoading(false);
      const vres = await fetch(
        `/api/draft?mode=versions&url=${encodeURIComponent(urlPath)}`
      );
      if (vres.ok) {
        const vdata = await vres.json();
        if (!canceled) setVersions(vdata.versions || []);
      }
      const pres = await fetch(`/api/publish?url=${encodeURIComponent(urlPath)}`);
      if (pres.ok) {
        const pdata = await pres.json();
        if (!canceled) setPublishStatus(pdata.status || "draft");
      }
    }
    load();
    return () => {
      canceled = true;
    };
  }, [urlPath]);

  useEffect(() => {
    if (!urlPath || loading) return;
    const timer = setInterval(async () => {
      if (content === initialContent) return;
      const res = await fetch("/api/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: urlPath, content })
      });
      if (res.ok) {
        setInitialContent(content);
        setAutosaveAt(new Date().toLocaleTimeString("vi-VN"));
        const vres = await fetch(
          `/api/draft?mode=versions&url=${encodeURIComponent(urlPath)}`
        );
        if (vres.ok) {
          const vdata = await vres.json();
          setVersions(vdata.versions || []);
        }
      }
    }, 20000);
    return () => clearInterval(timer);
  }, [urlPath, loading, content, initialContent]);

  async function saveDraft() {
    setSaving(true);
    setMessage("");
    const res = await fetch("/api/draft", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: urlPath, content })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMessage(data.error || "Luu that bai");
      setSaving(false);
      return;
    }
    setMessage("Da luu draft");
    setInitialContent(content);
    setSaving(false);
    const vres = await fetch(
      `/api/draft?mode=versions&url=${encodeURIComponent(urlPath)}`
    );
    if (vres.ok) {
      const vdata = await vres.json();
      setVersions(vdata.versions || []);
    }
  }

  async function restoreVersion(id) {
    const res = await fetch("/api/draft", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "restore", url: urlPath, id })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMessage(data.error || "Restore that bai");
      return;
    }
    const fres = await fetch(`/api/draft?url=${encodeURIComponent(urlPath)}`);
    if (fres.ok) {
      const fdata = await fres.json();
      setContent(fdata.content || "");
      setInitialContent(fdata.content || "");
      setMessage(`Da restore ${id}`);
    }
  }

  async function updatePublishStatus(next) {
    const res = await fetch("/api/publish", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: urlPath, status: next })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setMessage(data.error || "Cap nhat status that bai");
      return;
    }
    setPublishStatus(data.status || next);
    setMessage(`Status: ${data.status}`);
  }

  return (
    <main className="wrap">
      <p className="kicker">Draft Editor</p>
      <h1>Edit draft</h1>
      <p>
        URL: <strong>{urlPath || "(none)"}</strong>
      </p>
      <p>
        Publish status: <strong>{publishStatus}</strong>
      </p>
      <p>
        <Link className="cta" href="/editor">
          Ve editor
        </Link>
        {urlPath ? (
          <Link className="cta" href={urlPath}>
            Xem page
          </Link>
        ) : null}
      </p>

      {loading ? <p>Dang tai draft...</p> : null}
      {message ? <p>{message}</p> : null}
      {autosaveAt ? <p>Auto-saved luc: {autosaveAt}</p> : null}

      {!loading ? (
        <>
          <p>
            <button className="cta" type="button" onClick={() => updatePublishStatus("draft")}>
              Set Draft
            </button>
            <button className="cta" type="button" onClick={() => updatePublishStatus("ready")}>
              Set Ready
            </button>
            <button
              className="cta primary"
              type="button"
              onClick={() => updatePublishStatus("published")}
            >
              Publish
            </button>
          </p>
          <textarea
            style={{
              width: "100%",
              minHeight: 520,
              borderRadius: 12,
              border: "1px solid #d9dfd5",
              padding: 12,
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 14
            }}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <p style={{ marginTop: 12 }}>
            <button
              className="cta primary"
              onClick={saveDraft}
              disabled={saving || !urlPath}
              type="button"
            >
              {saving ? "Dang luu..." : "Luu draft"}
            </button>
          </p>
          <section className="card">
            <h2>Version history</h2>
            {versions.length === 0 ? (
              <p>Chua co version nao.</p>
            ) : (
              <ul>
                {versions.slice(0, 20).map((v) => (
                  <li key={v.id}>
                    <button
                      type="button"
                      className="cta"
                      onClick={() => restoreVersion(v.id)}
                    >
                      restore
                    </button>{" "}
                    {v.id}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      ) : null}
    </main>
  );
}
