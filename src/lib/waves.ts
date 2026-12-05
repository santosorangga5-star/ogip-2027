export type RegistrationWaveId = "early-bird" | "normal" | "late-bird";

export interface RegistrationWave {
  id: RegistrationWaveId;
  label: string;
  shortLabel: string;
  startIso: string;
  endIso: string;
  dateRangeLabel: string;
  note: string;
}

export type WaveStatus = "upcoming" | "open" | "closed";

export interface ComputedWaveState {
  status: WaveStatus;
  activeWave: RegistrationWave | null;
  nextWave: RegistrationWave | null;
  targetTimestampMs: number | null;
  remainingMs: number;
  waveStatuses: Record<RegistrationWaveId, WaveStatus>;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function computeWaveState(
  waves: readonly RegistrationWave[],
  nowMs: number,
): ComputedWaveState {
  const waveStatuses = {} as Record<RegistrationWaveId, WaveStatus>;
  let activeWave: RegistrationWave | null = null;
  let nextWave: RegistrationWave | null = null;

  for (const wave of waves) {
    const startMs = Date.parse(wave.startIso);
    const endMs = Date.parse(wave.endIso);

    if (nowMs < startMs) {
      waveStatuses[wave.id] = "upcoming";
      if (!nextWave) {
        nextWave = wave;
      }
    } else if (nowMs <= endMs) {
      waveStatuses[wave.id] = "open";
      if (!activeWave) {
        activeWave = wave;
      }
    } else {
      waveStatuses[wave.id] = "closed";
    }
  }

  if (activeWave) {
    const endMs = Date.parse(activeWave.endIso);
    return {
      status: "open",
      activeWave,
      nextWave,
      targetTimestampMs: endMs,
      remainingMs: Math.max(0, endMs - nowMs),
      waveStatuses,
    };
  }

  if (nextWave) {
    const startMs = Date.parse(nextWave.startIso);
    return {
      status: "upcoming",
      activeWave: null,
      nextWave,
      targetTimestampMs: startMs,
      remainingMs: Math.max(0, startMs - nowMs),
      waveStatuses,
    };
  }

  return {
    status: "closed",
    activeWave: null,
    nextWave: null,
    targetTimestampMs: null,
    remainingMs: 0,
    waveStatuses,
  };
}

export function splitCountdown(remainingMs: number): CountdownParts {
  const totalSeconds = Math.max(0, Math.floor(remainingMs / 1000));
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

export function pad2(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, "0");
}
