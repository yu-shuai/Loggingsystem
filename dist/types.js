"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogLevelPriority = exports.LogLevel = void 0;
var LogLevel;
(function (LogLevel) {
    LogLevel["VERBOSE"] = "verbose";
    LogLevel["INFO"] = "info";
    LogLevel["WARNING"] = "warning";
    LogLevel["ERROR"] = "error";
})(LogLevel || (exports.LogLevel = LogLevel = {}));
exports.LogLevelPriority = {
    [LogLevel.VERBOSE]: 0,
    [LogLevel.INFO]: 1,
    [LogLevel.WARNING]: 2,
    [LogLevel.ERROR]: 3,
};
