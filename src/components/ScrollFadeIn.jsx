"use client";

export default function ScrollFadeIn({ children, className = '' }) {
  return <div className={`fade-up ${className}`}>{children}</div>;
}
