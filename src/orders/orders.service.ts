import { Injectable, Logger } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { PaymentService } from './payment.service';
import { OrderRepository } from './order.repository';

@Injectable()
export class OrdersService {
  private readonly logger = new Logger(OrdersService.name);

  constructor(
    private readonly paymentService: PaymentService,
    private readonly orderRepository: OrderRepository,
  ) {}

  async createOrder(dto: CreateOrderDto) {
    this.logger.log('Validating order data');
    this.logger.log(`Creating order for user ${dto.userId}`);

    // Validate order
    if (!dto.items || dto.items.length === 0) {
      throw new Error('Order must have at least one item');
    }

    // Calculate total
    const total = dto.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
    this.logger.log(`Order total: ${total}`);
    this.logger.log('Order validated');

    // Process payment
    const paymentId = await this.paymentService.processPayment('temp-order', total);
    this.logger.log(`Payment processed: ${paymentId}`);

    // Save order
    const order = await this.orderRepository.save({
      userId: dto.userId,
      total,
      items: dto.items,
    });
    this.logger.log(`Order created with ID: ${order.id}`);

    return {
      id: order.id,
      userId: order.userId,
      total: order.total,
      paymentId,
    };
  }
}

