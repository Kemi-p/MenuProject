export type Category = "beef" | "chicken" | "vegetarian" | "seafood";

export interface MenuItem {
  id: number;
  name: string;
  price: number;
  category: Category;//uses type category to ensure only valid categories are used
  description: string;
}

export const categories: Category[] = ["beef", "chicken", "vegetarian", "seafood"];

export const menuItems: MenuItem[] = [
  { id: 1,  name: "Beef Burger",      price: 12.99, category: "beef",       description: "Juicy 200g beef patty with lettuce, tomato, and house sauce." },
  { id: 2,  name: "BBQ Beef Ribs",    price: 18.99, category: "beef",       description: "Slow-cooked ribs glazed with smoky BBQ sauce." },
  { id: 3,  name: "Beef Tacos",       price: 11.49, category: "beef",       description: "Seasoned ground beef in corn tortillas with salsa and sour cream." },
  { id: 4,  name: "Grilled Chicken",  price: 10.99, category: "chicken",    description: "Herb-marinated chicken breast with steamed vegetables." },
  { id: 5,  name: "Chicken Wings",    price: 8.49,  category: "chicken",    description: "Buffalo-style wings served with blue cheese dip." },
  { id: 6,  name: "Chicken Sandwich", price: 9.99,  category: "chicken",    description: "Fried chicken fillet with coleslaw and pickles on a brioche bun." },
  { id: 7,  name: "Veggie Burger",    price: 10.49, category: "vegetarian", description: "Chickpea and black bean patty with avocado and roasted peppers." },
  { id: 8,  name: "Mushroom Risotto", price: 12.49, category: "vegetarian", description: "Creamy arborio rice with wild mushrooms and parmesan." },
  { id: 9,  name: "Grilled Salmon",   price: 19.99, category: "seafood",    description: "Atlantic salmon fillet with lemon butter and seasonal greens." },
  { id: 10, name: "Fish & Chips",     price: 13.49, category: "seafood",    description: "Beer-battered cod with chunky chips and mushy peas." },
];