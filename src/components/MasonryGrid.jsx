import { Children, useEffect, useState } from "react";

function resolveColumnCount(columns) {
  if (typeof window === "undefined") return 1;

  const width = window.innerWidth;

  if (width >= 1024) {
    if (columns.includes("lg:columns-3")) return 3;
    if (columns.includes("lg:columns-2")) return 2;
  }

  if (width >= 768 && columns.includes("md:columns-2")) return 2;

  return 1;
}

function MasonryGrid({ children, className = "", columns = "md:columns-2 lg:columns-3" }) {
  const [columnCount, setColumnCount] = useState(() => resolveColumnCount(columns));
  const childArray = Children.toArray(children);

  useEffect(() => {
    let frame = 0;

    const onResize = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setColumnCount(resolveColumnCount(columns));
      });
    };

    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, [columns]);

  return (
    <div
      className={`grid items-start gap-5 ${className}`}
      style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}
    >
      {childArray.map((child) => (
        <div key={child.key} className="min-w-0 self-start">
          {child}
        </div>
      ))}
    </div>
  );
}

export default MasonryGrid;
