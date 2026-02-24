export default function ProductLoading() {
  return (
    <main className='min-h-screen bg-white'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
        {/* Back button skeleton */}
        <div className='h-5 w-32 bg-gray-200 rounded animate-pulse mb-8' />
        
        <div className='flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto'>
          {/* Image skeleton */}
          <div className='w-full lg:w-1/2 aspect-square bg-gray-200 rounded-lg animate-pulse' />

          {/* Content skeleton */}
          <div className='w-full lg:w-1/2 flex flex-col gap-6'>
            {/* Title */}
            <div className='space-y-2'>
              <div className='h-8 bg-gray-200 rounded animate-pulse w-3/4' />
              <div className='h-7 bg-gray-200 rounded animate-pulse w-1/4' />
            </div>

            {/* Description */}
            <div className='space-y-2'>
              <div className='h-4 bg-gray-200 rounded animate-pulse w-full' />
              <div className='h-4 bg-gray-200 rounded animate-pulse w-5/6' />
              <div className='h-4 bg-gray-200 rounded animate-pulse w-4/6' />
            </div>

            {/* Options skeleton */}
            <div className='space-y-3'>
              <div className='h-4 bg-gray-200 rounded animate-pulse w-16' />
              <div className='flex gap-2'>
                <div className='h-12 w-20 bg-gray-200 rounded-lg animate-pulse' />
                <div className='h-12 w-20 bg-gray-200 rounded-lg animate-pulse' />
                <div className='h-12 w-20 bg-gray-200 rounded-lg animate-pulse' />
              </div>
            </div>

            {/* Button skeleton */}
            <div className='h-14 bg-gray-200 rounded-lg animate-pulse' />
          </div>
        </div>
      </div>
    </main>
  );
}
