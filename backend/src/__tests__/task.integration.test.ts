import request from 'supertest';
import mongoose from 'mongoose';
import httpStatus from 'http-status';
import app from '../app';
import { Task } from '../models/task.model';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/counselor_action_center_test';

const testTask = {
  _id: 'tsk_test_001',
  studentId: 'stu_test_001',
  title: 'Test Task',
  description: 'A task for integration testing',
  status: 'todo' as const,
  priority: 'medium' as const,
  dueDate: new Date('2026-07-01'),
};

beforeAll(async () => {
  jest.spyOn(console, 'log').mockImplementation(() => {});
  jest.spyOn(console, 'error').mockImplementation(() => {});
  await mongoose.connect(MONGODB_URI);
  await Task.deleteMany({ _id: testTask._id });
  await Task.create(testTask);
});

afterAll(async () => {
  await Task.deleteMany({ _id: testTask._id });
  await mongoose.connection.close();
});

describe('PATCH /api/v1/tasks/:taskId/status', () => {
  it('should update task status and return the updated task', async () => {
    const res = await request(app)
      .patch(`/api/v1/tasks/${testTask._id}/status`)
      .send({ status: 'in_progress' });

    expect(res.status).toBe(httpStatus.OK);
    expect(res.body).toHaveProperty('id', testTask._id);
    expect(res.body.status).toBe('in_progress');
    expect(res.headers).toHaveProperty('x-request-id');
  });

  it('should return 400 when status field is missing', async () => {
    const res = await request(app)
      .patch(`/api/v1/tasks/${testTask._id}/status`)
      .send({});

    expect(res.status).toBe(httpStatus.BAD_REQUEST);
    expect(res.body).toHaveProperty('message');
    expect(res.body).toHaveProperty('requestId');
  });

  it('should return 400 for an invalid status value', async () => {
    const res = await request(app)
      .patch(`/api/v1/tasks/${testTask._id}/status`)
      .send({ status: 'invalid_status' });

    expect(res.status).toBe(httpStatus.BAD_REQUEST);
    expect(res.body).toHaveProperty('message');
    expect(res.body.message).toMatch(/status/i);
  });

  it('should return 404 for a non-existent task', async () => {
    const res = await request(app)
      .patch('/api/v1/tasks/tsk_nonexistent/status')
      .send({ status: 'completed' });

    expect(res.status).toBe(httpStatus.NOT_FOUND);
    expect(res.body).toHaveProperty('message', 'Task not found');
    expect(res.body).toHaveProperty('requestId');
  });
});
