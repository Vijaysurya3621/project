import { Category, Product, RackPosition } from '../types';

export const categories: Category[] = [
  { id: '1', name: 'Grocery', description: 'Essential food items like rice, flour, pulses' },
  { id: '2', name: 'Beverages', description: 'Drinks including water, juices, soft drinks' },
  { id: '3', name: 'Personal Care', description: 'Health and hygiene products' },
  { id: '4', name: 'Cleaning', description: 'Household cleaning supplies' },
  { id: '5', name: 'Dairy', description: 'Milk, cheese, yogurt and dairy products' },
  { id: '6', name: 'Snacks', description: 'Chips, cookies, and snack items' },
  { id: '7', name: 'Frozen Foods', description: 'Frozen vegetables, meat, and ready meals' },
  { id: '8', name: 'Bakery', description: 'Bread, cakes, and baked goods' },
];

export const products: Product[] = [
  { id: '1', name: 'Toor Dhal', description: 'Premium quality yellow lentils', price: 5.99, categoryId: '1', floor: 1, row: 'A', rack: 5, stockQuantity: 150 },
  { id: '2', name: 'Basmati Rice', description: 'Long grain aromatic rice', price: 12.99, categoryId: '1', floor: 1, row: 'A', rack: 3, stockQuantity: 200 },
  { id: '3', name: 'Whole Wheat Flour', description: 'Stone ground atta', price: 4.49, categoryId: '1', floor: 1, row: 'A', rack: 4, stockQuantity: 180 },
  { id: '4', name: 'Mineral Water', description: 'Pure drinking water 1L', price: 0.99, categoryId: '2', floor: 1, row: 'B', rack: 7, stockQuantity: 500 },
  { id: '5', name: 'Orange Juice', description: 'Fresh squeezed 100% juice', price: 3.99, categoryId: '2', floor: 1, row: 'B', rack: 8, stockQuantity: 120 },
  { id: '6', name: 'Cola Soft Drink', description: 'Carbonated beverage 2L', price: 2.49, categoryId: '2', floor: 1, row: 'B', rack: 9, stockQuantity: 300 },
  { id: '7', name: 'Shampoo', description: 'Hair care shampoo 500ml', price: 6.99, categoryId: '3', floor: 1, row: 'C', rack: 2, stockQuantity: 90 },
  { id: '8', name: 'Toothpaste', description: 'Mint fresh toothpaste', price: 3.49, categoryId: '3', floor: 1, row: 'C', rack: 1, stockQuantity: 200 },
  { id: '9', name: 'Hand Soap', description: 'Antibacterial liquid soap', price: 2.99, categoryId: '3', floor: 1, row: 'C', rack: 3, stockQuantity: 150 },
  { id: '10', name: 'Dish Soap', description: 'Lemon scented dish washing liquid', price: 4.49, categoryId: '4', floor: 1, row: 'D', rack: 1, stockQuantity: 100 },
  { id: '11', name: 'Floor Cleaner', description: 'Multi-surface cleaning solution', price: 5.99, categoryId: '4', floor: 1, row: 'D', rack: 2, stockQuantity: 80 },
  { id: '12', name: 'Laundry Detergent', description: 'Advanced stain removal powder', price: 8.99, categoryId: '4', floor: 1, row: 'D', rack: 3, stockQuantity: 120 },
  { id: '13', name: 'Milk', description: 'Fresh whole milk 1L', price: 2.49, categoryId: '5', floor: 1, row: 'A', rack: 1, stockQuantity: 250 },
  { id: '14', name: 'Cheddar Cheese', description: 'Aged cheese block 200g', price: 4.99, categoryId: '5', floor: 1, row: 'A', rack: 2, stockQuantity: 100 },
  { id: '15', name: 'Greek Yogurt', description: 'Creamy yogurt 500g', price: 3.99, categoryId: '5', floor: 1, row: 'A', rack: 1, stockQuantity: 150 },
  { id: '16', name: 'Potato Chips', description: 'Crispy salted chips', price: 2.99, categoryId: '6', floor: 1, row: 'B', rack: 1, stockQuantity: 200 },
  { id: '17', name: 'Chocolate Cookies', description: 'Chocolate chip cookies pack', price: 3.49, categoryId: '6', floor: 1, row: 'B', rack: 2, stockQuantity: 180 },
  { id: '18', name: 'Frozen Peas', description: 'Garden fresh frozen peas', price: 2.49, categoryId: '7', floor: 1, row: 'C', rack: 8, stockQuantity: 150 },
  { id: '19', name: 'Frozen Pizza', description: 'Cheese and tomato pizza', price: 6.99, categoryId: '7', floor: 1, row: 'C', rack: 9, stockQuantity: 80 },
  { id: '20', name: 'White Bread', description: 'Fresh baked white bread loaf', price: 1.99, categoryId: '8', floor: 1, row: 'D', rack: 8, stockQuantity: 100 },
  { id: '21', name: 'Croissants', description: 'Butter croissants pack of 4', price: 4.49, categoryId: '8', floor: 1, row: 'D', rack: 9, stockQuantity: 60 },
];

export const rackPositions: RackPosition[] = [];

['A', 'B', 'C', 'D'].forEach((row, rowIndex) => {
  for (let rack = 1; rack <= 10; rack++) {
    rackPositions.push({
      floor: 1,
      row,
      rack,
      x: rack,
      y: rowIndex + 1,
    });
  }
});
