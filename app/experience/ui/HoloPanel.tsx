import React, { type ReactNode } from "react";

type HoloPanelProps = {
  children: ReactNode;
  className?: string;
  label?: string;
  status?: string;
  id?: string;
};

export default function HoloPanel({
  children,
  className = "",
  label,
  status,
  id,
}: HoloPanelProps) {
  return (
    <div className={`holo-panel ${className}`} id={id}>
      <span className="panel-corner panel-corner--tl" aria-hidden="true" />
      <span className="panel-corner panel-corner--tr" aria-hidden="true" />
      <span className="panel-corner panel-corner--bl" aria-hidden="true" />
      <span className="panel-corner panel-corner--br" aria-hidden="true" />
      {(label || status) && (
        <div className="panel-head">
          <span>{label}</span>
          {status && (
            <span className="panel-head__status">
              <span className="status-dot" aria-hidden="true" />
              {status}
            </span>
          )}
        </div>
      )}
      {children}
    </div>
  );
}
