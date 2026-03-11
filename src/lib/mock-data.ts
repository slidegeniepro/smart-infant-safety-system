import type { AlertRecord } from './types';

export const mockAlertHistory: AlertRecord[] = [
  {
    id: '1',
    type: 'High Temperature',
    value: '30°C',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
  },
  {
    id: '2',
    type: 'Baby Cry',
    value: 'Detected',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
  },
  {
    id: '3',
    type: 'Air Pollution',
    value: '150 AQI',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
  },
  {
    id: '4',
    type: 'High Temperature',
    value: '31°C',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
  },
    {
    id: '5',
    type: 'Baby Cry',
    value: 'Detected',
    timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
  },
];
