export interface Medication {
  id: string;
  name: string;
  strength: string;
  form: string;
  supply: number;
  priceCents: number;
  refills: number;
  status: 'ready' | 'renewal' | 'too-soon';
  prescriber: string;
}

export interface Shipping {
  fullName: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  email: string;
  method: 'standard' | 'express';
}

export interface Order {
  id: string;
  items: Medication[];
  shipping: Shipping;
  subtotal: number;
  shippingCost: number;
  total: number;
  placedAt: string;
}

export const money = (cents: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
    cents / 100,
  );
  
export const shippingFee = (method: Shipping['method']) =>
  method === 'express' ? 799 : 0;
