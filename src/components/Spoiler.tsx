import type { ReactNode } from "react";

export function Spoiler({ children, title = "Spoiler: clique para ver" }: { children: ReactNode; title?: string }) {
  return (
    <details className="spoiler">
      <summary>{title}</summary>
      <div>{children}</div>
    </details>
  );
}
