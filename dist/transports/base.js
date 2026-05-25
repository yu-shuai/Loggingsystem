"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseTransport = exports.DefaultSimpleFormatter = void 0;
const types_js_1 = require("../types.js");
/**
 * 默认实现的简单格式化器，若用户未传入自定义格式化器，则使用此实现
 */
class DefaultSimpleFormatter {
    format(entry) {
        const isoString = entry.timestamp.toISOString();
        // 补齐长度以对齐输出效果
        const levelStr = entry.level.toUpperCase();
        const contextStr = entry.context && Object.keys(entry.context).length > 0
            ? ` | Context: ${JSON.stringify(entry.context)}`
            : '';
        return `[${isoString}] [${levelStr}] ${entry.message}${contextStr}`;
    }
}
exports.DefaultSimpleFormatter = DefaultSimpleFormatter;
/**
 * 所有日志输出端（Transports）的抽象基类
 */
class BaseTransport {
    level;
    formatter;
    constructor(options = {}) {
        this.level = options.level ?? types_js_1.LogLevel.VERBOSE;
        this.formatter = options.formatter ?? new DefaultSimpleFormatter();
    }
    /**
     * 判断日志的级别是否高于或等于该输出端所允许的最低级别阈值
     * @param entryLevel 被写入日志的级别
     * @returns 是否允许写入
     */
    shouldLog(entryLevel) {
        const entryPriority = types_js_1.LogLevelPriority[entryLevel];
        const transportPriority = types_js_1.LogLevelPriority[this.level];
        return entryPriority >= transportPriority;
    }
    /**
     * 接收 Logger 主类传递过来的日志条目。
     * 基类先统一过滤级别，校验通过后再调用子类实现的 write 进行真实媒介输出。
     * @param entry 日志条目
     */
    log(entry) {
        if (this.shouldLog(entry.level)) {
            this.write(entry);
        }
    }
}
exports.BaseTransport = BaseTransport;
