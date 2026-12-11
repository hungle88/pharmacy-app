import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Summary } from './Summary';

function amountFor(summary: HTMLElement, label: string) {
  const amount = within(summary).getByText(label).nextElementSibling;
  if (!amount) throw new Error(`Missing amount for "${label}".`);
  return amount;
}

describe('Summary', () => {
  it('shows the subtotal, free shipping, and estimated total by default', () => {
    render(<Summary subtotal={1234} />);

    const summary = screen.getByRole('complementary', {
      name: 'Order summary',
    });

    expect(amountFor(summary, 'Medication subtotal')).toHaveTextContent(
      '$12.34',
    );
    expect(within(summary).getByText('Free')).toBeInTheDocument();
    expect(amountFor(summary, 'Estimated total')).toHaveTextContent('$12.34');
    expect(
      within(summary).getByText('Illustrative prices only. No actual charges.'),
    ).toBeInTheDocument();
  });

  it('adds shipping to the estimated total', () => {
    render(<Summary subtotal={1234} shipping={799} />);

    const summary = screen.getByRole('complementary', {
      name: 'Order summary',
    });

    expect(amountFor(summary, 'Shipping')).toHaveTextContent('$7.99');
    expect(amountFor(summary, 'Estimated total')).toHaveTextContent('$20.33');
  });
});
