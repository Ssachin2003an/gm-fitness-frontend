import React from "react";

type Props = {
  loading: boolean;
  skeleton: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

/** Cross-fades a loading skeleton into the real content when data arrives. */
export default function SkeletonHandoff({ loading, skeleton, children, className = "" }: Props) {
  return (
    <div className={`gm-skeleton-handoff ${className}`} aria-busy={loading}>
      <div className={`gm-skeleton-handoff__layer ${loading ? "is-visible" : "is-hidden"}`} aria-hidden={!loading}>
        {skeleton}
      </div>
      <div className={`gm-skeleton-handoff__layer ${loading ? "is-hidden" : "is-visible"}`}>
        {children}
      </div>
    </div>
  );
}
