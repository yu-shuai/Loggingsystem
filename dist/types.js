"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogLevelPriority = exports.LogLevel = void 0;
/**
 * 日志等级枚举，按级别由低到高排列
 */
var LogLevel;
(function (LogLevel) {
    LogLevel["VERBOSE"] = "verbose";
    LogLevel["INFO"] = "info";
    LogLevel["WARNING"] = "warning";
    LogLevel["ERROR"] = "error";
})(LogLevel || (exports.LogLevel = LogLevel = {}));
/**
 * 各日志等级的优先级权重映射表，数值越高表示越严重
 */
exports.LogLevelPriority = {
    [LogLevel.VERBOSE]: 0,
    [LogLevel.INFO]: 1,
    [LogLevel.WARNING]: 2,
    [LogLevel.ERROR]: 3,
};
