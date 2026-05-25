import { LogEntry, LogFormatter } from '../types.js';

/**
 * JSON 格式化器类，实现 LogFormatter 接口。
 * 负责将结构化的 LogEntry 序列化为单行 JSON 字符串，方便 ELK 等外部系统消费。
 */
export class JSONFormatter implements LogFormatter {
  /**
   * 将日志项序列化为 JSON 字符串
   * @param entry 日志项
   * @returns JSON 字符串
   */
  public format(entry: LogEntry): string {
    return JSON.stringify({
      timestamp: entry.timestamp.toISOString(),
      level: entry.level,
      message: entry.message,
      context: entry.context ?? {},
    });
  }
}
