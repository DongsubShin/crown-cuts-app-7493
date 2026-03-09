import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QueueEntryEntity, QueueStatus } from './entities/queue-entry.entity';

@Injectable()
export class QueueService {
  constructor(
    @InjectRepository(QueueEntryEntity)
    private queueRepo: Repository<QueueEntryEntity>,
  ) {}

  async joinQueue(clientId: string, barberId?: string) {
    const lastEntry = await this.queueRepo.findOne({
      where: { status: QueueStatus.WAITING },
      order: { position: 'DESC' },
    });

    const position = lastEntry ? lastEntry.position + 1 : 1;
    const estimatedWait = position * 20; // 20 mins per person avg

    const entry = this.queueRepo.create({
      clientId,
      barberId,
      position,
      estimatedWaitMinutes: estimatedWait,
    });

    return this.queueRepo.save(entry);
  }

  async getLiveQueue() {
    return this.queueRepo.find({
      where: { status: QueueStatus.WAITING },
      relations: ['client', 'barber'],
      order: { position: 'ASC' },
    });
  }
}