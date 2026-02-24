'use client';
import { motion } from 'motion/react';
import { ProductOption } from '@/lib/types/product';

interface VariantSelectorProps {
  options: ProductOption[];
  selectedOptions: Record<string, string>;
  onOptionChange: (optionName: string, value: string) => void;
  isOptionValueAvailable: (optionName: string, value: string) => boolean;
}

export function VariantSelector({ 
  options, 
  selectedOptions, 
  onOptionChange, 
  isOptionValueAvailable 
}: VariantSelectorProps) {
  // Only show if there are options with multiple values
  if (!options || options.length === 0 || !options.some(option => option.values.length > 1)) {
    return null;
  }

  return (
    <div className='flex flex-col gap-4 py-2'>
      {options.map((option) => {
        // Only show options that have multiple values
        if (option.values.length <= 1) return null;
        
        return (
          <div key={option.id} className='flex flex-col gap-2'>
            <label className='text-sm font-medium text-gray-700'>
              {option.name}
            </label>
            <div className='flex flex-wrap gap-2'>
              {option.values.map((value) => {
                const isSelected = selectedOptions[option.name] === value;
                const isAvailable = isOptionValueAvailable(option.name, value);
                return (
                  <motion.button
                    key={value}
                    onClick={() => onOptionChange(option.name, value)}
                    disabled={!isAvailable}
                    whileTap={isAvailable ? { scale: 0.95 } : {}}
                    whileHover={isAvailable ? { scale: 1.02 } : {}}
                    transition={{ duration: 0.15 }}
                    className={`px-4 py-2 text-sm font-medium rounded-lg border-2 transition-all ${
                      isSelected
                        ? 'border-gray-900 bg-gray-900 text-white'
                        : isAvailable
                        ? 'border-gray-200 bg-white text-gray-900 hover:border-gray-400'
                        : 'border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed line-through'
                    }`}
                  >
                    {value}
                  </motion.button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
