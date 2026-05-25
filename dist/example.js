"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("./index.js");
// 1. 初始化 Logger 主类，设置全局过滤阈值为 VERBOSE
const logger = new index_js_1.Logger({ level: index_js_1.LogLevel.VERBOSE });
// 2. 注册控制台输出端 (设置过滤阈值为 INFO，即只显示 INFO / WARNING / ERROR)
const consoleTransport = new index_js_1.ConsoleTransport({
    level: index_js_1.LogLevel.INFO,
});
logger.addTransport(consoleTransport);
// 3. 注册文件输出端 (模拟写入，设置过滤阈值为 WARNING，即只显示 WARNING / ERROR)
const fileTransport = new index_js_1.FileTransport({
    filePath: './app.log',
    level: index_js_1.LogLevel.WARNING,
});
logger.addTransport(fileTransport);
console.log('--- 示例演示开始 ---');
// 4. 调用接口打印不同等级的日志
// 4.1. VERBOSE 等级日志 (低于控制台 INFO 和文件 WARNING 的限制，不会输出)
logger.verbose('这是一条 VERBOSE 调试日志，将被所有注册的 Transport 过滤。', {
    module: 'Auth',
    durationMs: 5,
});
// 4.2. INFO 等级日志 (满足控制台 INFO，但不满足文件 WARNING，仅控制台输出)
logger.info('这是一条 INFO 日志，用户成功登录。', {
    userId: 'user_1024',
});
// 4.3. WARNING 等级日志 (调用新支持的 .warning() 接口，满足两者条件，均会输出)
logger.warning('这是一条 WARNING 日志，系统检测到内存使用率偏高。', {
    memoryUsage: '88%',
});
// 4.4. ERROR 等级日志 (调用 .error() 接口，满足两者条件，均会输出)
logger.error('这是一条 ERROR 日志，连接远程数据库超时！', {
    code: 'ETIMEDOUT',
    retries: 3,
});
console.log('--- 示例演示结束 ---');
