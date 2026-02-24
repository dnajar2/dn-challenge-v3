'use client';
import { useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { Product } from '@/lib/types/product';
import { useCart } from '@/app/context/cart';
import { useProductVariants } from '@/app/hooks/useProductVariants';
import { ProductImageGallery } from './ProductImageGallery';
import { ProductPrice } from './ProductPrice';
import { VariantSelector } from './VariantSelector';

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    selectedOptions,
    selectedVariant,
    isOptionValueAvailable,
    handleOptionChange,
    isValidVariantSelected,
  } = useProductVariants(product);

  const currentPrice = selectedVariant?.price ?? product?.priceRange.minVariantPrice;
  const compareAtPrice = selectedVariant?.compareAtPrice;

  const handleAddToCart = useCallback(() => {
    setIsAdding(true);
    addToCart(product, selectedVariant, () => {
      setIsAdding(false);
      setIsSuccess(true);
      
      setTimeout(() => {
        setIsSuccess(false);
      }, 2000);
    });
  }, [product, selectedVariant, addToCart]);

  return (
    <div className='flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto'>
      <ProductImageGallery
        productImages={product.images.edges}
        selectedVariant={selectedVariant}
        productTitle={product.title}
      />

      {/* Content */}
      <div className='w-full lg:w-1/2 flex flex-col gap-6'>
        <div>
          <h1 className='text-3xl font-bold text-gray-900 mb-2'>
            {product.title}
          </h1>
          <ProductPrice 
            currentPrice={currentPrice}
            compareAtPrice={compareAtPrice}
          />
        </div>

        {product.description && (
          <p className='text-gray-600 leading-relaxed'>
            {product.description}
          </p>
        )}

        <VariantSelector
          options={product.options || []}
          selectedOptions={selectedOptions}
          onOptionChange={handleOptionChange}
          isOptionValueAvailable={isOptionValueAvailable}
        />

        <motion.button
          onClick={handleAddToCart}
          disabled={isAdding || !isValidVariantSelected || isSuccess}
          whileTap={!isAdding && isValidVariantSelected && !isSuccess ? { scale: 0.98 } : {}}
          whileHover={!isAdding && isValidVariantSelected && !isSuccess ? { scale: 1.02 } : {}}
          animate={{
            backgroundColor: isSuccess ? '#10b981' : '#3b82f6',
          }}
          transition={{ duration: 0.3 }}
          className={`text-white py-4 px-8 rounded-lg text-lg font-semibold disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 ${
            isSuccess ? 'bg-green-500' : 'bg-blue-500 hover:bg-blue-600'
          }`}
        >
          {isSuccess && (
            <motion.svg
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className='w-6 h-6'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M5 13l4 4L19 7'
              />
            </motion.svg>
          )}
          {isAdding ? 'Adding to bag...' : isSuccess ? 'Added!' : !isValidVariantSelected ? 'Select options' : 'Add to bag'}
        </motion.button>
      </div>
    </div>
  );
}
