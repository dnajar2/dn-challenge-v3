'use client';
import { motion } from 'motion/react';
import { Money } from '@/lib/types/product';

interface ProductPriceProps {
  currentPrice: Money | undefined;
  compareAtPrice: Money | null | undefined;
}

export function ProductPrice({ currentPrice, compareAtPrice }: ProductPriceProps) {
  return (
    <div className='flex items-center gap-3'>
      <motion.p 
        key={currentPrice?.amount}
        layout
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className='text-2xl font-bold text-gray-900'
      >
        {currentPrice && (
          <>
            ${currentPrice.amount}
          </>
        )}
      </motion.p>
      {compareAtPrice && currentPrice && compareAtPrice.amount > currentPrice.amount && (
        <motion.p
          layout
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.1 }}
          className='text-lg font-medium text-gray-500 line-through'
        >
          ${compareAtPrice.amount}
        </motion.p>
      )}
    </div>
  );
}
