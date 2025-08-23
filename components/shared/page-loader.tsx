import { Container } from './container';
import { Loader } from './loader';

interface PageLoaderProps {
  text?: string;
  description?: string;
}

export function PageLoader({ 
  text = 'Готовим для вас...', 
  description = 'Загружаем самые вкусные пиццы' 
}: PageLoaderProps) {
  return (
    <Container className="flex items-center justify-center min-h-[60vh]">
      <div className="flex flex-col items-center space-y-6 text-center">
        <Loader size="lg" />
        
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gray-800">
            {text}
          </h2>
          <p className="text-gray-600 max-w-md">
            {description}
          </p>
        </div>
        
        {/* Decorative pizza slices */}
        <div className="flex space-x-4 text-4xl opacity-20">
          <span className="animate-pulse">🍕</span>
          <span className="animate-pulse" style={{animationDelay: '0.5s'}}>🍕</span>
          <span className="animate-pulse" style={{animationDelay: '1s'}}>🍕</span>
        </div>
      </div>
    </Container>
  );
}
