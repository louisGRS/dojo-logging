import { Injectable } from '@nestjs/common';
import { eventContext } from '../logging/context/event-context';

export interface Order {
  id: string;
  userId: string;
  total: number;
  items: Array<{ productId: string; quantity: number; price: number }>;
  createdAt: Date;
}

@Injectable()
export class OrderRepository {
  async save(order: Omit<Order, 'id' | 'createdAt'>): Promise<Order> {
    // Mock save operation
    const savedOrder: Order = {
      id: `order-${Date.now()}`,
      ...order,
      createdAt: new Date(),
    };

    const event = eventContext.getStore();
    event.orderId = savedOrder.id;

    return savedOrder;
  }
}

