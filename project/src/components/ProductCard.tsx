import { MapPin, Package } from 'lucide-react';
import { Product, Category } from '../types';

interface ProductCardProps {
  product: Product;
  category?: Category;
  onShowLocation: (product: Product) => void;
}

export function ProductCard({ product, category, onShowLocation }: ProductCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition border border-gray-100 overflow-hidden">
      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{product.name}</h3>
            {category && (
              <span className="inline-block px-2 py-1 text-xs font-medium bg-emerald-50 text-emerald-700 rounded">
                {category.name}
              </span>
            )}
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-emerald-600">${product.price.toFixed(2)}</p>
          </div>
        </div>

        {product.description && (
          <p className="text-sm text-gray-600 mb-4">{product.description}</p>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span className="font-medium">
                Floor {product.floor} • Row {product.row} • Rack {product.rack}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1 text-sm">
            <Package className="w-4 h-4 text-gray-400" />
            <span className={product.stock_quantity > 50 ? 'text-green-600' : 'text-orange-600'}>
              {product.stock_quantity > 0 ? `${product.stock_quantity} in stock` : 'Out of stock'}
            </span>
          </div>

          <button
            onClick={() => onShowLocation(product)}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg transition"
          >
            Get Directions
          </button>
        </div>
      </div>
    </div>
  );
}
