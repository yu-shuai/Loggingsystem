import { Logger, LogLevel, ConsoleTransport, FileTransport } from './index.js';

const logger = new Logger({ level: LogLevel.VERBOSE });

logger
  .addTransport(new ConsoleTransport({ level: LogLevel.INFO }))
  .addTransport(new FileTransport({ filePath: './app.log', level: LogLevel.WARNING }));

console.log('--- 示例演示开始 ---');

logger.verbose('这是一条 VERBOSE 调试日志，将被所有注册的 Transport 过滤。', {
  module: 'Auth',
  durationMs: 5,
});

// 4.2. INFO 等级日志 (满足控制台 INFO，但不满足文件 WARNING，仅控制台输出)
logger.info('这是一条 INFO 日志，用户成功登录。', {
  userId: 'user_1024',
});

logger.warning('这是一条 WARNING 日志，系统检测到内存使用率偏高。', {
  memoryUsage: '88%',
});

logger.error('这是一条 ERROR 日志，连接远程数据库超时！', {
  code: 'ETIMEDOUT',
  retries: 3,
});

console.log('--- 示例演示结束 ---');
