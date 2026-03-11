export type Status = 'Safe' | 'Warning' | 'Danger';

export interface SensorData {
  airQuality: number;
  temperature: number;
  cryDetected: boolean;
}

export interface StatusLevels {
  airQuality: Status;
  temperature: Status;
  cryDetected: Status;
  overall: Status;
}

export interface AlertRecord {
  id: string;
  type: 'High Temperature' | 'Air Pollution' | 'Baby Cry';
  value: string;
  timestamp: Date;
}
