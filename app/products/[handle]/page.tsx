import { fetchProductByHandle } from '@/lib/shopify/data/actions';
import { ProductDetail } from '@/app/components/ProductDetail';
import { notFound } from 'next/navigation';
import Link from 'next/link';

interface ProductPageProps {
  params: Promise<{
    handle: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { handle } = await params;
  const product = await fetchProductByHandle(handle);

  if (!product) {
    notFound();
  }

  return (
    <main className='min-h-screen bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <Link 
          href='/' 
          className='inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-8 transition-colors'
        >
          <svg className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 19l-7-7 7-7' />
          </svg>
          Back to products
        </Link>
        
        <ProductDetail product={product} />
      </div>
    </main>
  );
}
