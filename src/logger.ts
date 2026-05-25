import { LogLevel, LogEntry, LogLevelPriority } from './types.js';
import { ILogger } from './logger.interface.js';
import { BaseTransport } from './transports/base.js';

/**
 * Logger 初始化配置参数接口
 */
export interface LoggerOptions {
  /** 全局的最低日志记录级别过滤阈值，默认为 LogLevel.VERBOSE */
  level?: LogLevel;
  /** 初始化时预注册的日志输出端列表 */
  transports?: BaseTransport[];
}

/**
 * 日志记录器主类，实现 ILogger 接口。
 * 遵循开闭原则 (OCP)：主类本身不感知具体的输出端（如控制台、文件、网络等），
 * 它仅通过 addTransport 动态接受 BaseTransport 抽象类的子类实例，并执行统一的日志分发。
 */
export class Logger implements ILogger {
  private level: LogLevel;
  private transports: Set<BaseTransport> = new Set();

  constructor(options: LoggerOptions = {}) {
    this.level = options.level ?? LogLevel.VERBOSE;
    if (options.transports) {
      for (const transport of options.transports) {
        this.addTransport(transport);
      }
    }
  }

  /**
   * 动态注册一个新的日志输出端
   * @param transport 日志输出端实例
   * @returns 当前 Logger 实例（支持链式调用）
   */
  public addTransport(transport: BaseTransport): this {
    this.transports.add(transport);
    return this;
  }

  /**
   * 动态销毁/注销一个已存在的日志输出端
   * @param transport 日志输出端实例
   * @returns 当前 Logger 实例（支持链式调用）
   */
  public removeTransport(transport: BaseTransport): this {
    this.transports.delete(transport);
    return this;
  }

  /**
   * 设置全局过滤级别
   * @param level 新的过滤阈值级别
   */
  public setLevel(level: LogLevel): void {
    this.level = level;
  }

  /**
   * 获取当前全局过滤级别
   */
  public getLevel(): LogLevel {
    return this.level;
  }

  /**
   * 判断日志级别是否达到了全局的输出阈值
   * @param entryLevel 当前欲输出的日志级别
   */
  private shouldLog(entryLevel: LogLevel): boolean {
    const entryPriority = LogLevelPriority[entryLevel];
    const globalPriority = LogLevelPriority[this.level];
    return entryPriority >= globalPriority;
  }

  /**
   * 统一的日志记录分发入口
   * @param level 日志等级
   * @param message 日志消息
   * @param context 附加结构化上下文（严禁 any）
   */
  public log(level: LogLevel, message: string, context?: Record<string, unknown>): void {
    // 1. 进行全局的日志过滤级别筛查，过滤不满足条件的日志，优化性能
    if (!this.shouldLog(level)) {
      return;
    }

    // 2. 组装结构化日志项（LogEntry）
    const entry: LogEntry = {
      timestamp: new Date(),
      level,
      message,
      context,
    };

    // 3. 将日志项分发到所有已注册的输出介质中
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
