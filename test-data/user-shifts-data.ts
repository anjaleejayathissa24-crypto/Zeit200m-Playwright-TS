
export const userShiftsData = {
  pageUrl: '/shifts',

  dashboardLabels: [
    'Active Shifts',
    'Assigned Users',
    'Unassigned Users',
    'Roster Coverage'
  ],

  sections: [
    'User Shifts',
    'Roster distribution'
  ],

  tabs: [
    'Shifts',
    'Roster'
  ],

  filters: [
    'All',
    'Active',
    'Inactive'
  ],

  tableHeaders: [
    'Shift Name',
    'Schedule',
    'Duration',
    'Assigned',
    'Status',
    'Actions'
  ],

  search: {
    existing: '0day',
    nonexistent: 'no-shift-987654',
    specialCharacters: '!@#$%^&*()',
    longText: 'A'.repeat(256)
  }
};
