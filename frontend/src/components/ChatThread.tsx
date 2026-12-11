"use client";

import { useEffect, useRef } from "react";
import { Icon } from "@/components/Icon";
import { PollCard } from "@/components/PollCard";
import { SplitCard } from "@/components/SplitCard";
import type { Message } from "@/lib/types";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

export function ChatThread({ messages }: { messages: Message[] }) {
  const endRef = useRef<HTMLDivElement>(null);
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  return (
    <div className="messages">
      {messages.map((message) => {
        if (message.kind === "system") {
          return (
            <div className="system-row" key={message.id}>
              <span className="system-pill">{message.body}</span>
            </div>
          );
        }

        const mine = Boolean(message.isMine);
        const ai = Boolean(message.isAi);

        return (
          <div
            className={`message-row ${mine ? "mine" : ""} ${ai ? "ai" : ""}`}
            key={message.id}
          >
            {!mine ? (
              <div className={`message-avatar ${ai ? "ai-avatar" : ""}`}>
                {ai ? <Icon name="spark" size={16} /> : initials(message.author)}
              </div>
            ) : null}

            <div className="message-stack">
              <div className="message-author">
                {mine ? "You" : message.author}
                <span>{message.time}</span>
              </div>

              {message.kind === "poll" && message.poll ? (
                <PollCard poll={message.poll} />
              ) : message.kind === "split" && message.split ? (
                <SplitCard split={message.split} />
              ) : (
                <div className="bubble">{message.body}</div>
              )}
            </div>
          </div>
        );
      })}
      <div ref={endRef} />
    </div>
  );
}
