import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BookingEntity, BookingStatus } from './entities/booking.entity';
import { CreateBookingDto } from './dto/create-booking.dto';
import { ClientEntity } from '../client/entities/client.entity';

@Injectable()
export class BookingService {
  constructor(
    @InjectRepository(BookingEntity)
    private bookingRepo: Repository<BookingEntity>,
    @InjectRepository(ClientEntity)
    private clientRepo: Repository<ClientEntity>,
  ) {}

  async create(userId: string, dto: CreateBookingDto) {
    const client = await this.clientRepo.findOne({ where: { userId } });
    if (!client) throw new NotFoundException('Client profile not found');

    // Basic conflict check
    const existing = await this.bookingRepo.findOne({
      where: {
        barberId: dto.barberId,
        appointmentTime: dto.appointmentTime,
        status: BookingStatus.CONFIRMED,
      },
    });

    if (existing) throw new BadRequestException('Time slot already booked');

    const booking = this.bookingRepo.create({
      ...dto,
      clientId: client.id,
      status: BookingStatus.PENDING,
    });

    return this.bookingRepo.save(booking);
  }

  async findAll(filters: any) {
    return this.bookingRepo.find({
      where: filters,
      relations: ['barber', 'service', 'client'],
      order: { appointmentTime: 'DESC' },
    });
  }

  async updateStatus(id: string, status: BookingStatus) {
    const booking = await this.bookingRepo.findOne({ where: { id } });
    if (!booking) throw new NotFoundException('Booking not found');
    booking.status = status;
    return this.bookingRepo.save(booking);
  }
}