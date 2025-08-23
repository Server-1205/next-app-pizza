"use client";

import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

interface ProductItem {
  id?: number;
  price: number;
  size?: number;
  pizzaType?: number;
}

interface Product {
  id: number;
  name: string;
  imageUrl: string;
  categoryId: number;
  items: ProductItem[];
  ingredients: Array<{
    id: number;
    name: string;
  }>;
}

interface Category {
  id: number;
  name: string;
}

interface Ingredient {
  id: number;
  name: string;
  price: number;
}

interface AdminProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
  categories: Category[];
  onSave: () => void;
}

export const AdminProductModal: React.FC<AdminProductModalProps> = ({
  isOpen,
  onClose,
  product,
  categories,
  onSave,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    imageUrl: "",
    categoryId: "",
  });
  const [items, setItems] = useState<ProductItem[]>([]);
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [selectedIngredients, setSelectedIngredients] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        imageUrl: product.imageUrl,
        categoryId: product.categoryId.toString(),
      });
      setItems(product.items);
      setSelectedIngredients(product.ingredients.map((ing) => ing.id));
    } else {
      setFormData({
        name: "",
        imageUrl: "",
        categoryId: "",
      });
      setItems([{ price: 0 }]);
      setSelectedIngredients([]);
    }
  }, [product]);

  useEffect(() => {
    if (isOpen) {
      fetchIngredients();
    }
  }, [isOpen]);

  const fetchIngredients = async () => {
    try {
      const response = await fetch("/api/admin/ingredients");
      const data = await response.json();
      setIngredients(data);
    } catch (error) {
      console.error("Ошибка загрузки ингредиентов:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Валидация
      if (!formData.name.trim()) {
        toast.error("Название продукта обязательно");
        return;
      }

      if (!formData.categoryId) {
        toast.error("Категория обязательна");
        return;
      }

      if (!formData.imageUrl.trim()) {
        toast.error("URL изображения обязателен");
        return;
      }

      if (items.length === 0 || items.some((item) => item.price <= 0)) {
        toast.error("Добавьте хотя бы один вариант продукта с ценой больше 0");
        return;
      }

      const url = product
        ? `/api/admin/products/${product.id}`
        : "/api/admin/products";

      const method = product ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          categoryId: parseInt(formData.categoryId),
          items,
          ingredientIds: selectedIngredients,
        }),
      });

      if (response.ok) {
        toast.success(product ? "Продукт обновлен!" : "Продукт создан!");
        onSave();
      } else {
        const errorData = await response.json();
        toast.error(errorData.error || "Ошибка сохранения продукта");
      }
    } catch (error) {
      console.error("Ошибка сохранения продукта:", error);
      toast.error("Произошла ошибка при сохранении продукта");
    } finally {
      setLoading(false);
    }
  };

  const addItem = () => {
    setItems([...items, { price: 0 }]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (
    index: number,
    field: keyof ProductItem,
    value: number | undefined,
  ) => {
    const updatedItems = [...items];
    if (field === "price") {
      updatedItems[index] = { ...updatedItems[index], [field]: value || 0 };
    } else {
      updatedItems[index] = { ...updatedItems[index], [field]: value };
    }
    setItems(updatedItems);
  };

  const toggleIngredient = (ingredientId: number) => {
    setSelectedIngredients((prev) =>
      prev.includes(ingredientId)
        ? prev.filter((id) => id !== ingredientId)
        : [...prev, ingredientId],
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {product ? "Редактировать продукт" : "Создать продукт"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Основная информация */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Название</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label htmlFor="category">Категория</Label>
              <Select
                value={formData.categoryId}
                onValueChange={(value) =>
                  setFormData({ ...formData, categoryId: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Выберите категорию" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem
                      key={category.id}
                      value={category.id.toString()}
                    >
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="imageUrl">URL изображения</Label>
            <Input
              id="imageUrl"
              value={formData.imageUrl}
              onChange={(e) =>
                setFormData({ ...formData, imageUrl: e.target.value })
              }
              required
            />
          </div>

          {/* Варианты продукта */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <Label>Варианты продукта</Label>
              <Button type="button" onClick={addItem} size="sm">
                <Plus className="h-4 w-4 mr-2" />
                Добавить вариант
              </Button>
            </div>

            <div className="space-y-3">
              {items.map((item, index) => (
                <div key={index} className="flex gap-3 items-end">
                  <div className="flex-1">
                    <Label>Цена</Label>
                    <Input
                      type="number"
                      value={item.price}
                      onChange={(e) =>
                        updateItem(
                          index,
                          "price",
                          parseFloat(e.target.value) || 0,
                        )
                      }
                      required
                    />
                  </div>
                  <div className="flex-1">
                    <Label>Размер (см)</Label>
                    <Input
                      type="number"
                      value={item.size || ""}
                      onChange={(e) =>
                        updateItem(
                          index,
                          "size",
                          e.target.value ? parseInt(e.target.value) : undefined,
                        )
                      }
                      placeholder="Опционально"
                    />
                  </div>
                  <div className="flex-1">
                    <Label>Тип теста</Label>
                    <Select
                      value={item.pizzaType?.toString() || ""}
                      onValueChange={(value) =>
                        updateItem(
                          index,
                          "pizzaType",
                          value ? parseInt(value) : undefined,
                        )
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Опционально" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Традиционное</SelectItem>
                        <SelectItem value="2">Тонкое</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {items.length > 1 && (
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => removeItem(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Ингредиенты */}
          <div>
            <Label>Доступные ингредиенты</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2 max-h-48 overflow-y-auto border rounded p-3">
              {ingredients.map((ingredient) => (
                <label
                  key={ingredient.id}
                  className="flex items-center space-x-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedIngredients.includes(ingredient.id)}
                    onChange={() => toggleIngredient(ingredient.id)}
                    className="rounded"
                  />
                  <span className="text-sm">
                    {ingredient.name} (+₽{ingredient.price})
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Кнопки действий */}
          <div className="flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={onClose}>
              Отмена
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Сохранение..." : "Сохранить"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
