import { useState } from "react";
import { menuItems, categories, type MenuItem, type Category } from "./data";
import FilterButtons from "./components/FlterButtons";
import MenuList from "./components/MenuList";
import "./App.css";

export default function App() {
// this state can be a category (the active filter) or "all" (no filter) basically "all" means show all items regardless of category and "all"> means state can only be one of the 5 options
  const [activeFilter, setActiveFilter] = useState<Category | "all">("all");
  
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const filteredItems: MenuItem[] = menuItems.filter((item: MenuItem) => {
    if (activeFilter === "all") return true;
    return item.category === activeFilter;
  });

  const handleFilterChange = (filter: Category | "all") => {
    setActiveFilter(filter);
    setSelectedId(null); // clear selection when filter changes
  };//this event handler updates the active filter state 
  // and also clears any selected menu item when the filter changes. 
  // if switch to chicken, when viewig beef, clear all cbeef 

  return (
    <div className="page">
      <div className="content">
        <h1>Menu</h1>

        <FilterButtons
          categories={categories}
          activeFilter={activeFilter}
          onFilterChange={handleFilterChange}
        />

        <MenuList
          items={filteredItems}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>
    </div>
  );
}