import { LogLevel } from './types.js';

/**
 * 统一的日志记录器接口，所有具体的 Logger 主类都必须实现该接口。
 */
export interface ILogger {
  /**
   * 记录 VERBOSE 级别的日志（详细调试信息）
   * @param message 日志消息
   * @param context 附加结构化数据，严禁 any
   */
  verbose(message: string, context?: Record<string, unknown>): void;

  /**
   * 记录 INFO 级别的日志（关键业务事件）
   * @param message 日志消息
   * @param context 附加结构化数据，严禁 any
   */
  info(message: string, context?: Record<string, unknown>): void;

  /**
   * 记录 WARNING 级别的日志（潜在问题警告）
   * @param message 日志消息
   * @param context 附加结构化数据，严禁 any
   */
  warn(message: string, context?: Record<string, unknown>): void;

  /**
   * 记录 WARNING 级别的日志（潜在问题警告）
   * @param message 日志消息
   * @param context 附加结构化数据，严禁 any
   */
  warning(message: string, context?: Record<string, unknown>): void;

  /**
   * 记录 ERROR 级别的日志（严重系统异常）
   * @param message 日志消息
   * @param context 附加结构化数据，严禁 any
   */
  error(message: string, context?: Record<string, unknown>): void;

  /**
   * 记录指定级别的日志（通用分发入口）
   * @param level 日志等级
   * @param message 日志消息
   * @param context 附加结构化数据，严禁 any
   */
  log(level: LogLevel, message: string, context?: Record<string, unknown>): void;
}
