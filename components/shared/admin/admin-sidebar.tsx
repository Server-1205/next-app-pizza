'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Pizza,
  ShoppingCart,
  Users,
  Package,
  Settings,
  Tag,
} from 'lucide-react';

const navigation = [
  {
    name: 'Дашборд',
    href: '/admin',
    icon: LayoutDashboard,
  },
  {
    name: 'Заказы',
    href: '/admin/orders',
    icon: ShoppingCart,
  },
  {
    name: 'Продукты',
    href: '/admin/products',
    icon: Pizza,
  },
  {
    name: 'Категории',
    href: '/admin/categories',
    icon: Tag,
  },
  {
    name: 'Ингредиенты',
    href: '/admin/ingredients',
    icon: Package,
  },
  {
    name: 'Пользователи',
    href: '/admin/users',
    icon: Users,
  },
  {
    name: 'Настройки',
    href: '/admin/settings',
    icon: Settings,
  },
];

export const AdminSidebar: React.FC = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white shadow-sm border-r min-h-screen">
      <nav className="mt-6 px-3">
        <ul className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                    isActive
                      ? 'bg-orange-50 text-orange-600 border-r-2 border-orange-600'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
};
