import { GET } from '@/app/api/movies/search/route';

describe('/api/movies/search', () => {
  it('returns 400 for invalid query', async () => {
    const request = new Request(
      'http://localhost:3000/api/movies/search?q=a&page=1'
    );

    const response = await GET(request);
    const body = await response.json();

    expect(response.status).toBe(400);
    expect(body.message).toMatch(/at least 2 characters/i);
  });
});
