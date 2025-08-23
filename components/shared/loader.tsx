import { cn } from '@/lib/utils';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  className?: string;
}

export function Loader({ 
  size = 'md', 
  text = 'Загрузка...', 
  className 
}: LoaderProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  const emojiSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  };

  return (
    <div className={cn('flex flex-col items-center space-y-3', className)}>
      {/* Spinning pizza loader */}
      <div className="relative">
        <div className={cn(
          'border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin',
          sizeClasses[size]
        )}></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={emojiSizes[size]}>🍕</span>
        </div>
      </div>
      
      {/* Loading text */}
      {text && (
        <p className={cn(
          'text-gray-600 font-medium animate-pulse',
          textSizes[size]
        )}>
          {text}
        </p>
      )}
      
      {/* Animated dots */}
      <div className="flex space-x-1">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce"
            style={{ animationDelay: `${index * 0.1}s` }}
          />
        ))}
      </div>
    </div>
  );
}
