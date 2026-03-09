import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookingEntity, BookingStatus } from '../booking/entities/booking.entity';
import { PaymentEntity, PaymentStatus } from '../payment/entities/payment.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(BookingEntity) private bookingRepo: Repository<BookingEntity>,
    @InjectRepository(PaymentEntity) private paymentRepo: Repository<PaymentEntity>,
  ) {}

  async getSummary() {
    const totalBookings = await this.bookingRepo.count();
    const completedBookings = await this.bookingRepo.count({ where: { status: BookingStatus.COMPLETED } });
    
    const revenueData = await this.paymentRepo
      .createQueryBuilder('payment')
      .select('SUM(payment.amount)', 'total')
      .where('payment.status = :status', { status: PaymentStatus.SUCCEEDED })
      .getRawOne();

    return {
      totalBookings,
      completedBookings,
      totalRevenue: parseFloat(revenueData.total || '0'),
    };
  }
}