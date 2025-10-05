export interface Category {
  id: string;
  name: string;
  description?: string | null;
}

export interface Product {
  id: string;
  name: string;
  description?: string | null;
  price: number;
  category_id: string | null;
  floor: number;
  row: string;
  rack: number;
  stock_quantity: number;
  image_url?: string | null;
}

export interface RackPosition {
  id: string;
  floor: number;
  row: string;
  rack: number;
  x_position: number;
  y_position: number;
}

export interface PathStep {
  instruction: string;
  from: string;
  to: string;
}
