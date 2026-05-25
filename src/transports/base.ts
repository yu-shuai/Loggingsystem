import { LogEntry, LogLevel, LogLevelPriority, LogFormatter } from '../types.js';

/**
 * 默认实现的简单格式化器，若用户未传入自定义格式化器，则使用此实现
 */
export class DefaultSimpleFormatter implements LogFormatter {
  public format(entry: LogEntry): string {
    const isoString = entry.timestamp.toISOString();
    // 补齐长度以对齐输出效果
    const levelStr = entry.level.toUpperCase();
    const contextStr = entry.context && Object.keys(entry.context).length > 0
      ? ` | Context: ${JSON.stringify(entry.context)}`
      : '';
    return `[${isoString}] [${levelStr}] ${entry.message}${contextStr}`;
  }
}

/**
 * 基础输出端配置接口
 */
export interface TransportOptions {
  /** 该输出端的最低日志记录阈值，默认为 LogLevel.VERBOSE */
  level?: LogLevel;
  /** 该输出端专用的格式化器，默认为 DefaultSimpleFormatter */
  formatter?: LogFormatter;
}

/**
 * 所有日志输出端（Transports）的抽象基类
 */
export abstract class BaseTransport {
  protected level: LogLevel;
  protected formatter: LogFormatter;

  constructor(options: TransportOptions = {}) {
    this.level = options.level ?? LogLevel.VERBOSE;
    this.formatter = options.formatter ?? new DefaultSimpleFormatter();
  }

  /**
   * 判断日志的级别是否高于或等于该输出端所允许的最低级别阈值
   * @param entryLevel 被写入日志的级别
   * @returns 是否允许写入
   */
  protected shouldLog(entryLevel: LogLevel): boolean {
    const entryPriority = LogLevelPriority[entryLevel];
    const transportPriority = LogLevelPriority[this.level];
    return entryPriority >= transportPriority;
  }

  /**
   * 接收 Logger 主类传递过来的日志条目。
   * 基类先统一过滤级别，校验通过后再调用子类实现的 write 进行真实媒介输出。
   * @param entry 日志条目
   */
  public log(entry: LogEntry): void {
    if (this.shouldLog(entry.level)) {
      this.write(entry);
    }
  }

  /**
   * 由具体输出介质子类实现的物理写入动作
   * @param entry 日志条目
   */
  protected abstract write(entry: LogEntry): void;
}
