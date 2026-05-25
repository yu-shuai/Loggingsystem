"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConsoleTransport = void 0;
const types_js_1 = require("../types.js");
const base_js_1 = require("./base.js");
/**
 * 控制台输出端实现类，继承自 BaseTransport。
 * 负责将格式化后的日志输出至不同的控制台流（stdout/stderr 等）。
 */
class ConsoleTransport extends base_js_1.BaseTransport {
    constructor(options) {
        super(options);
    }
    /**
     * 实现抽象的 write 写入动作，将日志重定向到相应的系统控制台方法
     * @param entry 日志项
     */
    write(entry) {
        const formattedMessage = this.formatter.format(entry);
        switch (entry.level) {
            case types_js_1.LogLevel.ERROR:
                console.error(formattedMessage);
                break;
            case types_js_1.LogLevel.WARNING:
                console.warn(formattedMessage);
                break;
            case types_js_1.LogLevel.INFO:
                console.info(formattedMessage);
                break;
            case types_js_1.LogLevel.VERBOSE:
            default:
                console.log(formattedMessage);
                break;
        }
    }
}
exports.ConsoleTransport = ConsoleTransport;
