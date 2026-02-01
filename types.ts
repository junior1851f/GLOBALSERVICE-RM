
export type RouteOption = 'B' | 'D';
export type ShiftOption = 'Diurno' | 'Noturno';
export type ScheduleOption = '12x36' | '5x2' | '6x1';
export type WorkBreakOption = 'Sim' | 'Não';

export interface User {
  id: string;
  name: string;
  password: string;
  createdAt: string;
}

export interface Reassignment {
  id: string;
  requester: string;
  drt: string;
  employeeName: string;
  currentRoute: RouteOption;
  currentShift: ShiftOption;
  currentPost: string;
  newRoute: RouteOption;
  newShift: ShiftOption;
  newPost: string;
  startTime: string;
  endTime: string;
  workSchedule: ScheduleOption;
  startDate: string;
  dayOffDate: string;
  workBreak: WorkBreakOption;
  createdAt: string;
}

export interface Settings {
  whatsappNumber: string;
  masterPassword?: string; // Standard for admin tasks
}

export interface AuthState {
  user: User | null;
}
