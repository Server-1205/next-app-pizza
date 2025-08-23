export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-lg shadow-sm border animate-pulse">
      {/* Image skeleton */}
      <div className="w-full h-48 bg-gray-200 rounded-t-lg"></div>
      
      <div className="p-4 space-y-3">
        {/* Title skeleton */}
        <div className="h-5 bg-gray-200 rounded w-3/4"></div>
        
        {/* Description skeleton */}
        <div className="space-y-2">
          <div className="h-3 bg-gray-200 rounded w-full"></div>
          <div className="h-3 bg-gray-200 rounded w-2/3"></div>
        </div>
        
        {/* Price and button skeleton */}
        <div className="flex items-center justify-between pt-2">
          <div className="h-6 bg-gray-200 rounded w-16"></div>
          <div className="h-9 bg-gray-200 rounded w-24"></div>
        </div>
      </div>
    </div>
  );
}

export function ProductListSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

export function CategorySkeleton() {
  return (
    <div className="flex space-x-2 overflow-x-auto pb-2">
      {Array.from({ length: 6 }).map((_, index) => (
        <div 
          key={index}
          className="h-10 bg-gray-200 rounded-full animate-pulse flex-shrink-0"
          style={{ width: `${Math.random() * 40 + 80}px` }}
        />
      ))}
    </div>
  );
}
