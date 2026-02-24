import { useState, useMemo, useCallback } from 'react';
import { Product } from '@/lib/types/product';

function getInitialOptions(product: Product | undefined): Record<string, string> {
  if (!product?.options) return {};
  
  const shouldAutoSelect = product.options.every(option => option.values.length === 1);
  
  if (shouldAutoSelect) {
    const initialOptions: Record<string, string> = {};
    product.options.forEach((option) => {
      if (option.values.length > 0) {
        initialOptions[option.name] = option.values[0];
      }
    });
    return initialOptions;
  }
  
  return {};
}

export function useProductVariants(product: Product | undefined) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(() => 
    getInitialOptions(product)
  );
  const [currentProductId, setCurrentProductId] = useState<string | null>(null);

  // Reset options when product changes
  if (product && product.id !== currentProductId) {
    setCurrentProductId(product.id);
    setSelectedOptions(getInitialOptions(product));
  }

  const selectedVariant = useMemo(() => {
    if (!product?.variants?.edges) return null;
    
    return product.variants.edges.find(({ node }) => {
      return node.selectedOptions.every(
        (option) => selectedOptions[option.name] === option.value
      );
    })?.node ?? null;
  }, [product, selectedOptions]);

  const isOptionValueAvailable = useCallback((optionName: string, value: string): boolean => {
    if (!product?.variants?.edges) return true;
    
    const tempOptions = { ...selectedOptions, [optionName]: value };
    
    return product.variants.edges.some(({ node }) => {
      if (!node.availableForSale) return false;
      
      return node.selectedOptions.every(
        (opt) => tempOptions[opt.name] === opt.value
      );
    });
  }, [product, selectedOptions]);

  const handleOptionChange = useCallback((optionName: string, value: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [optionName]: value,
    }));
  }, []);

  const isValidVariantSelected = useMemo(() => {
    if (!product?.variants?.edges || product.variants.edges.length === 0) {
      return true;
    }
    return selectedVariant !== null && selectedVariant.availableForSale;
  }, [product, selectedVariant]);

  return {
    selectedOptions,
    selectedVariant,
    isOptionValueAvailable,
    handleOptionChange,
    isValidVariantSelected,
  };
}
