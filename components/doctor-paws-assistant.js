"use client";

import { useState } from "react";
import { AlertCircle, LoaderCircle, Search, Send } from "lucide-react";

export default function DoctorPawsAssistant() {
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) {
      setError("Vui lòng nhập câu hỏi cho Bác sĩ Paws.");
      return;
    }

    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/doctor-paws", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Không thể kết nối với Bác sĩ Paws lúc này.");
      }
      setReply(data);
    } catch (err) {
      setReply(null);
      setError(err.message || "Không thể kết nối với Bác sĩ Paws lúc này.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div id="doctor-paws" className="pvaihome-assistant">
      <form className="pvaihome-search" onSubmit={handleSubmit}>
        <Search size={18} />
        <input
          type="text"
          name="q"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ví dụ: Bé mèo nhà mình hay bỏ ăn dạo này..."
          aria-label="Câu hỏi cho Bác sĩ Paws"
        />
        <button type="submit" disabled={isLoading}>
          <span>{isLoading ? "Đang phân tích" : "Hỏi Bác sĩ"}</span>
          {isLoading ? <LoaderCircle size={15} className="pvaihome-spin" /> : <Send size={15} />}
        </button>
      </form>

      {error ? (
        <div className="pvaihome-assistant-error" role="alert">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      ) : null}

      {reply ? (
        <section className="pvaihome-assistant-response" aria-live="polite">
          <div className="pvaihome-assistant-head">
            <strong>Bác sĩ Paws trả lời</strong>
            <span className={`pvaihome-assistant-tag ${reply.urgent ? "is-urgent" : ""}`}>
              {reply.urgent ? "Cần ưu tiên theo dõi" : "Hướng dẫn ban đầu"}
            </span>
          </div>
          <p className="pvaihome-assistant-question">Bạn hỏi: {reply.question}</p>
          <pre>{reply.answer}</pre>
          <div className="pvaihome-assistant-followups">
            <strong>Câu hỏi tiếp theo nên làm rõ:</strong>
            <ul>
              {reply.followUps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p className="pvaihome-assistant-disclaimer">{reply.disclaimer}</p>
        </section>
      ) : null}
    </div>
  );
}
