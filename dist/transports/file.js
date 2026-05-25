"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileTransport = void 0;
const base_js_1 = require("./base.js");
function writeFileSync(filePath, buffer) {
    console.log(`[File IO ${filePath}] ${buffer}`);
}
class FileTransport extends base_js_1.BaseTransport {
    filePath;
    constructor(options) {
        const { filePath, ...baseOptions } = options;
        super(baseOptions);
        this.filePath = filePath;
    }
    write(entry) {
        writeFileSync(this.filePath, this.formatter.format(entry));
    }
}
exports.FileTransport = FileTransport;
