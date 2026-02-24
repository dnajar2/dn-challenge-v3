'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types/product';

export function ProductCard({
  product,
  onQuickView,
  isLoadingQuickView,
}: {
  product: Product;
  onQuickView: (id: string) => void;
  isLoadingQuickView: boolean;
}) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <div className='group relative flex flex-col rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow bg-white'>
      {/* Image */}
      <Link href={`/products/${product.handle}`} className='relative aspect-square overflow-hidden bg-gray-50 block'>
        {!imgLoaded && (
          <div className='absolute inset-0 bg-gray-200 animate-pulse' />
        )}
        <Image
          src={product.images.edges[0].node.url}
          alt={product.images.edges[0].node.altText || product.title}
          fill
          className={`object-cover group-hover:scale-105 transition-transform duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => setImgLoaded(true)}
        />
      </Link>

      {/* Info */}
      <div className='flex flex-col gap-1 p-4'>
        <Link href={`/products/${product.handle}`} className='text-sm font-medium text-gray-900 truncate hover:text-blue-600 transition-colors'>
          {product.title}
        </Link>
        <p className='text-sm text-gray-500'>
          ${product.priceRange.minVariantPrice.amount}{' '}
          {product.priceRange.minVariantPrice.currencyCode}
        </p>
      </div>

      {/* Quick View */}
      <button
        onClick={() => onQuickView(product.id)}
        disabled={isLoadingQuickView}
        className='mx-4 mb-4 rounded-lg border border-gray-900 py-2 text-sm font-medium text-gray-900 hover:bg-gray-900 hover:text-white transition-colors disabled:opacity-50'
      >
        {isLoadingQuickView ? 'Loading...' : 'Quick View'}
      </button>
    </div>
  );
}