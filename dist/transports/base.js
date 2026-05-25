"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseTransport = exports.DefaultSimpleFormatter = void 0;
const types_js_1 = require("../types.js");
class DefaultSimpleFormatter {
    format(entry) {
        const context = entry.context && Object.keys(entry.context).length
            ? ` | Context: ${JSON.stringify(entry.context)}`
            : '';
        return `[${entry.timestamp.toISOString()}] [${entry.level.toUpperCase()}] ${entry.message}${context}`;
    }
}
exports.DefaultSimpleFormatter = DefaultSimpleFormatter;
class BaseTransport {
    level = types_js_1.LogLevel.VERBOSE;
    formatter = new DefaultSimpleFormatter();
    constructor({ level, formatter } = {}) {
        this.level = level ?? this.level;
        this.formatter = formatter ?? this.formatter;
    }
    log(entry) {
        if (types_js_1.LogLevelPriority[entry.level] >= types_js_1.LogLevelPriority[this.level]) {
            this.write(entry);
        }
    }
}
exports.BaseTransport = BaseTransport;
