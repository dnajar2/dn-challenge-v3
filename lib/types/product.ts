export type Money = {
  amount: number;
  currencyCode: string;
};

export type Image = {
  id: string;
  url: string;
  altText: string | null;
};

export type SelectedOption = {
  name: string;
  value: string;
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  compareAtPrice: Money | null;
  selectedOptions: SelectedOption[];
  image: Image | null;
};

export type ProductOption = {
  id: string;
  name: string;
  values: string[];
};

export type Product = {
  id: string;
  title: string;
  handle: string;
  description: string;
  priceRange: {
    minVariantPrice: Money;
  };
  images: {
    edges: Array<{
      node: Image;
    }>;
  };
  options?: ProductOption[];
  variants?: {
    edges: Array<{
      node: ProductVariant;
    }>;
  };
};
