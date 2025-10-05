import { ShoppingCart } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold">Smart Supermarket</h1>
              <p className="text-sm text-emerald-100">Find products instantly</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
