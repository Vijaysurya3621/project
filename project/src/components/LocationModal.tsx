import { X, MapPin, Navigation } from 'lucide-react';
import { Product, RackPosition, PathStep } from '../types';
import { useState } from 'react';
import { calculatePath } from '../utils/navigation';

interface LocationModalProps {
  product: Product;
  rackPositions: RackPosition[];
  onClose: () => void;
}

export function LocationModal({ product, rackPositions, onClose }: LocationModalProps) {
  const [currentLocation, setCurrentLocation] = useState({ floor: 1, row: 'A', rack: 1 });
  const [pathSteps, setPathSteps] = useState<PathStep[]>([]);

  const handleGetDirections = () => {
    const steps = calculatePath(currentLocation, product, rackPositions);
    setPathSteps(steps);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <h2 className="text-2xl font-bold text-gray-900">Product Location</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-6 mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
            <p className="text-gray-600 mb-4">{product.description}</p>
            <div className="flex items-center gap-2 text-emerald-700 font-semibold text-lg">
              <MapPin className="w-6 h-6" />
              <span>Floor {product.floor} • Row {product.row} • Rack {product.rack}</span>
            </div>
          </div>

          <div className="bg-white border-2 border-emerald-200 rounded-xl p-6 mb-6">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Navigation className="w-5 h-5 text-emerald-600" />
              Set Your Current Location
            </h4>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Floor</label>
                <select
                  value={currentLocation.floor}
                  onChange={(e) => setCurrentLocation({ ...currentLocation, floor: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value={1}>Floor 1</option>
                  <option value={2}>Floor 2</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Row</label>
                <select
                  value={currentLocation.row}
                  onChange={(e) => setCurrentLocation({ ...currentLocation, row: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {['A', 'B', 'C', 'D'].map((row) => (
                    <option key={row} value={row}>Row {row}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Rack</label>
                <select
                  value={currentLocation.rack}
                  onChange={(e) => setCurrentLocation({ ...currentLocation, rack: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((rack) => (
                    <option key={rack} value={rack}>Rack {rack}</option>
                  ))}
                </select>
              </div>
            </div>
            <button
              onClick={handleGetDirections}
              className="mt-4 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition flex items-center justify-center gap-2"
            >
              <Navigation className="w-5 h-5" />
              Get Directions
            </button>
          </div>

          {pathSteps.length > 0 && (
            <div className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-xl p-6">
              <h4 className="font-semibold text-gray-900 mb-4 text-lg">Step-by-Step Directions</h4>
              <div className="space-y-3">
                {pathSteps.map((step, index) => (
                  <div key={index} className="flex gap-3">
                    <div className="flex-shrink-0 w-8 h-8 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1 bg-white rounded-lg p-4 shadow-sm">
                      <p className="font-medium text-gray-900">{step.instruction}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        {step.from} → {step.to}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
