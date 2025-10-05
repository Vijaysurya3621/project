export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      categories: {
        Row: {
          id: string
          name: string
          description: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          created_at?: string
        }
      }
      products: {
        Row: {
          id: string
          name: string
          description: string | null
          price: number
          category_id: string | null
          floor: number
          row: string
          rack: number
          stock_quantity: number
          image_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          price?: number
          category_id?: string | null
          floor?: number
          row?: string
          rack?: number
          stock_quantity?: number
          image_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          price?: number
          category_id?: string | null
          floor?: number
          row?: string
          rack?: number
          stock_quantity?: number
          image_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      rack_positions: {
        Row: {
          id: string
          floor: number
          row: string
          rack: number
          x_position: number
          y_position: number
          created_at: string
        }
        Insert: {
          id?: string
          floor: number
          row: string
          rack: number
          x_position: number
          y_position: number
          created_at?: string
        }
        Update: {
          id?: string
          floor?: number
          row?: string
          rack?: number
          x_position?: number
          y_position?: number
          created_at?: string
        }
      }
    }
  }
}
