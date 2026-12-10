import type { Medication, Order, Shipping } from '../types';
import { shippingFee } from '../types';

export async function fetchMedications(): Promise<Medication[]> {
  const response = await fetch(
    `${import.meta.env.BASE_URL}api/medications.json`,
  );
  if (!response.ok)
    throw new Error('Unable to load medications. Please try again.');
  return response.json();
}

export async function submitOrder(
  items: Medication[],
  shipping: Shipping,
): Promise<Order> {
  await new Promise((resolve) => setTimeout(resolve, 450));
  if (
    !items.length ||
    items.some((item) => item.status !== 'ready' || item.refills < 1)
  )
    throw new Error('One or more prescriptions are not eligible for refill.');
  const subtotal = items.reduce((sum, item) => sum + item.priceCents, 0);
  const shippingCost = shippingFee(shipping.method);
  return {
    id: `DEMO-${(globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2)).slice(0, 8).toUpperCase()}`,
    items,
    shipping,
    subtotal,
    shippingCost,
    total: subtotal + shippingCost,
    placedAt: new Date().toISOString(),
  };
}
