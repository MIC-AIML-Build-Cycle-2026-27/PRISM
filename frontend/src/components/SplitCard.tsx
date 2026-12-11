"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import type { Split } from "@/lib/types";

export function SplitCard({ split }: { split: Split }) {
  const [shares, setShares] = useState(split.shares);
  const paidCount = shares.filter((share) => share.paid).length;
  const progress = Math.round((paidCount / shares.length) * 100);

  return (
    <div className="split-card">
      <div className="split-head">
        <div className="split-icon">
          <Icon name="receipt" size={18} />
        </div>
        <div>
          <h4>{split.title}</h4>
          <p>
            {split.total} paid by {split.paidBy}
          </p>
        </div>
      </div>

      <div className="split-summary">
        <span>
          {paidCount} of {shares.length} shares paid
        </span>
        <strong>{progress}%</strong>
      </div>
      <div className="split-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="split-rows">
        {shares.map((share) => (
          <div className="split-row" key={share.name}>
            <span>{share.name}</span>
            <span>
              {share.amount}{" "}
              <span className={share.paid ? "paid" : "due"}>
                {share.paid ? "paid" : "due"}
              </span>
            </span>
          </div>
        ))}
      </div>

      <div className="modal-actions">
        <button
          className="btn btn-primary btn-small"
          type="button"
          onClick={() =>
            setShares((current) =>
              current.map((share) => ({ ...share, paid: true }))
            )
          }
        >
          <Icon name="check" size={14} />
          Mark my share paid
        </button>
        <button className="btn btn-small" type="button">
          <Icon name="attach" size={14} />
          Add proof
        </button>
      </div>
    </div>
  );
}
