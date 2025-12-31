import { Injectable } from '@nestjs/common';
import { eventContext } from '../logging/context/event-context';

@Injectable()
export class PaymentService {
  async processPayment(orderId: string, amount: number): Promise<string> {
    const event = eventContext.getStore();
    event.paymentAmount = amount;

    // Mock payment processing
    const paymentId = `pay-${Date.now()}`;

    event.paymentId = paymentId;
    event.paymentStatus = 'completed';
    return paymentId;
  }
}

