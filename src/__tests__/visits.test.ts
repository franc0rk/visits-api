import httpMocks from 'node-mocks-http';
import { VisitService } from '../services/VisitService';
import { createVisit, getVisitById } from '../api/v1/visits/visit.controller';

jest.mock('../services/VisitService', () => {
  return {
    VisitService: jest.fn().mockImplementation(() => ({
      createVisit: jest.fn().mockResolvedValue({
        name: 'My Visit',
        date: '2025-01-01',
      }),
      getVisitById: jest.fn().mockResolvedValue(null),
    })),
  };
});

const MockedVisitService = VisitService as jest.MockedClass<typeof VisitService>;
const visitService = new MockedVisitService();

describe('VisitController', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should create a visit and return 201', async () => {
    const req = httpMocks.createRequest({
      method: 'POST',
      body: {
        name: 'My Visit',
        date: '2025-01-01',
      },
    });

    const res = httpMocks.createResponse();

    visitService.createVisit({
      name: 'My Visit',
      date: '2025-01-01',
      userId: 3,
    });

    await createVisit(req, res);

    expect(res.statusCode).toBe(201);
    const data = res._getJSONData();
    expect(data.name).toBe('My Visit');
    expect(visitService.createVisit).toHaveBeenCalledWith({
      name: 'My Visit',
      date: '2025-01-01',
      userId: 3,
    });
  });

  it('should return 404 if visit not found', async () => {
    const req = httpMocks.createRequest({
      method: 'GET',
      params: { id: '99' },
    });
    const res = httpMocks.createResponse();

    visitService.getVisitById(99);
    await getVisitById(req, res);

    expect(res.statusCode).toBe(404);
    const data = res._getJSONData();
    expect(data.error).toBe('Visit not found');
  });
});
