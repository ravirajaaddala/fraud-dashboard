export interface FraudUserSummary {
  userId: string;
  devices: string[];
  locations: string[];
  loginTimestamps: string[];
  lastKnownLocation: string;
  lastKnownDevice: string;
  recentLoginAttempts: number;
  flaggedAlready: boolean;
  notes?: string;
}