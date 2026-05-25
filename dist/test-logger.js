"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const index_js_1 = require("./index.js");
console.log('=== 开始 Logger 集成测试 ===');
const logger = new index_js_1.Logger({ level: index_js_1.LogLevel.VERBOSE });
const consoleTransport = new index_js_1.ConsoleTransport({ level: index_js_1.LogLevel.INFO });
logger.addTransport(consoleTransport);
logger.addTransport(new index_js_1.FileTransport({
    filePath: './logs/app.json.log',
    level: index_js_1.LogLevel.WARNING,
    formatter: new index_js_1.JSONFormatter(),
}));
console.log('\n--- 场景一：各个等级日志分发与过滤测试 ---');
console.log('(全局级别: VERBOSE | 控制台阈值: INFO | 文件阈值: WARNING)\n');
logger.verbose('这是一条被过滤的 verbose 调试日志', { traceId: '123' });
logger.info('用户登录成功', { userId: 'u_9527', ip: '127.0.0.1' });
logger.warn('数据库连接池资源吃紧', { activeConnections: 45, max: 50 });
logger.error('文件系统写入失败', { diskSpaceRemaining: '12KB', reason: 'DiskFull' });
console.log('\n--- 场景二：全局日志级别提升测试 (设置为 ERROR) ---');
console.log('(全局级别: ERROR | 控制台阈值: INFO | 文件阈值: WARNING)');
console.log('(应该只输出 ERROR 日志，其他均被全局前置过滤)\n');
logger.setLevel(index_js_1.LogLevel.ERROR);
logger.info('全局过滤后的 INFO 业务日志');
logger.warn('全局过滤后的 WARNING 警告日志');
logger.error('全局未过滤的 ERROR 严重日志', { details: 'Critical failure' });
console.log('\n--- 场景三：动态移除输出端测试 (移除 ConsoleTransport) ---');
console.log('(全局级别重置回: VERBOSE | 控制台已移除 | 文件阈值: WARNING)');
console.log('(控制台不应再有输出，但文件输出端依然会响应异常日志)\n');
logger.setLevel(index_js_1.LogLevel.VERBOSE);
logger.removeTransport(consoleTransport);
logger.warn('动态移除控制台后的 WARNING 警告 (只有文件输出端记录)');
logger.error('动态移除控制台后的 ERROR 错误 (只有文件输出端记录)', { status: 'FileOnly' });
console.log('\n=== Logger 集成测试结束 ===');
