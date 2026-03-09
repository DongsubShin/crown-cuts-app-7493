export type UserRole = 'admin' | 'barber' | 'client';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  phone?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  category: string;
}

export interface QueueEntry {
  id: string;
  clientId: string;
  clientName: string;
  serviceId: string;
  serviceName: string;
  status: 'waiting' | 'in-progress' | 'completed' | 'cancelled';
  estimatedWaitTime: number;
  joinedAt: string;
}

export interface Booking {
  id: string;
  clientId: string;
  barberId: string;
  serviceId: string;
  startTime: string;
  endTime: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  totalPrice: number;
}