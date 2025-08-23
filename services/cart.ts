import { axiosInstanse } from './axios-instans';
import { CartDTO, CreateCartItemValues } from './dto/cart.dto';

export const getCart = async (): Promise<CartDTO> => {
  try {
    const { data } = await axiosInstanse.get<CartDTO>('/cart');
    
    // Проверяем, что данные корректные
    if (!data || typeof data !== 'object') {
      console.warn('Invalid cart data received from API:', data);
      return { items: [], totalAmount: 0 } as CartDTO;
    }
    
    return data;
  } catch (error) {
    console.error('Error in getCart service:', error);
    return { items: [], totalAmount: 0 } as CartDTO;
  }
};

export const updateItemQuantity = async (
  itemId: number,
  quantity: number
): Promise<CartDTO> => {
  try {
    const { data } = await axiosInstanse.patch<CartDTO>(`/cart/${itemId}`, {
      quantity,
    });
    
    if (!data || typeof data !== 'object') {
      console.warn('Invalid cart data received from updateItemQuantity:', data);
      return { items: [], totalAmount: 0 } as CartDTO;
    }
    
    return data;
  } catch (error) {
    console.error('Error in updateItemQuantity service:', error);
    return { items: [], totalAmount: 0 } as CartDTO;
  }
};

export const removeCartItem = async (id: number): Promise<CartDTO> => {
  try {
    const { data } = await axiosInstanse.delete<CartDTO>(`/cart/${id}`);
    
    if (!data || typeof data !== 'object') {
      console.warn('Invalid cart data received from removeCartItem:', data);
      return { items: [], totalAmount: 0 } as CartDTO;
    }
    
    return data;
  } catch (error) {
    console.error('Error in removeCartItem service:', error);
    return { items: [], totalAmount: 0 } as CartDTO;
  }
};

export const addCartItem = async (
  values: CreateCartItemValues
): Promise<CartDTO> => {
  try {
    const { data } = await axiosInstanse.post<CartDTO>('/cart', values);
    
    if (!data || typeof data !== 'object') {
      console.warn('Invalid cart data received from addCartItem:', data);
      return { items: [], totalAmount: 0 } as CartDTO;
    }
    
    return data;
  } catch (error) {
    console.error('Error in addCartItem service:', error);
    return { items: [], totalAmount: 0 } as CartDTO;
  }
};
