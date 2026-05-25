"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Logger = void 0;
const types_js_1 = require("./types.js");
class Logger {
    level = types_js_1.LogLevel.VERBOSE;
    transports;
    constructor({ level, transports = [] } = {}) {
        this.level = level ?? this.level;
        this.transports = new Set(transports);
    }
    addTransport(transport) {
        this.transports.add(transport);
        return this;
    }
    removeTransport(transport) {
        this.transports.delete(transport);
        return this;
    }
    setLevel(level) {
        this.level = level;
    }
    getLevel() {
        return this.level;
    }
    log(level, message, context) {
        if (types_js_1.LogLevelPriority[level] < types_js_1.LogLevelPriority[this.level]) {
            return;
        }
        const entry = {
            timestamp: new Date(),
            level,
            message,
            context,
        };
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
