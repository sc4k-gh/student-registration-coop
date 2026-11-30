import './setup.js';
import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import { mockSupabase, adminUser } from './helpers.js';

const REGISTRATION_ID = '00000000-0000-0000-0000-000000000031';

const asAdmin = async (initialRegistration) => {
  vi.resetModules();

  const supabase = mockSupabase({ user: adminUser });
  let registration = initialRegistration;
  supabase.from = vi.fn((table) => {
    const record = { table, filters: [] };
    const query = {
      update: vi.fn((values) => {
        record.updateValues = values;
        return query;
      }),
      select: vi.fn(() => query),
      eq: vi.fn((column, value) => {
        record.filters.push([column, value]);
        return query;
      }),
      maybeSingle: vi.fn(async () => {
        if (record.updateValues) {
          const canUpdate = registration
            && registration.id === REGISTRATION_ID
            && registration.status === 'pending'
            && record.filters.some(([column, value]) => column === 'status' && value === 'pending');
          if (!canUpdate) return { data: null, error: null };
          registration = { ...registration, ...record.updateValues };
          return { data: registration, error: null };
        }

        return {
          data: registration?.id === REGISTRATION_ID ? { status: registration.status } : null,
          error: null,
        };
      }),
    };

    supabase.queries.push(record);
    return query;
  });

  vi.doMock('../src/config/supabase.js', () => ({ supabase }));
  const { app } = await import('../src/index.js');
  return { app, supabase };
};

const auth = (req) => req.set('Authorization', 'Bearer tok');
const review = (app, status) => auth(
  request(app).patch(`/admin/registrations/${REGISTRATION_ID}`),
).send({ status });

describe('PATCH /admin/registrations/:id — review transitions', () => {
  it('approves a pending registration', async () => {
    const { app, supabase } = await asAdmin({ id: REGISTRATION_ID, status: 'pending' });

    const res = await review(app, 'approved');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('approved');
    expect(supabase.queries[0].filters).toContainEqual(['status', 'pending']);
  });

  it('rejects a pending registration once and conflicts on a second request', async () => {
    const { app } = await asAdmin({ id: REGISTRATION_ID, status: 'pending' });

    const first = await review(app, 'rejected');
    const second = await review(app, 'rejected');

    expect(first.status).toBe(200);
    expect(first.body.status).toBe('rejected');
    expect(second.status).toBe(409);
    expect(second.body.error).toBe('Registration already reviewed');
  });

  it('returns 409 for a registration that was already reviewed', async () => {
    const { app } = await asAdmin({ id: REGISTRATION_ID, status: 'approved' });

    const res = await review(app, 'rejected');

    expect(res.status).toBe(409);
    expect(res.body.error).toBe('Registration already reviewed');
  });

  it('returns 404 for a nonexistent registration', async () => {
    const { app } = await asAdmin(null);

    const res = await review(app, 'approved');

    expect(res.status).toBe(404);
    expect(res.body.error).toBe('Registration not found');
  });

  it('rejects pending as a requested status', async () => {
    const { app, supabase } = await asAdmin({ id: REGISTRATION_ID, status: 'pending' });

    const res = await review(app, 'pending');

    expect(res.status).toBe(400);
    expect(supabase.queries).toHaveLength(0);
  });
});
