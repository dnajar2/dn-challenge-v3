'use client'
import { useState } from 'react';
import { useCart } from "@/app/context/cart";

export function NavBarComponent() {
  const { totalItems, items, bagTotal, removeFromCart } = useCart();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className='sticky top-0 z-40 w-full flex items-center justify-between px-6 py-4 border-b border-gray-800 bg-black relative' style={{ zIndex: 9999 }}>
      {/* Left */}
      <div className='text-lg font-semibold tracking-tight text-white'>Store</div>

      {/* Right */}
      <div className='relative'>
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          className='flex items-center gap-2 text-sm font-medium text-white hover:text-gray-300 transition-colors cursor-pointer'
        >
          Bag
          {totalItems > 0 && (
            <span className='flex items-center justify-center w-5 h-5 rounded-full bg-gray-900 text-white text-xs'>
              {totalItems}
            </span>
          )}
        </button>

        {isOpen && (
          <div className='absolute right-0 top-full mt-2 w-96 bg-white border border-gray-100 rounded-xl shadow-lg z-50'>
            <div className='p-4 border-b border-gray-100 flex items-center justify-between'>
              <span className='text-sm text-gray-400'>
                Your bag
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className='text-gray-400 hover:text-gray-900 text-xs'
              >
                ✕
              </button>
            </div>

            {items.length === 0 ? (
              <p className='p-4 text-sm text-gray-400'>Your bag is empty.</p>
            ) : (
              <>
                <ul className='divide-y divide-gray-100 max-h-64 overflow-y-auto'>
                  {items.map((item) => {
                    const price = item.variant?.price?.amount ?? item.product.priceRange?.minVariantPrice?.amount ?? 0;
                    const variantTitle = item.variant ? ` (${item.variant.title})` : '';
                    return (
                      <li
                        key={item.variant?.id ?? item.product.id}
                        className='flex items-center justify-between px-4 py-3 text-sm'
                      >
                        <div className='flex flex-col flex-1 mr-2'>
                          <span className='text-gray-800 break-words'>
                            {item.product.title}
                          </span>
                          {item.variant && (
                            <span className='text-xs text-gray-500'>
                              {item.variant.title}
                            </span>
                          )}
                        </div>
                        <span className='text-gray-500 shrink-0 mr-2'>
                          ${price}
                        </span>
                        <span className='text-gray-500 shrink-0 mr-3'>
                          ×{item.quantity}
                        </span>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className='text-gray-300 hover:text-red-500 transition-colors text-xs shrink-0'
                          aria-label={`Remove ${item.product.title}${variantTitle}`}
                        >
                          ✕
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <p className='p-4 text-sm text-gray-400 flex  justify-between'>
                  <span className='font-semibold'>Bag Total:</span>
                  <span>${bagTotal.toFixed(2)}</span>
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
