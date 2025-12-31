import { Injectable, Logger } from '@nestjs/common';

export interface Order {
  id: string;
  userId: string;
  total: number;
  items: Array<{ productId: string; quantity: number; price: number }>;
  createdAt: Date;
}

@Injectable()
export class OrderRepository {
  private readonly logger = new Logger(OrderRepository.name);

  async save(order: Omit<Order, 'id' | 'createdAt'>): Promise<Order> {
    this.logger.log('Saving order to database');
    this.logger.log(`Order ID: ${order.userId}`);

    // Mock save operation
    const savedOrder: Order = {
      id: `order-${Date.now()}`,
      ...order,
      createdAt: new Date(),
    };

    this.logger.log('Order saved');
    return savedOrder;
  }
}

