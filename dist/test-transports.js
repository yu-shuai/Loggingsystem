"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const types_js_1 = require("./types.js");
const console_js_1 = require("./transports/console.js");
const file_js_1 = require("./transports/file.js");
// 初始化控制台输出端，过滤阈值为 INFO (只输出 INFO, WARNING, ERROR)
const consoleTransport = new console_js_1.ConsoleTransport({ level: types_js_1.LogLevel.INFO });
// 初始化文件输出端，过滤阈值为 WARNING (只输出 WARNING, ERROR)
const fileTransport = new file_js_1.FileTransport({ filePath: './app.log', level: types_js_1.LogLevel.WARNING });
// 定义三个不同等级的日志测试项
const testEntry1 = {
    timestamp: new Date(),
    level: types_js_1.LogLevel.VERBOSE,
    message: '这是一条 VERBOSE 调试日志 (控制台与文件都不应显示)',
    context: { user: 'Antigravity' }
};
const testEntry2 = {
    timestamp: new Date(),
    level: types_js_1.LogLevel.INFO,
    message: '这是一条 INFO 业务日志 (控制台显示，文件不应显示)',
    context: { service: 'AuthService' }
};
const testEntry3 = {
    timestamp: new Date(),
    level: types_js_1.LogLevel.ERROR,
    message: '这是一条 ERROR 严重异常日志 (控制台与文件都应当显示)',
    context: { code: 500, err: 'ConnectionTimeout' }
};
console.log('--- 开始测试控制台输出端 (阈值: INFO) ---');
consoleTransport.log(testEntry1);
consoleTransport.log(testEntry2);
consoleTransport.log(testEntry3);
console.log('\n--- 开始测试文件输出端 (阈值: WARNING) ---');
fileTransport.log(testEntry1);
fileTransport.log(testEntry2);
fileTransport.log(testEntry3);
