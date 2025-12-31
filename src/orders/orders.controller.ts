import { Controller, Post, Body, Logger } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrdersController {
  private readonly logger = new Logger(OrdersController.name);

  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async createOrder(@Body() dto: CreateOrderDto) {
    this.logger.log('Received order creation request');
    this.logger.log(`Creating order for user ${dto.userId}`);

    const result = await this.ordersService.createOrder(dto);

    this.logger.log('Order created successfully');
    return result;
  }
}
