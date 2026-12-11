"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, Mail, Send, Sparkles } from "lucide-react";
import GitHubIcon from "@/components/GitHubIcon";
import LinkedInIcon from "@/components/LinkedInIcon";
import { PROFILE } from "@/data/portfolio";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
    const subject = encodeURIComponent(`Hey Lake! Message from ${name.trim()}`);
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20">
      <div className="brutal-card overflow-hidden rounded-[2rem] bg-[#2D5BFF] text-white">
        <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#111118] bg-[#FFD426] px-4 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#111118] shadow-[3px_3px_0px_#111118]">
                <Sparkles className="h-3.5 w-3.5" />
                Let&apos;s Collaborate
              </span>
              <h2 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
                Got a cool idea, game jam, or dev project?
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-white/90">
                Always down to talk code, indie games, IoT dashboards, or
                internship &amp; collaboration opportunities. Drop me a message!
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="brutal-btn inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-[#C8FF00] px-5 py-3 text-sm font-bold text-[#111118]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Copied {PROFILE.email}
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      {PROFILE.email}
                    </>
                  )}
                </button>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="brutal-btn inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#111118]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  GitHub
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="brutal-btn inline-flex items-center gap-2 rounded-xl bg-[#FFD426] px-5 py-3 text-sm font-bold text-[#111118]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="brutal-card rounded-3xl bg-[#FFFBF0] p-6 text-[#111118] sm:p-7"
            >
              <div className="mb-4 flex items-center gap-2 font-display text-xl font-bold">
                <Mail className="h-5 w-5 text-[#FF3B8D]" />
                Quick Message
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setSent(false);
                    }}
                    placeholder="Alex, Sam, or your team name"
                    className="w-full rounded-xl border-2 border-[#111118] bg-white px-4 py-3 text-sm font-medium outline-none focus:ring-4 focus:ring-[#FFD426]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs font-bold uppercase tracking-wider"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setSent(false);
                    }}
                    placeholder="Tell me what you're building..."
                    className="w-full resize-none rounded-xl border-2 border-[#111118] bg-white px-4 py-3 text-sm font-medium outline-none focus:ring-4 focus:ring-[#FFD426]"
                  />
                </div>

                <button
                  type="submit"
                  className="brutal-btn flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF3B8D] px-6 py-3.5 text-base font-bold text-white"
                >
                  <Send className="h-4 w-4" />
                  Send via Email
                </button>

                {sent && (
                  <p className="rounded-xl border-2 border-[#111118] bg-[#C8FF00] px-4 py-2.5 text-center text-xs font-bold">
                    Opening your email client with your message pre-filled!
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
