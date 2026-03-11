import type { AlertRecord } from './types';

// Using a fixed date to ensure consistency between server and client renders
const baseDate = new Date('2024-08-01T12:00:00.000Z');

export const mockAlertHistory: AlertRecord[] = [
  {
    id: '1',
    type: 'High Temperature',
    value: '30°C',
    timestamp: new Date(baseDate.getTime() - 2 * 60 * 60 * 1000), // 2 hours ago
  },
  {
    id: '2',
    type: 'Baby Cry',
    value: 'Detected',
    timestamp: new Date(baseDate.getTime() - 5 * 60 * 60 * 1000), // 5 hours ago
  },
  {
    id: '3',
    type: 'Air Pollution',
    value: '150 AQI',
    timestamp: new Date(baseDate.getTime() - 24 * 60 * 60 * 1000), // 1 day ago
  },
  {
    id: '4',
    type: 'High Temperature',
    value: '31°C',
    timestamp: new Date(baseDate.getTime() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
  },
    {
    id: '5',
    type: 'Baby Cry',
    value: 'Detected',
    timestamp: new Date(baseDate.getTime() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
  },
];
