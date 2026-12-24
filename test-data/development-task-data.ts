
export const developmentTaskData = {
  search: {
    existingDomain: 'example.com',
    nonexistentDomain: 'no-such-domain-987654.com',
    existingTask: 'development',
    specialCharacters: '!@#$%^&*()',
    longSearch: 'A'.repeat(256)
  },

  expectedDashboardLabels: [
    'Total Domains',
    'Unassigned Tasks',
    'In Progress',
    'Completed'
  ],

  expectedSections: [
    'Available Domains',
    'Assigned Tasks'
  ],

  expectedTableHeaders: [
    'Domain',
    'Brand',
    'Created By',
    'Created At',
    'Assigned To',
    'Development',
    'Hosting'
  ],

  filterLabels: [
    'Engineer',
    'Development',
    'Hosting',
    'Brand',
    'Created Date'
  ]
};
