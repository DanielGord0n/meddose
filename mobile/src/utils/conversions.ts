// conversions.ts
// Utility functions for weight and height conversions

// Weight conversions
export function convertWeight(value: number, from: 'kg' | 'lbs', to: 'kg' | 'lbs'): number {
  if (from === to) return value;
  if (from === 'kg' && to === 'lbs') {
    return Math.round((value * 2.20462) * 10) / 10; // 1 kg = 2.20462 lbs
  }
  if (from === 'lbs' && to === 'kg') {
    return Math.round((value / 2.20462) * 10) / 10;
  }
  return value;
}

// Height conversions
export function convertHeight(value: number, from: 'cm' | 'ft', to: 'cm' | 'ft'): number {
  if (from === to) return value;
  if (from === 'cm' && to === 'ft') {
    // 1 inch = 2.54 cm, 1 ft = 12 in = 30.48 cm
    return Math.round((value / 30.48) * 100) / 100; // returns feet as decimal
  }
  if (from === 'ft' && to === 'cm') {
    return Math.round((value * 30.48) * 10) / 10;
  }
  return value;
}

// Helper: Convert decimal feet to feet/inches string (e.g., 5.75 -> 5'9")
export function feetDecimalToString(feetDecimal: number): string {
  const feet = Math.floor(feetDecimal);
  const inches = Math.round((feetDecimal - feet) * 12);
  return `${feet}'${inches}\"`;
}

// Helper: Convert feet/inches string (e.g., 5'9") to decimal feet
export function feetStringToDecimal(feetString: string): number {
  const match = feetString.match(/(\d+)'(\d+)"/);
  if (!match) return 0;
  const feet = parseInt(match[1], 10);
  const inches = parseInt(match[2], 10);
  return feet + inches / 12;
}