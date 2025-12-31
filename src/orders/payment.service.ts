import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class PaymentService {
  private readonly logger = new Logger(PaymentService.name);

  async processPayment(orderId: string, amount: number): Promise<string> {
    this.logger.log('Processing payment');
    this.logger.log(`Payment amount: ${amount}`);

    // Mock payment processing
    const paymentId = `pay-${Date.now()}`;

    this.logger.log('Payment successful');
    return paymentId;
  }
}

