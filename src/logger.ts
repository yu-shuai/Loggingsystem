import { LogLevel, LogEntry, LogLevelPriority } from './types.js';
import { ILogger } from './logger.interface.js';
import { BaseTransport } from './transports/base.js';

export interface LoggerOptions {
  level?: LogLevel;
  transports?: BaseTransport[];
}

export class Logger implements ILogger {
  private level = LogLevel.VERBOSE;
  private readonly transports: Set<BaseTransport>;

  constructor({ level, transports = [] }: LoggerOptions = {}) {
    this.level = level ?? this.level;
    this.transports = new Set(transports);
  }

  public addTransport(transport: BaseTransport): this {
    this.transports.add(transport);
    return this;
  }

  public removeTransport(transport: BaseTransport): this {
    this.transports.delete(transport);
    return this;
  }

  public setLevel(level: LogLevel): void {
    this.level = level;
  }

  public getLevel(): LogLevel {
    return this.level;
  }

  public log(level: LogLevel, message: string, context?: Record<string, unknown>): void {
    if (LogLevelPriority[level] < LogLevelPriority[this.level]) {
      return;
    }

    const entry: LogEntry = {
      timestamp: new Date(),
      level,
      message,
      context,
    };

    for (const transport of this.transports) {
      transport.log(entry);
    }
  }

  public verbose(message: string, context?: Record<string, unknown>): void {
    this.log(LogLevel.VERBOSE, message, context);
  }

  public info(message: string, context?: Record<string, unknown>): void {
    this.log(LogLevel.INFO, message, context);
  }

  public warn(message: string, context?: Record<string, unknown>): void {
    this.log(LogLevel.WARNING, message, context);
  }

  public warning(message: string, context?: Record<string, unknown>): void {
    this.log(LogLevel.WARNING, message, context);
  }

  public error(message: string, context?: Record<string, unknown>): void {
    this.log(LogLevel.ERROR, message, context);
  }
}
