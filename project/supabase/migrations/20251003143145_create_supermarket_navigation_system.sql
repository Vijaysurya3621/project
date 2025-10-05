/*
  # Smart Supermarket Navigation System Database Schema

  ## Overview
  Creates a complete database schema for a supermarket product navigation system that helps customers
  find products quickly by displaying exact locations (floor, row, rack) and providing path navigation.

  ## New Tables

  ### `categories`
  Stores product categories for filtering (e.g., Cleaning, Personal Care, Grocery, Beverages)
  - `id` (uuid, primary key) - Unique identifier for each category
  - `name` (text, unique) - Category name (e.g., "Grocery", "Beverages")
  - `description` (text, nullable) - Optional category description
  - `created_at` (timestamptz) - Timestamp of creation

  ### `products`
  Stores all supermarket products with their location and pricing information
  - `id` (uuid, primary key) - Unique identifier for each product
  - `name` (text) - Product name (e.g., "Dhal", "Rice", "Milk")
  - `description` (text, nullable) - Product description
  - `price` (numeric) - Product price
  - `category_id` (uuid, foreign key) - Reference to categories table
  - `floor` (integer) - Floor number where product is located
  - `row` (text) - Row identifier (e.g., "A", "B", "C")
  - `rack` (integer) - Rack number within the row
  - `stock_quantity` (integer) - Current stock quantity
  - `image_url` (text, nullable) - Optional product image URL
  - `created_at` (timestamptz) - Timestamp of creation
  - `updated_at` (timestamptz) - Timestamp of last update

  ### `rack_positions`
  Stores the physical layout of racks for path navigation calculations
  - `id` (uuid, primary key) - Unique identifier
  - `floor` (integer) - Floor number
  - `row` (text) - Row identifier
  - `rack` (integer) - Rack number
  - `x_position` (integer) - X coordinate for path calculation
  - `y_position` (integer) - Y coordinate for path calculation
  - `created_at` (timestamptz) - Timestamp of creation

  ## Security
  - Enable Row Level Security (RLS) on all tables
  - Public read access for all users (supermarket customers need to browse products)
  - No write access for public users (only admins can modify data through separate admin interface)

  ## Indexes
  - Index on products.name for fast search
  - Index on products.category_id for category filtering
  - Index on products floor, row, rack for location queries
  - Unique index on rack_positions (floor, row, rack) for efficient lookups

  ## Sample Data
  - 8 product categories (Grocery, Beverages, Personal Care, Cleaning, Dairy, Snacks, Frozen Foods, Bakery)
  - 21 sample products distributed across all categories
  - Rack positions for Floor 1, Rows A-D, Racks 1-10 (40 total positions)

  ## Notes
  1. The rack_positions table enables calculating the shortest path between two locations
  2. Products table includes stock_quantity to show availability
  3. All tables use timestamptz for proper timezone handling
  4. Prices use numeric type for precise decimal calculations
  5. RLS policies allow public read access since this is a customer-facing application
*/

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text UNIQUE NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text,
  price numeric(10, 2) NOT NULL DEFAULT 0,
  category_id uuid REFERENCES categories(id) ON DELETE SET NULL,
  floor integer NOT NULL DEFAULT 1,
  row text NOT NULL DEFAULT 'A',
  rack integer NOT NULL DEFAULT 1,
  stock_quantity integer NOT NULL DEFAULT 0,
  image_url text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create rack_positions table for navigation
CREATE TABLE IF NOT EXISTS rack_positions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  floor integer NOT NULL,
  row text NOT NULL,
  rack integer NOT NULL,
  x_position integer NOT NULL,
  y_position integer NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(floor, row, rack)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_location ON products(floor, row, rack);
CREATE INDEX IF NOT EXISTS idx_rack_positions_location ON rack_positions(floor, row, rack);

-- Enable Row Level Security
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE rack_positions ENABLE ROW LEVEL SECURITY;

-- RLS Policies: Public read access for all users (customers browsing the supermarket)
CREATE POLICY "Anyone can view categories"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  USING (true);

CREATE POLICY "Anyone can view rack positions"
  ON rack_positions FOR SELECT
  USING (true);

-- Insert sample categories
INSERT INTO categories (name, description) VALUES
  ('Grocery', 'Essential food items like rice, flour, pulses'),
  ('Beverages', 'Drinks including water, juices, soft drinks'),
  ('Personal Care', 'Health and hygiene products'),
  ('Cleaning', 'Household cleaning supplies'),
  ('Dairy', 'Milk, cheese, yogurt and dairy products'),
  ('Snacks', 'Chips, cookies, and snack items'),
  ('Frozen Foods', 'Frozen vegetables, meat, and ready meals'),
  ('Bakery', 'Bread, cakes, and baked goods')
