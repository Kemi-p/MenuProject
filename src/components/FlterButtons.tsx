import type { Category } from "../data";

interface FilterButtonsProps {
  categories: Category[];
  activeFilter: Category | "all";
  onFilterChange: (filter: Category | "all") => void;
}

export default function FilterButtons({
  categories,
  activeFilter,
  onFilterChange,
}: FilterButtonsProps) {
  return (
    <div className="filter-row">
      <button
        className={activeFilter === "all" ? "filter-btn active" : "filter-btn"}
        onClick={() => onFilterChange("all")}
      >
        All
      </button>

      {categories.map((category: Category) => (
        <button
          key={category}
          //basically what this is
          /**
           * if (activeFilter === "all") {
                className = "filter-btn active"
            } else {
                className = "filter-btn"
            }--for css purposes cause it must look cute
           */
          className={
            activeFilter === category ? "filter-btn active" : "filter-btn"
          }
          onClick={() => onFilterChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
