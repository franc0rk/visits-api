import { Visit } from '@prisma/client';
import { CreateVisitDTO, UpdateVisitDTO } from '../types/visit.types';
import prisma from '../config/db';

export class VisitRepository {
  async create(data: CreateVisitDTO): Promise<Visit> {
    const { name, date, userId } = data;
    const visitData = {
      name,
      date,
      user: { connect: { id: userId } },
    };
    return await prisma.visit.create({ data: visitData });
  }

  async findById(id: number): Promise<Visit | null> {
    return await prisma.visit.findUnique({
      where: { id },
    });
  }

  async findAll(): Promise<Visit[]> {
    return await prisma.visit.findMany();
  }

  async update(id: number, data: UpdateVisitDTO): Promise<Visit> {
    return await prisma.visit.update({
      where: { id },
      data,
    });
  }

  async delete(id: number): Promise<void> {
    await prisma.visit.delete({
      where: { id },
    });
  }
}
