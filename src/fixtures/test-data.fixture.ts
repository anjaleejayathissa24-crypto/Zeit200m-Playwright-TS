import invalidUsers from '../../test-data/users/invalid-users.json';
import validUsers from '../../test-data/users/valid-users.json';
import invalidTasks from '../../test-data/tasks/invalid-tasks.json';
import validTasks from '../../test-data/tasks/valid-tasks.json';
import projects from '../../test-data/projects/projects.json';

export const testData = {
  users: { valid: validUsers, invalid: invalidUsers },
  tasks: { valid: validTasks, invalid: invalidTasks },
  projects,
};
