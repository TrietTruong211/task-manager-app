import { it, describe, expect } from 'vitest';
import Task from '../types/Task';

describe('Task', () => {
  it('should create a task with all properties', () => {
    const task: Task = {
      id: '1',
      title: 'Test Task',
      description: 'This is a test task.',
      completed: false,
      dueDate: new Date()
    };

    expect(task).toEqual({
      id: '1',
      title: 'Test Task',
      description: 'This is a test task.',
      completed: false,
      dueDate: expect.any(Date)
    });
  });

  it('should create a task with optional properties', () => {
    const task: Task = {
      id: '2',
      title: 'Another Test Task',
      completed: true
    };

    expect(task).toEqual({
      id: '2',
      title: 'Another Test Task',
      description: undefined,
      completed: true,
      dueDate: undefined
    });
  });

  it('should throw an error if the task title is empty', () => {
    const createTask = () => {
      const task: Task = {
        id: '3',
        title: '',
        completed: false
      };
    };

    expect(createTask).toThrowError('Title cannot be empty');
  });

  it('should throw an error if the due date is invalid', () => {
    const createTask = () => {
      const task: Task = {
        id: '4',
        title: 'Invalid Date Task',
        completed: false,
        dueDate: new Date('invalid-date')
      };
    };

    expect(createTask).toThrowError('Invalid due date');
  });
});
