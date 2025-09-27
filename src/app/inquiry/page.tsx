"use client"

import { useState, useEffect } from "react"
import { gsap } from "gsap"

function Toast({ type, text, onClose }: { type: 'success' | 'error'; text: string; onClose: () => void }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10);
    const auto = setTimeout(() => onClose(), 4000);
    return () => { clearTimeout(t); clearTimeout(auto); };
  }, [onClose]);
  return (
    <div
      className={`fixed bottom-24 right-6 z-50 rounded-sm px-4 py-3 shadow-lg border transition transform duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        } ${type === 'success' ? 'bg-[#00c7f1] border-cyan-300 text-white' : 'bg-red-500 border-red-300 text-white'}`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-3">
        <span className="font-semibold">{type === 'success' ? '成功' : 'エラー'}</span>
        <span className="opacity-95">{text}</span>
        <button
          aria-label="通知を閉じる"
          onClick={onClose}
          className="ml-2 text-white/90 hover:text-white"
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default function InquiryPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!name || !email || !message) {
      setError("すべての項目を入力してください。")
      return
    }

    setSubmitting(true)
    gsap.to("#submitBtn", { scale: 0.96, duration: 0.1, yoyo: true, repeat: 1 })

    console.log(name, email, message);
    
    try {
      const response = await fetch('/api/request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || '送信に失敗しました')
      }

      setSubmitted(true)
      setToast({ type: 'success', text: 'メッセージが送信されました。折り返しご連絡いたします。' })
      setName("")
      setEmail("")
      setMessage("")
    } catch (err) {
      console.error('Inquiry submission error:', err)
      const errorMessage = err instanceof Error ? err.message : '送信に失敗しました。後でもう一度お試しください。'
      setError(errorMessage)
      setToast({ type: 'error', text: errorMessage })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section
      className="py-16 px-4 bg-white"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-12 px-2">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#00c7f1]">
            お問い合わせ
          </h1>
        </div>
        <form
          onSubmit={onSubmit}
          className="max-w-2xl mx-auto bg-white/90 border border-[#00c7f1] rounded-xl shadow-lg shadow-[#00c7f1]/20 p-6 sm:p-10 space-y-7"
        >
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}
          <div>
            <label htmlFor="name" className="block text-slate-700 mb-2 font-semibold">
              お名前
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="お名前を入力してください"
              className="w-full rounded-md bg-white border border-[#d1d5db] text-slate-900 placeholder-slate-400 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00c7f1] transition"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-slate-700 mb-2 font-semibold">
              メールアドレス
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="例）taro.yamada@example.jp"
              className="w-full rounded-md bg-white border border-[#d1d5db] text-slate-900 placeholder-slate-400 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00c7f1] transition"
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-slate-700 mb-2 font-semibold">
              メッセージ
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="ご用件をご記入ください"
              rows={6}
              className="w-full rounded-md bg-white border border-[#d1d5db] text-slate-900 placeholder-slate-400 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#00c7f1] transition"
              required
            />
          </div>
          <div className="flex justify-end">
            <button
              id="submitBtn"
              type="submit"
              disabled={submitting}
              className={`mt-2 inline-flex items-center justify-center rounded-md px-7 py-3 text-base font-semibold shadow-md transition-all duration-200 ${
                submitting
                  ? "bg-[#00c7f1]/60 text-white/80 cursor-not-allowed"
                  : "bg-[#00c7f1] text-white hover:bg-[#15aecb]"
              }`}
            >
              {submitting ? "送信中..." : "送信する"}
            </button>
          </div>
        </form>
      </div>

      {toast && (
        <Toast
          type={toast.type}
          text={toast.text}
          onClose={() => setToast(null)}
        />
      )}
    </section>
  )
}
