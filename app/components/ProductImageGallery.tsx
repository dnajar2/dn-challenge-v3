'use client';
import { useState, useMemo, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Image as ImageType, ProductVariant } from '@/lib/types/product';

interface ProductImageGalleryProps {
  productImages: Array<{ node: ImageType }>;
  selectedVariant: ProductVariant | null;
  productTitle: string;
}

export function ProductImageGallery({ productImages, selectedVariant, productTitle }: ProductImageGalleryProps) {
  const [manualImageIndex, setManualImageIndex] = useState<number | null>(null);
  const prevVariantIdRef = useRef<string | null>(null);

  const allImages = useMemo(() => {
    if (!productImages) return [];
    const images = productImages.map(edge => edge.node);
    
    if (selectedVariant?.image) {
      const variantImageExists = images.some(img => img.id === selectedVariant.image?.id);
      if (!variantImageExists && selectedVariant.image) {
        return [selectedVariant.image, ...images];
      }
    }
    return images;
  }, [productImages, selectedVariant]);

  // Determine which image to show
  const selectedImageIndex = useMemo(() => {
    const currentVariantId = selectedVariant?.id ?? null;
    
    // Reset manual selection when variant changes
    if (currentVariantId !== prevVariantIdRef.current) {
      prevVariantIdRef.current = currentVariantId;
      setManualImageIndex(null);
    }
    
    // Use manual selection if set
    if (manualImageIndex !== null) {
      return manualImageIndex;
    }
    
    // Auto-select variant image
    if (selectedVariant?.image && allImages.length > 0) {
      const variantImageIndex = allImages.findIndex(img => img.id === selectedVariant.image?.id);
      if (variantImageIndex !== -1) {
        return variantImageIndex;
      }
    }
    
    return 0;
  }, [selectedVariant, allImages, manualImageIndex]);

  const currentImage = allImages[selectedImageIndex] ?? allImages[0];
  
  const handleThumbnailClick = (index: number) => {
    setManualImageIndex(index);
  };

  return (
    <div className='w-full md:w-1/2 flex flex-col gap-3'>
      {/* Main Image */}
      <div className='relative aspect-square bg-gray-50 rounded-lg overflow-hidden'>
        {currentImage && (
          <motion.div
            key={currentImage.url}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className='relative w-full h-full'
          >
            <Image
              src={currentImage.url}
              alt={currentImage.altText || productTitle}
              fill
              className='object-cover'
            />
          </motion.div>
        )}
      </div>
      
      {/* Thumbnail Gallery */}
      {allImages.length > 1 && (
        <div className='flex gap-2 overflow-x-auto pb-2'>
          {allImages.map((image, index) => (
            <motion.button
              key={image.id}
              onClick={() => handleThumbnailClick(index)}
              className='relative flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-all'
              animate={{
                borderColor: selectedImageIndex === index ? '#111827' : '#e5e7eb',
                scale: selectedImageIndex === index ? 1 : 0.95,
              }}
              whileHover={{ scale: 1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.2 }}
            >
              <Image
                src={image.url}
                alt={image.altText || `${productTitle} thumbnail ${index + 1}`}
                fill
                className='object-cover'
              />
              {selectedImageIndex === index && (
                <motion.div
                  layoutId='thumbnail-indicator'
                  className='absolute inset-0 border-2 border-gray-900 rounded-lg'
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}
