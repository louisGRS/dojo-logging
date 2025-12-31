import { Injectable } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { PaymentService } from './payment.service';
import { OrderRepository } from './order.repository';
import { eventContext } from '../logging/context/event-context';

@Injectable()
export class OrdersService {
  constructor(
    private readonly paymentService: PaymentService,
    private readonly orderRepository: OrderRepository,
  ) {}

  async createOrder(dto: CreateOrderDto) {
    const event = eventContext.getStore();
    event.orderItems = dto.items.length;

    // Validate order
    if (!dto.items || dto.items.length === 0) {
      throw new Error('Order must have at least one item');
    }

    // Calculate total
    const total = dto.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    event.orderTotal = total;

    // Process payment
    const paymentId = await this.paymentService.processPayment('temp-order', total);

    // Save order
    const order = await this.orderRepository.save({
      userId: dto.userId,
      total,
      items: dto.items,
    });

    return {
      id: order.id,
      userId: order.userId,
      total: order.total,
      paymentId,
    };
  }
}

