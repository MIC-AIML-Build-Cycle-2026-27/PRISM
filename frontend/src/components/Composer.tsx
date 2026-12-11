"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";

const commands = [
  { command: "#discuss", hint: "Start planning an open gap" },
  { command: "#show options for", hint: "List current planning topics" },
  { command: "#create split", hint: "Create an expense split" },
  { command: "#pay for", hint: "Record a payment with proof" },
  { command: "@ai", hint: "Ask PRISM AI to route a request" }
];

export function Composer({ onSend }: { onSend: (text: string) => void }) {
  const [text, setText] = useState("");
  const showCommands = text.startsWith("#") || text.startsWith("@");

  function send() {
    const value = text.trim();
    if (!value) return;
    onSend(value);
    setText("");
  }

  return (
    <div className="composer-wrap">
      {showCommands ? (
        <div className="command-menu">
          {commands
            .filter((item) =>
              item.command.toLowerCase().startsWith(text.toLowerCase())
            )
            .map((item) => (
              <button
                className="command-item"
                key={item.command}
                type="button"
                onClick={() => setText(`${item.command} `)}
              >
                <code>{item.command}</code>
                <span>{item.hint}</span>
              </button>
            ))}
        </div>
      ) : null}

      <div className="composer">
        <button
          className="icon-btn"
          type="button"
          title="Attachments are mocked for now"
        >
          <Icon name="attach" size={19} />
        </button>
        <textarea
          rows={1}
          placeholder="Message the group, or type # for commands"
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              send();
            }
          }}
        />
        <button
          className="icon-btn"
          type="button"
          title="Ask PRISM AI"
          onClick={() => setText((current) => (current ? `${current} @ai ` : "@ai "))}
        >
          <Icon name="spark" size={18} />
        </button>
        <button
          className="icon-btn send-btn"
          type="button"
          onClick={send}
          title="Send"
        >
          <Icon name="send" size={18} />
        </button>
      </div>

      <div className="hint-row">
        <span>
          <kbd>#</kbd> commands
        </span>
        <span>
          <kbd>@ai</kbd> assistant
        </span>
        <span>
          <kbd>Enter</kbd> send
        </span>
        <span>Mock data only — no backend yet.</span>
      </div>
    </div>
  );
}
