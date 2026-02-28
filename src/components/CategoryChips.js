import React from "react";
import "./CategoryChips.css";

const CategoryChips = ({ categories, selected, onSelect }) => {
  return (
    <div className="chips-container">
      {categories.map((cat) => {
        const label = typeof cat === "string" ? cat : cat.label;
        const icon = typeof cat === "object" && cat.icon ? cat.icon : null;
        return (
          <div
            key={label}
            className={`chip ${selected === label ? "active" : ""}`}
            onClick={() => onSelect(label)}
          >
            {icon && <span className="chip-icon">{icon}</span>}
            <span>{label}</span>
          </div>
        );
      })}
    </div>
  );
};

export default CategoryChips;
