import { Loader } from './loader';

interface CartLoaderProps {
  text?: string;
}

export function CartLoader({ text = 'Обновляем корзину...' }: CartLoaderProps) {
  return (
    <div className="flex items-center justify-center py-8">
      <Loader size="sm" text={text} />
    </div>
  );
}

interface ButtonLoaderProps {
  size?: 'sm' | 'md';
}

export function ButtonLoader({ size = 'sm' }: ButtonLoaderProps) {
  const sizeClass = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  
  return (
    <div className={`${sizeClass} border-2 border-white border-t-transparent rounded-full animate-spin`} />
  );
}
