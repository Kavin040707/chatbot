"use client";

import { useState } from "react";

const prompts = [
  { title: "Build something", text: "Help me build a React project from scratch" },
  { title: "Debug code", text: "Find and explain the bug in my code" },
  { title: "Learn faster", text: "Teach me a concept with a practical example" },
  { title: "Write better", text: "Rewrite this idea into a clear professional response" },
];

export default function Page() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<string[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  function sendMessage(value = input) {
    const text = value.trim();
    if (!text) return;
    setMessages((current) => [...current, text]);
    setInput("");
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_50%_-20%,rgba(99,102,241,0.18),transparent_42%),linear-gradient(180deg,#08090d_0%,#0a0b10_100%)] text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-[1500px]">
        <aside className={`${sidebarOpen ? "w-[280px]" : "w-0"} hidden overflow-hidden border-r border-white/8 bg-black/20 transition-all duration-300 lg:block`}>
          <div className="flex h-full w-[280px] flex-col p-4">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3"><div className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-400 to-violet-600 shadow-lg shadow-indigo-950/40">✦</div><div><div className="font-semibold tracking-tight">Nova AI</div><div className="text-xs text-zinc-500">Your everyday copilot</div></div></div>
              <button onClick={() => setSidebarOpen(false)} className="rounded-lg p-2 text-zinc-500 hover:bg-white/5 hover:text-zinc-200" aria-label="Close sidebar">←</button>
            </div>
            <button onClick={() => setMessages([])} className="mb-5 flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/6 px-4 py-3 text-sm font-medium transition hover:bg-white/10">＋ New chat</button>
            <div className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-600">Recent chats</div>
            <div className="space-y-1">{["Landing page ideas", "ESP32 project plan", "NLP exam revision", "Portfolio improvements"].map((item) => <button key={item} className="w-full truncate rounded-lg px-3 py-2.5 text-left text-sm text-zinc-400 transition hover:bg-white/5 hover:text-zinc-100">{item}</button>)}</div>
            <div className="mt-auto space-y-3"><div className="rounded-2xl border border-white/8 bg-white/4 p-4"><div className="mb-1 text-sm font-medium">Make AI work for you</div><p className="text-xs leading-5 text-zinc-500">Ask for code, explanations, plans, ideas, or anything you are working on.</p></div><button className="w-full rounded-xl px-3 py-2 text-left text-sm text-zinc-500 hover:bg-white/5 hover:text-zinc-200">⚙ Settings</button></div>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="flex h-16 items-center justify-between border-b border-white/7 px-4 sm:px-6"><div className="flex items-center gap-3">{!sidebarOpen && <button onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 text-zinc-500 hover:bg-white/5 hover:text-zinc-100" aria-label="Open sidebar">☰</button>}<div className="font-medium text-zinc-200">New conversation</div></div><div className="flex items-center gap-2"><span className="hidden rounded-full border border-emerald-400/20 bg-emerald-400/8 px-3 py-1 text-xs text-emerald-300 sm:inline-flex">● Online</span><button className="rounded-lg border border-white/8 px-3 py-2 text-xs text-zinc-400 hover:bg-white/5 hover:text-zinc-100">Share</button></div></header>
          <div className="flex flex-1 flex-col">
            <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-4 pb-6 pt-10 sm:px-6 sm:pt-16">
              {messages.length === 0 ? <div className="my-auto"><div className="mb-8 text-center"><div className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-indigo-400 via-violet-500 to-fuchsia-500 text-2xl shadow-2xl shadow-violet-950/50">✦</div><h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">How can I help?</h1><p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-zinc-500 sm:text-base">A fast, friendly AI workspace for ideas, coding, learning, writing, and getting things done.</p></div><div className="grid gap-3 sm:grid-cols-2">{prompts.map((prompt) => <button key={prompt.title} onClick={() => sendMessage(prompt.text)} className="group rounded-2xl border border-white/8 bg-white/[0.035] p-4 text-left transition hover:-translate-y-0.5 hover:border-indigo-400/30 hover:bg-white/[0.06]"><div className="mb-2 text-sm font-medium text-zinc-200">{prompt.title}</div><div className="text-sm leading-5 text-zinc-500 group-hover:text-zinc-400">{prompt.text}</div></button>)}</div><div className="mt-7 flex flex-wrap justify-center gap-2">{["Hey! What can you help me with?", "Can you explain how APIs work?", "Give me a JavaScript project idea"].map((item) => <button key={item} onClick={() => sendMessage(item)} className="rounded-full border border-white/8 bg-white/[0.025] px-4 py-2 text-xs text-zinc-500 hover:bg-white/5 hover:text-zinc-300">{item}</button>)}</div></div> : <div className="space-y-5">{messages.map((message, index) => <div key={`${message}-${index}`} className="flex justify-end"><div className="max-w-[85%] rounded-2xl rounded-br-md bg-indigo-600/90 px-4 py-3 text-sm leading-6 shadow-lg shadow-indigo-950/20">{message}</div></div>)}<div className="flex gap-3"><div className="grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-indigo-400 to-violet-600 text-sm">✦</div><div className="rounded-2xl rounded-tl-md border border-white/8 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-zinc-300">I&apos;m ready. Connect your model/API endpoint to turn this polished UI into a live assistant.</div></div></div>}
            </div>
            <div className="mx-auto w-full max-w-4xl px-4 pb-5 sm:px-6"><div className="rounded-2xl border border-white/10 bg-white/[0.055] p-2 shadow-2xl shadow-black/25 backdrop-blur-xl"><textarea value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); sendMessage(); } }} rows={2} placeholder="Message Nova AI..." className="w-full resize-none bg-transparent px-3 py-2 text-sm leading-6 text-zinc-100 outline-none placeholder:text-zinc-600" /><div className="flex items-center justify-between px-2 pb-1"><div className="flex gap-1"><button className="rounded-lg px-2.5 py-2 text-xs text-zinc-500 hover:bg-white/5 hover:text-zinc-300">＋ Attach</button><button className="rounded-lg px-2.5 py-2 text-xs text-zinc-500 hover:bg-white/5 hover:text-zinc-300">◎ Tools</button></div><button onClick={() => sendMessage()} disabled={!input.trim()} className="rounded-xl bg-zinc-100 px-4 py-2 text-xs font-semibold text-zinc-900 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-30">Send ↑</button></div></div><p className="pt-3 text-center text-[11px] text-zinc-700">Nova AI can make mistakes. Verify important information.</p></div>
          </div>
        </section>
      </div>
    </main>
  );
}
