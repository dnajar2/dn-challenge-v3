export default function Loading() {
  return (
    <main className='min-h-screen bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        {/* Title skeleton */}
        <div className='mb-8'>
          <div className='h-8 w-48 bg-gray-200 rounded animate-pulse mb-2' />
          <div className='h-5 w-32 bg-gray-200 rounded animate-pulse' />
        </div>

        {/* Product grid skeleton */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full'>
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className='flex flex-col rounded-xl overflow-hidden border border-gray-100 shadow-sm bg-white'
            >
              <div className='aspect-square bg-gray-200 animate-pulse' />
              <div className='flex flex-col gap-2 p-4'>
                <div className='h-4 bg-gray-200 rounded animate-pulse w-3/4' />
                <div className='h-4 bg-gray-200 rounded animate-pulse w-1/3' />
              </div>
              <div className='mx-4 mb-4 h-9 bg-gray-200 rounded-lg animate-pulse' />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
