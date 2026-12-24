import { test as playwrightTest, expect } from '@playwright/test';
import { ApiHelper } from '../helpers/api.helper';
import { AttachmentsPage } from '../pages/AttachmentsPage';
import { CommentsPage } from '../pages/CommentsPage';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { MoneySiteCheckerPage } from '../pages/MoneySiteCheckerPage';
import { NotificationsPage } from '../pages/NotificationsPage';
import { ProjectsPage } from '../pages/ProjectsPage';
import { ReportedTasksPage } from '../pages/ReportedTasksPage';
import { SettingsPage } from '../pages/SettingsPage';
import { TasksPage } from '../pages/TasksPage';
import { GroupManagementPage } from '../pages/GroupManagementPage';
import { UsersPage } from '../pages/UsersPage';

export const test = playwrightTest.extend<{
  pages: {
    login: LoginPage;
    dashboard: DashboardPage;
    tasks: TasksPage;
    reportedTasks: ReportedTasksPage;
    projects: ProjectsPage;
    users: UsersPage;
    groupManagement: GroupManagementPage;
    moneySiteChecker: MoneySiteCheckerPage;
    notifications: NotificationsPage;
    comments: CommentsPage;
    attachments: AttachmentsPage;
    settings: SettingsPage;
  };
  apiHelper: ApiHelper;
}>({
  pages: async ({ page }, use) => {
    await use({
      login: new LoginPage(page),
      dashboard: new DashboardPage(page),
      tasks: new TasksPage(page),
      reportedTasks: new ReportedTasksPage(page),
      projects: new ProjectsPage(page),
      users: new UsersPage(page),
      groupManagement: new GroupManagementPage(page),
      moneySiteChecker: new MoneySiteCheckerPage(page),
      notifications: new NotificationsPage(page),
      comments: new CommentsPage(page),
      attachments: new AttachmentsPage(page),
      settings: new SettingsPage(page),
    });
  },
  apiHelper: async ({ request }, use) => {
    await use(new ApiHelper(request));
  },
});

export { expect };
