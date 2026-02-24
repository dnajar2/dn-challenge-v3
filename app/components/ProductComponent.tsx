'use client';
import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Product } from "@/lib/types/product";
import { useCart } from "@/app/context/cart";
import { useProductVariants } from "@/app/hooks/useProductVariants";
import { ProductImageGallery } from "./ProductImageGallery";
import { ProductPrice } from "./ProductPrice";
import { VariantSelector } from "./VariantSelector";

interface ProductComponentProps {
  product?: Product;
  isOpen: boolean;
  isLoading: boolean;
  onClose: () => void;
}

function ProductSkeleton() {
  return (
    <div className="flex flex-col md:flex-row w-full overflow-hidden">
      {/* Image skeleton */}
      <div className="w-full md:w-1/2 aspect-square bg-gray-200 animate-pulse" />

      {/* Content skeleton */}
      <div className="w-full md:w-1/2 p-6 flex flex-col gap-4">
        <div className="h-6 bg-gray-200 rounded animate-pulse w-3/4" />
        <div className="h-5 bg-gray-200 rounded animate-pulse w-1/4" />
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded animate-pulse w-full" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-4/6" />
        </div>
        <div className="h-10 bg-gray-200 rounded animate-pulse mt-auto" />
      </div>
    </div>
  );
}

export function ProductComponent({ product, isOpen, isLoading, onClose }: ProductComponentProps) {
  const { addToCart } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  const {
    selectedOptions,
    selectedVariant,
    isOptionValueAvailable,
    handleOptionChange,
    isValidVariantSelected,
  } = useProductVariants(product);

  const currentPrice = selectedVariant?.price ?? product?.priceRange.minVariantPrice;
  const compareAtPrice = selectedVariant?.compareAtPrice;

  const handleAddToCart = useCallback((product: Product) => {
    setIsAdding(true);
    addToCart(product, selectedVariant, () => {
      setIsAdding(false);
      setIsSuccess(true);
      
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 1500);
    });
  }, [selectedVariant, addToCart, onClose]);

  useEffect(() => {
    if (isOpen) {
      previousActiveElementRef.current = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';
      
      setTimeout(() => {
        modalRef.current?.focus();
      }, 100);
    } else {
      document.body.style.overflow = '';
      
      if (previousActiveElementRef.current) {
        previousActiveElementRef.current.focus();
        previousActiveElementRef.current = null;
      }
    }
    
    return () => { 
      document.body.style.overflow = ''; 
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'
          onClick={onClose}
        >
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className='relative bg-white rounded-lg w-full max-w-2xl mx-4 overflow-hidden flex flex-col md:flex-row max-h-[90dvh] md:max-h-none outline-none'
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === 'Tab') {
                const focusableElements = modalRef.current?.querySelectorAll(
                  'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                if (!focusableElements || focusableElements.length === 0) return;
                
                const firstElement = focusableElements[0] as HTMLElement;
                const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;
                
                if (e.shiftKey) {
                  if (document.activeElement === firstElement) {
                    e.preventDefault();
                    lastElement.focus();
                  }
                } else {
                  if (document.activeElement === lastElement) {
                    e.preventDefault();
                    firstElement.focus();
                  }
                }
              }
            }}
          >
        {/* Close button */}
        <button
          onClick={onClose}
          className='absolute top-3 right-3 z-10 text-gray-500 hover:text-gray-900'
          aria-label='Close'
        >
          ✕
        </button>

        {isLoading || !product ? (
          <ProductSkeleton />
        ) : (
          <>
            <ProductImageGallery
              productImages={product.images.edges}
              selectedVariant={selectedVariant}
              productTitle={product.title}
            />

            {/* Content */}
            <div className='w-full md:w-1/2 p-6 flex flex-col gap-4 overflow-y-auto'>
              <h2 className='text-xl font-semibold text-black'>
                {product.title}
              </h2>
              
              <ProductPrice 
                currentPrice={currentPrice}
                compareAtPrice={compareAtPrice}
              />
              <p className='text-gray-600 text-sm line-clamp-3'>
                {product.description || 'No description available'}
              </p>

              <VariantSelector
                options={product.options || []}
                selectedOptions={selectedOptions}
                onOptionChange={handleOptionChange}
                isOptionValueAvailable={isOptionValueAvailable}
              />

              <motion.button
                onClick={() => handleAddToCart(product)}
                disabled={isAdding || !isValidVariantSelected || isSuccess}
                whileTap={!isAdding && isValidVariantSelected && !isSuccess ? { scale: 0.98 } : {}}
                whileHover={!isAdding && isValidVariantSelected && !isSuccess ? { scale: 1.02 } : {}}
                animate={{
                  backgroundColor: isSuccess ? '#10b981' : '#3b82f6',
                }}
                transition={{ duration: 0.3 }}
                className={`text-white py-2 px-4 rounded mt-auto disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 ${
                  isSuccess ? 'bg-green-500' : 'bg-blue-500 hover:bg-blue-600'
                }`}
              >
                {isSuccess && (
                  <motion.svg
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className='w-5 h-5'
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
          </>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
