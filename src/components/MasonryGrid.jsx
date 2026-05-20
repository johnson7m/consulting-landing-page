import { Children } from "react";

function MasonryGrid({ children, className = "", columns = "md:columns-2 lg:columns-3" }) {
  return (
    <div className={`gap-5 [column-gap:1.25rem] ${columns} ${className}`}>
      {Children.map(children, (child) => (
        <div className="mb-5 break-inside-avoid">{child}</div>
      ))}
    </div>
  );
}

export default MasonryGrid;
