import type { MenuItem } from "../data";

interface MenuCardProps {
  item: MenuItem;
  isSelected: boolean;
  onSelect: (id: number | null) => void;
}

export default function MenuCard({ item, isSelected, onSelect }: MenuCardProps) {
// toggle function so if i click on an already selected card, itll deselect it and show all items again, if i click on a different card, it will select that card and show its details
 
  const handleClick = () => {
    if (isSelected) {
      onSelect(null);
    } else {
      onSelect(item.id);
    }
  };

  if (isSelected) { /*if the card is selected, show the details of that item, my expanded version*/
    return (
      <div className="card card-selected">
        <button className="back-btn" onClick={() => onSelect(null)}>← Back</button>
        <h2>{item.name}</h2>
        <p className="card-price">R{item.price.toFixed(2)}</p>
        <p className="card-category">{item.category}</p>
        <p className="card-description">{item.description}</p>
      </div>
    );
  }

  return ( /** my default rendering, if isselected is false then return this part - the compact view  */
    <div className="card" onClick={handleClick}> 
      <p className="card-name"><strong>{item.name}</strong></p>
      <p className="card-price">R{item.price.toFixed(2)}</p>
      <p className="card-category">{item.category}</p>
    </div>
  );
}