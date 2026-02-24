'use client';
import { useState, useTransition } from 'react';
import { Product } from '@/lib/types/product';
import { fetchProduct } from '@/lib/shopify/data/actions';
import { ProductCard } from './ProductCardComponent';
import { ProductComponent } from './ProductComponent';

export function ProductsListComponet({ products }: { products: Product[] }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  const handleQuickView = (productId: string) => {
    setSelectedProduct(null);
    setLoadingId(productId);
    setIsModalOpen(true);
    startTransition(async () => {
      const product = await fetchProduct(productId);
      setLoadingId(null);
      if (product) setSelectedProduct(product);
    });
  };

  const handleClose = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <>
      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full'>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={handleQuickView}
            isLoadingQuickView={loadingId === product.id}
          />
        ))}
      </div>
      <ProductComponent
        product={selectedProduct ?? undefined}
        isOpen={isModalOpen}
        isLoading={!selectedProduct && isModalOpen}
        onClose={handleClose}
      />
    </>
  );
}
