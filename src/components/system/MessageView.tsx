"use client";

import React, { useState } from "react";
import { Mail, Copy, Check, ExternalLink } from "lucide-react";
import { social } from "@/data/social";
import { cn } from "@/lib/utils";

interface MessageViewProps {
  initialText?: string;
  onExecute: (cmd: string) => void;
  className?: string;
}

export const MessageView: React.FC<MessageViewProps> = ({
  initialText = "",
  className,
}) => {
  const [subject, setSubject] = useState("Opportunity / Project Collaboration");
  const [body, setBody] = useState(initialText);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const textToCopy = `To: ${social.email}\nSubject: ${subject}\n\n${body}`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback or ignore
    }
  };

  const mailtoUrl = `mailto:${social.email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  return (
    <div
      role="region"
      aria-label="Terminal message dispatch interface"
      className={cn(
        "p-4 sm:p-5 bg-[#0D0D0D] border border-[#242424] rounded-sm font-mono text-xs space-y-4 max-w-xl",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-[#242424] pb-2 text-[#A1A1A1]">
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-[#C8FF00]" aria-hidden="true" />
          <span className="font-bold text-[#F2F2F2]">DISPATCH MESSAGE // DIRECT DISPATCH</span>
        </div>
        <span className="text-[10px] text-[#666666]">MAILTO PROTOCOL</span>
      </div>

      <div className="space-y-3">
        {/* Recipient Field */}
        <div>
          <label className="block text-[11px] text-[#666666] mb-1">
            TO (CENTRALIZED CONTACT):
          </label>
          <div className="px-2.5 py-1.5 bg-[#080808] border border-[#242424] text-[#C8FF00] rounded-xs select-all">
            {social.email}
          </div>
        </div>

        {/* Subject Field */}
        <div>
          <label htmlFor="msg-subject" className="block text-[11px] text-[#666666] mb-1">
            SUBJECT:
          </label>
          <input
            id="msg-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-2.5 py-1.5 bg-[#080808] border border-[#242424] text-[#F2F2F2] rounded-xs focus:border-[#C8FF00] focus:outline-none transition-colors"
          />
        </div>

        {/* Body Field */}
        <div>
          <label htmlFor="msg-body" className="block text-[11px] text-[#666666] mb-1">
            MESSAGE BODY:
          </label>
          <textarea
            id="msg-body"
            rows={4}
            value={body}
            placeholder="Type your message, query, or job opportunity..."
            onChange={(e) => setBody(e.target.value)}
            className="w-full px-2.5 py-1.5 bg-[#080808] border border-[#242424] text-[#F2F2F2] rounded-xs focus:border-[#C8FF00] focus:outline-none transition-colors resize-y leading-relaxed"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <a
          href={mailtoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C8FF00] text-[#080808] font-bold rounded-xs hover:bg-[#b0e600] active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]"
        >
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          <span>OPEN IN EMAIL CLIENT</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#080808] border border-[#242424] hover:border-[#383838] text-[#F2F2F2] rounded-xs active:scale-95 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C8FF00]"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#A3E635]" aria-hidden="true" />
              <span className="text-[#A3E635]">COPIED TO CLIPBOARD</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-[#A1A1A1]" aria-hidden="true" />
              <span>COPY DRAFT</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
