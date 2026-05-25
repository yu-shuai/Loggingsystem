export enum LogLevel {
  VERBOSE = 'verbose',
  INFO = 'info',
  WARNING = 'warning',
  ERROR = 'error',
}

export const LogLevelPriority: Record<LogLevel, number> = {
  [LogLevel.VERBOSE]: 0,
  [LogLevel.INFO]: 1,
  [LogLevel.WARNING]: 2,
  [LogLevel.ERROR]: 3,
};

export interface LogEntry {
  timestamp: Date;
  level: LogLevel;
  message: string;
  context?: Record<string, unknown>;
}

export interface LogFormatter {
  format(entry: LogEntry): string;
}
