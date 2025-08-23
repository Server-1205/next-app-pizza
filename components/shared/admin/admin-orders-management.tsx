"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Eye, Trash2, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { OrderStatus } from "@prisma/client";

interface OrderItem {
  id: number;
  token: string;
  totalAmount: number;
  status: OrderStatus;
  fullName: string;
  phone: string;
  email: string;
  address: string;
  createdAt: string;
  updatedAt: string;
  items: Array<{
    id: number;
    name: string;
    price: number;
    quantity: number;
  }>;
}

const statusLabels = {
  PENDING: "В ожидании",
  CUCCEEDED: "Выполнен",
  CANCELED: "Отменен",
};

const statusColors = {
  PENDING: "bg-yellow-100 text-yellow-800",
  CUCCEEDED: "bg-green-100 text-green-800",
  CANCELED: "bg-red-100 text-red-800",
};

export const AdminOrdersManagement: React.FC = () => {
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/admin/orders");
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error("Ошибка загрузки заказов:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: number, newStatus: OrderStatus) => {
    try {
      setUpdating(orderId);
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        setOrders(
          orders.map((order) =>
            order.id === orderId ? { ...order, status: newStatus } : order,
          ),
        );
      }
    } catch (error) {
      console.error("Ошибка обновления статуса заказа:", error);
    } finally {
      setUpdating(null);
    }
  };

  const deleteOrder = async (orderId: number) => {
    if (!confirm("Вы уверены, что хотите удалить этот заказ?")) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setOrders(orders.filter((order) => order.id !== orderId));
      }
    } catch (error) {
      console.error("Ошибка удаления заказа:", error);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.phone.includes(searchTerm) ||
      order.token.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">
          Управление заказами
        </h2>
        <p className="mt-2 text-gray-600">
          Просматривайте и управляйте всеми заказами
        </p>
      </div>

      {/* Фильтры */}
      <Card className="p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Поиск по имени, email, телефону или токену..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Фильтр по статусу" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">Все статусы</SelectItem>
              <SelectItem value="PENDING">В ожидании</SelectItem>
              <SelectItem value="CUCCEEDED">Выполнен</SelectItem>
              <SelectItem value="CANCELED">Отменен</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </Card>

      {/* Список заказов */}
      <div className="space-y-4">
        {loading ? (
          // Скелетон загрузки
          Array.from({ length: 5 }).map((_, index) => (
            <Card key={index} className="p-6">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <Skeleton className="h-6 w-48" />
                    <Skeleton className="h-4 w-32" />
                  </div>
                  <Skeleton className="h-6 w-20" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-full" />
                </div>
                <div className="flex gap-2">
                  <Skeleton className="h-8 w-20" />
                  <Skeleton className="h-8 w-20" />
                  <Skeleton className="h-8 w-20" />
                </div>
              </div>
            </Card>
          ))
        ) : filteredOrders.length === 0 ? (
          <Card className="p-6 text-center">
            <p className="text-gray-500">Заказы не найдены</p>
          </Card>
        ) : (
          filteredOrders.map((order) => (
            <Card key={order.id} className="p-6">
              <div className="space-y-4">
                {/* Заголовок заказа */}
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold">
                      Заказ #{order.token}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {new Date(order.createdAt).toLocaleString("ru-RU")}
                    </p>
                  </div>
                  <Badge className={statusColors[order.status]}>
                    {statusLabels[order.status]}
                  </Badge>
                </div>

                {/* Информация о заказе */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-gray-900">
                      {order.fullName}
                    </p>
                    <p className="text-gray-600">{order.email}</p>
                    <p className="text-gray-600">{order.phone}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Адрес:</p>
                    <p className="text-gray-600">{order.address}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Сумма:</p>
                    <p className="text-lg font-bold text-green-600">
                      ₽{order.totalAmount}
                    </p>
                  </div>
                </div>

                {/* Действия */}
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="h-4 w-4 mr-2" />
                    Просмотр
                  </Button>

                  <Select
                    value={order.status}
                    onValueChange={(value) =>
                      updateOrderStatus(order.id, value as OrderStatus)
                    }
                    disabled={updating === order.id}
                  >
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PENDING">В ожидании</SelectItem>
                      <SelectItem value="CUCCEEDED">Выполнен</SelectItem>
                      <SelectItem value="CANCELED">Отменен</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => deleteOrder(order.id)}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Удалить
                  </Button>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};
