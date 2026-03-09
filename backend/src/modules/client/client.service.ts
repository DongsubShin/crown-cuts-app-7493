import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientEntity } from './entities/client.entity';

@Injectable()
export class ClientService {
  constructor(
    @InjectRepository(ClientEntity)
    private clientRepo: Repository<ClientEntity>,
  ) {}

  async getProfile(userId: string) {
    const client = await this.clientRepo.findOne({
      where: { userId },
      relations: ['bookings', 'bookings.service'],
    });
    if (!client) throw new NotFoundException('Client not found');
    return client;
  }

  async updateNotes(id: string, notes: string) {
    await this.clientRepo.update(id, { notes });
    return this.clientRepo.findOne({ where: { id } });
  }
}