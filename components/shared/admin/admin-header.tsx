'use client';

import { LogOut, User } from 'lucide-react';
import { signOut } from 'next-auth/react';
import { Button } from '@/components/ui/button';

interface AdminHeaderProps {
  user: {
    name?: string | null;
    email?: string | null;
  };
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({ user }) => {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Панель администратора
          </h1>
          <p className="text-sm text-gray-600">
            Управление пиццерией Next Pizza
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4" />
            <span className="font-medium">{user.name || user.email}</span>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => signOut({ callbackUrl: '/' })}
            className="flex items-center gap-2"
          >
            <LogOut className="h-4 w-4" />
            Выйти
          </Button>
        </div>
      </div>
    </header>
  );
};
