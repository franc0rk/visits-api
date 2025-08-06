export interface CreateVisitDTO {
  name: string;
  date: string;
  userId: number;
}

export interface UpdateVisitDTO {
  name?: string;
  date?: string;
}
