import { Product, RackPosition, PathStep } from '../types';

export function calculatePath(
  from: { floor: number; row: string; rack: number },
  to: { floor: number; row: string; rack: number },
  rackPositions: RackPosition[]
): PathStep[] {
  const fromPos = rackPositions.find(
    (p) => p.floor === from.floor && p.row === from.row && p.rack === from.rack
  );
  const toPos = rackPositions.find(
    (p) => p.floor === to.floor && p.row === to.row && p.rack === to.rack
  );

  if (!fromPos || !toPos) {
    return [];
  }

  const steps: PathStep[] = [];
  const fromLocation = `Floor ${from.floor}, Row ${from.row}, Rack ${from.rack}`;
  const toLocation = `Floor ${to.floor}, Row ${to.row}, Rack ${to.rack}`;

  if (from.floor !== to.floor) {
    steps.push({
      instruction: `Take stairs/elevator to Floor ${to.floor}`,
      from: fromLocation,
      to: `Floor ${to.floor}`,
    });
  }

  if (from.row !== to.row) {
    steps.push({
      instruction: `Move to Row ${to.row}`,
      from: `Row ${from.row}`,
      to: `Row ${to.row}`,
    });
  }

  if (from.rack !== to.rack) {
    const rackDiff = to.rack - from.rack;
    const direction = rackDiff > 0 ? 'right' : 'left';
    const distance = Math.abs(rackDiff);

    steps.push({
      instruction: `Move ${direction} ${distance} rack${distance > 1 ? 's' : ''}`,
      from: `Rack ${from.rack}`,
      to: `Rack ${to.rack}`,
    });
  }

  if (steps.length === 0) {
    steps.push({
      instruction: 'You are already at this location',
      from: fromLocation,
      to: toLocation,
    });
  }

  return steps;
}

export function getDistanceDescription(
  from: { floor: number; row: string; rack: number },
  to: { floor: number; row: string; rack: number }
): string {
  if (from.floor === to.floor && from.row === to.row && from.rack === to.rack) {
    return 'Current location';
  }

  const parts: string[] = [];

  if (from.floor !== to.floor) {
    parts.push(`${Math.abs(to.floor - from.floor)} floor${Math.abs(to.floor - from.floor) > 1 ? 's' : ''}`);
  }

  if (from.row !== to.row) {
    parts.push(`${Math.abs(to.row.charCodeAt(0) - from.row.charCodeAt(0))} row${Math.abs(to.row.charCodeAt(0) - from.row.charCodeAt(0)) > 1 ? 's' : ''}`);
  }

  if (from.rack !== to.rack) {
    parts.push(`${Math.abs(to.rack - from.rack)} rack${Math.abs(to.rack - from.rack) > 1 ? 's' : ''}`);
  }

  return parts.join(' + ') + ' away';
}
