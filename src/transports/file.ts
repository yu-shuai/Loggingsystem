import { LogEntry } from '../types.js';
import { BaseTransport, TransportOptions } from './base.js';

function writeFileSync(filePath: string, buffer: string): void {
  console.log(`[File IO ${filePath}] ${buffer}`);
}

export interface FileTransportOptions extends TransportOptions {
  filePath: string;
}

export class FileTransport extends BaseTransport {
  private readonly filePath: string;

  constructor(options: FileTransportOptions) {
    const { filePath, ...baseOptions } = options;
    super(baseOptions);
    this.filePath = filePath;
  }

  protected write(entry: LogEntry): void {
    writeFileSync(this.filePath, this.formatter.format(entry));
  }
}
