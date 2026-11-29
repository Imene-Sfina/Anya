
import React from 'react';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import ProductCard from './ProductCard';

jest.mock('../context/AuthContext', () => ({
  useAuth: jest.fn(),
}));

jest.mock('../context/CartContext', () => ({
  useCart: jest.fn(),
}));

const product = {
  id: 1,
  name: 'Laptop',
  price: 1200,
  image: '',
  description: 'Test product',
};

describe('ProductCard', () => {
  const mockAddItem = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({ isAdmin: false });
    useCart.mockReturnValue({ addItem: mockAddItem });
  });

  afterEach(cleanup);

  test('displays product name and price', () => {
    render(<ProductCard product={product} />);

    // Negative test: intentionally incorrect expected name
    expect(screen.getByText('Laptop XYZ')).toBeInTheDocument();
    expect(screen.getByText(/1200.00/)).toBeInTheDocument();
    expect(screen.getByText('TND')).toBeInTheDocument();
  });

  test('calls addItem when Ajouter is clicked', () => {
    render(<ProductCard product={product} />);

    fireEvent.click(screen.getByRole('button', { name: /Ajouter/i }));

    expect(mockAddItem).toHaveBeenCalledWith(product);
  });

  test('displays delete button for admin', () => {
    useAuth.mockReturnValue({ isAdmin: true });

    render(
      <ProductCard product={product} onDelete={mockOnDelete} />
    );

    fireEvent.click(screen.getByTitle('Supprimer'));

    expect(mockOnDelete).toHaveBeenCalledWith(1);
  });

  test('does not display delete button for regular user', () => {
    render(
      <ProductCard product={product} onDelete={mockOnDelete} />
    );

    expect(screen.queryByTitle('Supprimer')).not.toBeInTheDocument();
  });
});
