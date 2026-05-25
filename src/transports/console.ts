import { LogEntry, LogLevel } from '../types.js';
import { BaseTransport, TransportOptions } from './base.js';

/**
 * 控制台输出端实现类，继承自 BaseTransport。
 * 负责将格式化后的日志输出至不同的控制台流（stdout/stderr 等）。
 */
export class ConsoleTransport extends BaseTransport {
  constructor(options?: TransportOptions) {
    super(options);
  }

  /**
   * 实现抽象的 write 写入动作，将日志重定向到相应的系统控制台方法
   * @param entry 日志项
   */
  protected write(entry: LogEntry): void {
    const formattedMessage = this.formatter.format(entry);

    switch (entry.level) {
      case LogLevel.ERROR:
        console.error(formattedMessage);
        break;
      case LogLevel.WARNING:
        console.warn(formattedMessage);
        break;
      case LogLevel.INFO:
        console.info(formattedMessage);
        break;
      case LogLevel.VERBOSE:
      default:
        console.log(formattedMessage);
        break;
    }
  }
}