ON CONFLICT (name) DO NOTHING;

-- Insert sample rack positions for Floor 1, Rows A-D, Racks 1-10
INSERT INTO rack_positions (floor, row, rack, x_position, y_position)
SELECT 1, row_letter, rack_num, rack_num, 
  CASE row_letter
    WHEN 'A' THEN 1
    WHEN 'B' THEN 2
    WHEN 'C' THEN 3
    WHEN 'D' THEN 4
  END
FROM 
  unnest(ARRAY['A', 'B', 'C', 'D']) AS row_letter,
  generate_series(1, 10) AS rack_num
ON CONFLICT (floor, row, rack) DO NOTHING;

-- Insert sample products with realistic supermarket items
INSERT INTO products (name, description, price, category_id, floor, row, rack, stock_quantity) VALUES
  ('Toor Dhal', 'Premium quality yellow lentils', 5.99, (SELECT id FROM categories WHERE name = 'Grocery'), 1, 'A', 5, 150),
  ('Basmati Rice', 'Long grain aromatic rice', 12.99, (SELECT id FROM categories WHERE name = 'Grocery'), 1, 'A', 3, 200),
  ('Whole Wheat Flour', 'Stone ground atta', 4.49, (SELECT id FROM categories WHERE name = 'Grocery'), 1, 'A', 4, 180),
  ('Mineral Water', 'Pure drinking water 1L', 0.99, (SELECT id FROM categories WHERE name = 'Beverages'), 1, 'B', 7, 500),
  ('Orange Juice', 'Fresh squeezed 100% juice', 3.99, (SELECT id FROM categories WHERE name = 'Beverages'), 1, 'B', 8, 120),
  ('Cola Soft Drink', 'Carbonated beverage 2L', 2.49, (SELECT id FROM categories WHERE name = 'Beverages'), 1, 'B', 9, 300),
  ('Shampoo', 'Hair care shampoo 500ml', 6.99, (SELECT id FROM categories WHERE name = 'Personal Care'), 1, 'C', 2, 90),
  ('Toothpaste', 'Mint fresh toothpaste', 3.49, (SELECT id FROM categories WHERE name = 'Personal Care'), 1, 'C', 1, 200),
  ('Hand Soap', 'Antibacterial liquid soap', 2.99, (SELECT id FROM categories WHERE name = 'Personal Care'), 1, 'C', 3, 150),
  ('Dish Soap', 'Lemon scented dish washing liquid', 4.49, (SELECT id FROM categories WHERE name = 'Cleaning'), 1, 'D', 1, 100),
  ('Floor Cleaner', 'Multi-surface cleaning solution', 5.99, (SELECT id FROM categories WHERE name = 'Cleaning'), 1, 'D', 2, 80),
  ('Laundry Detergent', 'Advanced stain removal powder', 8.99, (SELECT id FROM categories WHERE name = 'Cleaning'), 1, 'D', 3, 120),
  ('Milk', 'Fresh whole milk 1L', 2.49, (SELECT id FROM categories WHERE name = 'Dairy'), 1, 'A', 1, 250),
  ('Cheddar Cheese', 'Aged cheese block 200g', 4.99, (SELECT id FROM categories WHERE name = 'Dairy'), 1, 'A', 2, 100),
  ('Greek Yogurt', 'Creamy yogurt 500g', 3.99, (SELECT id FROM categories WHERE name = 'Dairy'), 1, 'A', 1, 150),
  ('Potato Chips', 'Crispy salted chips', 2.99, (SELECT id FROM categories WHERE name = 'Snacks'), 1, 'B', 1, 200),
  ('Chocolate Cookies', 'Chocolate chip cookies pack', 3.49, (SELECT id FROM categories WHERE name = 'Snacks'), 1, 'B', 2, 180),
  ('Frozen Peas', 'Garden fresh frozen peas', 2.49, (SELECT id FROM categories WHERE name = 'Frozen Foods'), 1, 'C', 8, 150),
  ('Frozen Pizza', 'Cheese and tomato pizza', 6.99, (SELECT id FROM categories WHERE name = 'Frozen Foods'), 1, 'C', 9, 80),
  ('White Bread', 'Fresh baked white bread loaf', 1.99, (SELECT id FROM categories WHERE name = 'Bakery'), 1, 'D', 8, 100),
  ('Croissants', 'Butter croissants pack of 4', 4.49, (SELECT id FROM categories WHERE name = 'Bakery'), 1, 'D', 9, 60)
ON CONFLICT DO NOTHING;