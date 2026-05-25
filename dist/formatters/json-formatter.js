"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JSONFormatter = void 0;
class JSONFormatter {
    format(entry) {
        return JSON.stringify({
            timestamp: entry.timestamp.toISOString(),
            level: entry.level,
            message: entry.message,
            context: entry.context ?? {},
        });
    }
}
exports.JSONFormatter = JSONFormatter;
