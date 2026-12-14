// one session from the api
export interface Session {
  id: number;
  title: string;
  track: string;
  room: string;
  startTime: string;
  durationMinutes: number;
  speakers: string[];
  level: string;
  seatsLeft: number;
  description: string;
}
