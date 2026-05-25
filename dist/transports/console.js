"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConsoleTransport = void 0;
const types_js_1 = require("../types.js");
const base_js_1 = require("./base.js");
class ConsoleTransport extends base_js_1.BaseTransport {
    write(entry) {
        switch (entry.level) {
            case types_js_1.LogLevel.ERROR:
                console.error(this.formatter.format(entry));
                return;
            case types_js_1.LogLevel.WARNING:
                console.warn(this.formatter.format(entry));
                return;
            case types_js_1.LogLevel.INFO:
                console.info(this.formatter.format(entry));
                return;
            default:
                console.log(this.formatter.format(entry));
        }
    }
}
exports.ConsoleTransport = ConsoleTransport;
