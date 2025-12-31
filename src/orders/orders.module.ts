import { Module } from '@nestjs/common';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { PaymentService } from './payment.service';
import { OrderRepository } from './order.repository';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, PaymentService, OrderRepository],
})
export class OrdersModule {}
