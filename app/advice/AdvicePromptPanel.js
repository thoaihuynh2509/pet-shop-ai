"use client";

import { useState } from "react";
import { FiAlertCircle, FiArrowUpRight, FiLoader, FiSearch } from "react-icons/fi";
import { HiOutlineSparkles } from "react-icons/hi2";

const QUICK_PROMPTS = [
  "Mèo bỏ ăn 2 ngày có sao không?",
  "Chó con mới về nhà cần ăn gì?",
  "Bao lâu nên tắm cho Golden Retriever?"
];

export default function AdvicePromptPanel() {
  const [question, setQuestion] = useState("");
  const [reply, setReply] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = question.trim();
    if (!trimmed) {
      setError("Nhập câu hỏi để Bác sĩ Paws có thể tư vấn.");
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
        throw new Error(data?.error || "Không thể kết nối tới Bác sĩ Paws lúc này.");
      }
      setReply(data);
    } catch (err) {
      setReply(null);
      setError(err.message || "Không thể kết nối tới Bác sĩ Paws lúc này.");
    } finally {
      setIsLoading(false);
    }
  }

  function applyPrompt(prompt) {
    setQuestion(prompt);
    setReply(null);
    setError("");
  }

  return (
    <div className="advice-prompt-panel">
      <form className="advice-prompt-form" onSubmit={handleSubmit}>
        <div className="advice-prompt-input-wrap">
          <FiSearch aria-hidden="true" />
          <input
            type="text"
            name="question"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ví dụ: Vì sao mèo nhà mình hay ăn cỏ?"
            aria-label="Nhập câu hỏi cho Bác sĩ Paws"
          />
        </div>
        <button type="submit" disabled={isLoading}>
          <span>{isLoading ? "Đang phân tích" : "Hỏi ngay"}</span>
          {isLoading ? <FiLoader className="advice-spin" aria-hidden="true" /> : <FiArrowUpRight aria-hidden="true" />}
        </button>
      </form>

      <div className="advice-prompt-quick">
        <span>
          <HiOutlineSparkles aria-hidden="true" />
          Gợi ý nhanh
        </span>
        <div className="advice-prompt-chips">
          {QUICK_PROMPTS.map((prompt) => (
            <button key={prompt} type="button" onClick={() => applyPrompt(prompt)}>
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {error ? (
        <div className="advice-prompt-error" role="alert">
          <FiAlertCircle aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : null}

      {reply ? (
        <section className="advice-prompt-response" aria-live="polite">
          <div className="advice-prompt-response-head">
            <strong>Bác sĩ Paws trả lời</strong>
            <span className={reply.urgent ? "is-urgent" : ""}>
              {reply.urgent ? "Ưu tiên theo dõi" : "Tư vấn ban đầu"}
            </span>
          </div>
          <p className="advice-prompt-question">Bạn hỏi: {reply.question}</p>
          <pre>{reply.answer}</pre>
          <div className="advice-prompt-followups">
            <strong>Nên hỏi thêm:</strong>
            <ul>
              {reply.followUps.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <p className="advice-prompt-disclaimer">{reply.disclaimer}</p>
        </section>
      ) : null}
    </div>
  );
}
