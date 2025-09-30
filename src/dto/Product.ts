export interface Price {
  amount: number;
  price?: number;
  currency: 'COP' | 'BBS';
}

export interface Product {
  id: string;
  name: string;
  img?: string;
  brand: string;
  quantity: number;
  price: Price;
  isActive: boolean;
  specs?: {
    weightGr?: number;
    color?: string;
  };
}