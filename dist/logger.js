"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Logger = void 0;
const types_js_1 = require("./types.js");
/**
 * 日志记录器主类，实现 ILogger 接口。
 * 遵循开闭原则 (OCP)：主类本身不感知具体的输出端（如控制台、文件、网络等），
 * 它仅通过 addTransport 动态接受 BaseTransport 抽象类的子类实例，并执行统一的日志分发。
 */
class Logger {
    level;
    transports = new Set();
    constructor(options = {}) {
        this.level = options.level ?? types_js_1.LogLevel.VERBOSE;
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
    addTransport(transport) {
        this.transports.add(transport);
        return this;
    }
    /**
     * 动态销毁/注销一个已存在的日志输出端
     * @param transport 日志输出端实例
     * @returns 当前 Logger 实例（支持链式调用）
     */
    removeTransport(transport) {
        this.transports.delete(transport);
        return this;
    }
    /**
     * 设置全局过滤级别
     * @param level 新的过滤阈值级别
     */
    setLevel(level) {
        this.level = level;
    }
    /**
     * 获取当前全局过滤级别
     */
    getLevel() {
        return this.level;
    }
    /**
     * 判断日志级别是否达到了全局的输出阈值
     * @param entryLevel 当前欲输出的日志级别
     */
    shouldLog(entryLevel) {
        const entryPriority = types_js_1.LogLevelPriority[entryLevel];
        const globalPriority = types_js_1.LogLevelPriority[this.level];
        return entryPriority >= globalPriority;
    }
    /**
     * 统一的日志记录分发入口
     * @param level 日志等级
     * @param message 日志消息
     * @param context 附加结构化上下文（严禁 any）
     */
    log(level, message, context) {
        // 1. 进行全局的日志过滤级别筛查，过滤不满足条件的日志，优化性能
        if (!this.shouldLog(level)) {
            return;
        }
        // 2. 组装结构化日志项（LogEntry）
        const entry = {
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
    verbose(message, context) {
        this.log(types_js_1.LogLevel.VERBOSE, message, context);
    }
    info(message, context) {
        this.log(types_js_1.LogLevel.INFO, message, context);
    }
    warn(message, context) {
        this.log(types_js_1.LogLevel.WARNING, message, context);
    }
    warning(message, context) {
        this.log(types_js_1.LogLevel.WARNING, message, context);
    }
    error(message, context) {
        this.log(types_js_1.LogLevel.ERROR, message, context);
    }
}
exports.Logger = Logger;
