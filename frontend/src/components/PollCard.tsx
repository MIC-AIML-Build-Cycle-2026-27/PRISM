"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import type { Poll } from "@/lib/types";

export function PollCard({ poll }: { poll: Poll }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [voted, setVoted] = useState(false);
  const [skipped, setSkipped] = useState(false);

  const selectedOption = poll.options.find((option) => option.id === selected);

  return (
    <div className="poll-card">
      <div className="poll-head">
        <div>
          <h4>{poll.title}</h4>
          {poll.subtitle ? <p>{poll.subtitle}</p> : null}
        </div>
        {poll.pinned ? <span className="pin">Pinned</span> : null}
      </div>

      <div className="poll-options">
        {poll.options.map((option) => (
          <button
            key={option.id}
            className={`poll-option ${selected === option.id ? "selected" : ""}`}
            onClick={() => {
              setSelected(option.id);
              setVoted(false);
              setSkipped(false);
            }}
            type="button"
          >
            <span className="poll-radio" />
            <span className="poll-option-copy">
              <strong>{option.label}</strong>
              <small>{option.price}</small>
            </span>
            {option.tag ? <span className="option-tag">{option.tag}</span> : null}
          </button>
        ))}
      </div>

      <div className="poll-footer">
        <span className="hint-row">
          {skipped
            ? "Skipped — you can vote later."
            : voted
              ? "Vote saved locally."
              : selectedOption
                ? `Selected: ${selectedOption.label}`
                : "Pick an option or skip."}
        </span>
        {voted ? (
          <button
            className="link-btn"
            type="button"
            onClick={() => setVoted(false)}
          >
            Change
          </button>
        ) : (
          <button
            className="btn btn-primary btn-small"
            type="button"
            disabled={!selected}
            onClick={() => setVoted(true)}
          >
            <Icon name="check" size={14} />
            Vote
          </button>
        )}
      </div>
    </div>
  );
}
