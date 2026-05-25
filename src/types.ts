/**
 * 日志等级枚举，按级别由低到高排列
 */
export enum LogLevel {
  VERBOSE = 'verbose',
  INFO = 'info',
  WARNING = 'warning',
  ERROR = 'error',
}

/**
 * 各日志等级的优先级权重映射表，数值越高表示越严重
 */
export const LogLevelPriority: Record<LogLevel, number> = {
  [LogLevel.VERBOSE]: 0,
  [LogLevel.INFO]: 1,
  [LogLevel.WARNING]: 2,
  [LogLevel.ERROR]: 3,
};

/**
 * 结构化的单条日志项接口
 */
export interface LogEntry {
  /** 日志发生的时间戳 */
  timestamp: Date;
  /** 日志等级 */
  level: LogLevel;
  /** 日志主体消息内容 */
  message: string;
  /** 结构化的上下文附加元数据，类型严谨，禁止使用 any */
  context?: Record<string, unknown>;
}

/**
 * 日志格式化器接口，解耦具体排版与日志输出端
 */
export interface LogFormatter {
  /**
   * 格式化日志项为最终输出的字符串
   * @param entry 结构化日志项
   * @returns 格式化后的字符串
   */
  format(entry: LogEntry): string;
}
