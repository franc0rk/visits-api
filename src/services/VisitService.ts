import { Visit } from '@prisma/client';
import { CreateVisitDTO, UpdateVisitDTO } from '../types/visit.types';
import { VisitRepository } from '../repositories/VisitRepository';

const visitRepository = new VisitRepository();

export class VisitService {
  async createVisit(data: CreateVisitDTO): Promise<Visit> {
    return await visitRepository.create(data);
  }

  async getVisitById(id: number): Promise<Visit | null> {
    return await visitRepository.findById(id);
  }

  async getAllVisits(): Promise<Visit[]> {
    return await visitRepository.findAll();
  }

  async updateVisit(id: number, updates: UpdateVisitDTO): Promise<Visit> {
    return await visitRepository.update(id, updates);
  }

  async deleteVisit(id: number): Promise<void> {
    await visitRepository.delete(id);
  }
}
