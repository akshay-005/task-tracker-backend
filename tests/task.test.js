const request = require('supertest');
const app = require('../src/app');
const prisma = require('../src/config/prisma');

let userToken;
let taskId;

beforeAll(async () => {
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();

  const res = await request(app).post('/auth/register').send({
    name: 'Task Tester',
    email: 'taskuser@example.com',
    password: 'password123',
  });
  userToken = res.body.token;
});

afterAll(async () => {
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();
  await prisma.$disconnect();
});

describe('Task API', () => {
  test('POST /tasks - should create a task', async () => {
    const res = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ title: 'My First Task', description: 'Test description' });

    expect(res.statusCode).toBe(201);
    expect(res.body.task.title).toBe('My First Task');
    taskId = res.body.task.id;
  });

  test('GET /tasks - should return user tasks', async () => {
    const res = await request(app)
      .get('/tasks')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.tasks.length).toBeGreaterThan(0);
  });

  test('PUT /tasks/:id - should update a task', async () => {
    const res = await request(app)
      .put(`/tasks/${taskId}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ status: 'completed' });

    expect(res.statusCode).toBe(200);
    expect(res.body.task.status).toBe('completed');
  });

  test('DELETE /tasks/:id - should delete a task', async () => {
    const res = await request(app)
      .delete(`/tasks/${taskId}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.statusCode).toBe(200);
  });

  test('GET /tasks - should fail without token', async () => {
    const res = await request(app).get('/tasks');
    expect(res.statusCode).toBe(401);
  });
});