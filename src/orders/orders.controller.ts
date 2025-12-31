import { Controller, Post, Body } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { eventContext } from '../logging/context/event-context';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  async createOrder(@Body() dto: CreateOrderDto) {
    const event = eventContext.getStore();
    event.userId = dto.userId;

    const result = await this.ordersService.createOrder(dto);

    return result;
  }
}
