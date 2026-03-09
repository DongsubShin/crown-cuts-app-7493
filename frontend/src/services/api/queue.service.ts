import { api } from './axios-instance';
import { QueueEntry } from '../../types';

export const queueService = {
  getLiveQueue: async (): Promise<QueueEntry[]> => {
    const { data } = await api.get<QueueEntry[]>('/queue/live');
    return data;
  },
  joinQueue: async (payload: { serviceId: string; clientName: string; phone: string }): Promise<QueueEntry> => {
    const { data } = await api.post<QueueEntry>('/queue/join', payload);
    return data;
  },
  updateStatus: async (id: string, status: QueueEntry['status']): Promise<QueueEntry> => {
    const { data } = await api.patch<QueueEntry>(`/queue/${id}/status`, { status });
    return data;
  },
};