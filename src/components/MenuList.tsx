import type { MenuItem } from "../data";
import MenuCard from "./MenuCard";

interface MenuListProps {
  items: MenuItem[];
  selectedId: number | null;
  onSelect: (id: number | null) => void;
}

export default function MenuList({ items, selectedId, onSelect }: MenuListProps) {

  if (items.length === 0) {
    return <p className="empty">No items found.</p>;
  }
//what i wanna do: if i select item --> show details of that item only, if i click back, show all items again


  if (selectedId !== null) {
    const selectedItem: MenuItem | undefined = items.find((item: MenuItem) => item.id === selectedId);
    //fi d can return undefined if no item matches the selectedId, so we need to check for that before trying to render the selected item. If selectedItem is undefined, we can just return null or some fallback UI instead of trying to render a MenuCard with an undefined item.
    if (selectedItem !== undefined) {
      return (
        <div className="menu-list">
          <MenuCard
            key={selectedItem.id}
            item={selectedItem}
            isSelected={true}
            onSelect={onSelect}
          />
        </div>
      );
    }
  }

  return (
    <div className="menu-list">
      {items.map((item: MenuItem) => (
        <MenuCard
          key={item.id}
          item={item}
          isSelected={false}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}