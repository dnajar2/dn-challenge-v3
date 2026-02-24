import { getProducts } from '@/lib/shopify/data/actions';
import { ProductsListComponet } from "./components/ProductsListComponet";

export default async function Home() {
  const products = await getProducts();

  return (
    <main className='min-h-screen bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        <div className='mb-8'>
          <h1 className='text-3xl font-bold text-gray-900 mb-2'>
            Products
          </h1>
          <p className='text-gray-600'>
            Browse our collection
          </p>
        </div>
        
        {products && <ProductsListComponet products={products} />}
      </div>
    </main>
  );
}
