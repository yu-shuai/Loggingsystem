import { LogEntry } from '../types.js';
import { BaseTransport, TransportOptions } from './base.js';

/**
 * 题目要求的模拟文件 IO 写入函数。
 * 现阶段模拟文件写入，直接输出特定格式的控制台消息。
 * @param filePath 文件物理路径
 * @param buffer 写入的数据缓冲区内容
 */
function NativeFileWriteSync(filePath: string, buffer: string): void {
  console.log(`[File IO ${filePath}] ${buffer}`);
}

/**
 * 文件输出端的专用配置参数接口
 */
export interface FileTransportOptions extends TransportOptions {
  /** 日志文件路径 */
  filePath: string;
}

/**
 * 文件输出端实现类，继承自 BaseTransport。
 * 封装了对物理文件的写入能力，支持无缝拓展。
 */
export class FileTransport extends BaseTransport {
  private filePath: string;

  constructor(options: FileTransportOptions) {
    const { filePath, ...baseOptions } = options;
    super(baseOptions);
    this.filePath = filePath;
  }

  /**
   * 实现抽象的 write 写入动作，调用底层 Native 文件写入接口
   * @param entry 日志项
   */
  protected write(entry: LogEntry): void {
    const formattedMessage = this.formatter.format(entry);
    NativeFileWriteSync(this.filePath, formattedMessage);
  }
}
