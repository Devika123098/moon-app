export type MoonPhaseInfo = {
  phase: string;
  phaseEmoji: string;

  waxing: boolean;
  waning: boolean;

  lunarAge: number;
  lunarAgePercent: number;
  lunationNumber: number;
  lunarDistance: number;

  nextFullMoon: string;  
  lastFullMoon: string;
}

export type MoonApiResponse = {
  status: "ok";
  error: string | null;
  data: MoonPhaseInfo;
}