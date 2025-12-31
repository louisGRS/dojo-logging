export interface LogEvent {
  // Request metadata
  requestId?: string;
  method?: string;
  path?: string;
  userId?: string;

  // Order-specific fields
  orderId?: string;
  orderTotal?: number;
  orderItems?: number;

  // Payment-specific fields
  paymentId?: string;
  paymentAmount?: number;
  paymentStatus?: string;

  // Error fields
  error?: string;
  errorStack?: string;

  // Timestamps
  startedAt?: Date;
  completedAt?: Date;
  duration?: number;
}
