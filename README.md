# TypeScript 极简高扩展性日志系统 (Logger System)

本项目是一个遵循面向对象设计原则（特别是 **SOLID 原则**）构建的 TypeScript 日志系统。旨在为 Web 应用或 Node.js 服务提供高内聚、低耦合、开箱即用且易于二次扩展的日志记录能力。

***

## 📖 设计理念 (Design Philosophy)

日志系统的底层设计精髓在于：**“将日志的分发、排版格式与实际物理介质物理写入彻底解耦”**。

```mermaid
graph TD
    App[应用代码] -->|调用| Logger[Logger 主类]
    Logger -->|分发| T1[ConsoleTransport]
    Logger -->|分发| T2[FileTransport]
    Logger -->|分发| T3[更多自定义 Transport...]
    T1 -->|调用格式化| F1[DefaultSimpleFormatter]
    T2 -->|调用格式化| F2[JSONFormatter]
```

### 1. 开闭原则 (Open-Closed Principle, OCP)

- **核心机制**：`Logger` 主类内部维护的是抽象的 `BaseTransport` 集合，而不是具体的控制台或文件输出实例。
- **扩展表现**：当未来需要将日志发送到 HTTP 服务、阿里云 SLS、或本地浏览器 IndexedDB 时，**完全不需要修改 Logger 主类的代码**，只需新建一个继承自 `BaseTransport` 的具体类并通过 `.addTransport()` 动态注册即可。

### 2. 单一职责原则与策略模式 (Strategy Pattern)

- **排版解耦**：将日志的转换逻辑抽象为 `LogFormatter` 接口（策略接口）。每个 `Transport` 都可以灵活选择不同的策略：
  - 控制台使用美化的文本格式（`DefaultSimpleFormatter`）。
  - 文件使用机器易读的 JSON 格式（`JSONFormatter`）。
  - 开发者可以轻松定制如 XML 格式、CSV 格式等，且不受输出介质的限制。

### 3. 组合模式 (Composite Pattern)

- `Logger` 通过持有 `Set<BaseTransport>` 实现组合模式。一个日志触发动作会被自动广播到所有激活的输出介质中。

***

## 🛠️ 如何支持未来扩展 (Future Extension Guide)

### 1. 从模拟文件写入升级到真实的 Node.js 文件写入

现阶段我们使用 `NativeFileWriteSync` 模拟写入。在真实的 Node.js 生产环境中，只需修改 `src/transports/file.ts` 的 `write` 实现：

```typescript
import * as fs from 'fs';
// 在 write 方法中替换为：
protected write(entry: LogEntry): void {
  const formattedMessage = this.formatter.format(entry);
  fs.appendFileSync(this.filePath, formattedMessage + '\n', 'utf8');
}
```

### 2. 扩展至 Web 应用前端日志上报（HTTP 上报）

如果在浏览器环境运行，文件 IO 受限，我们希望收集报错并上报服务器，只需实现一个新的 `HttpTransport`：

```typescript
import { BaseTransport, LogEntry } from '../index.js';

export class HttpTransport extends BaseTransport {
  private endpoint: string;

  constructor(options: { endpoint: string; level?: LogLevel }) {
    super(options);
    this.endpoint = options.endpoint;
  }

  protected write(entry: LogEntry): void {
    const payload = this.formatter.format(entry);
    // 使用 fetch 异步上报至服务端收集系统
    fetch(this.endpoint, {
      method: 'POST',
      body: payload,
      headers: { 'Content-Type': 'application/json' }
    }).catch(err => console.warn('Log report failed:', err));
  }
}
```

***

## 🚀 快速开始与使用示例

### 安装依赖

```bash
npm install
```

### 编译项目

```bash
npx tsc
```

### 运行示例

```bash
node dist/example.js
```

### 核心代码调用示例

```typescript
import { Logger, LogLevel, ConsoleTransport, FileTransport, JSONFormatter } from './dist/index.js';

// 初始化
const logger = new Logger({ level: LogLevel.VERBOSE });

// 控制台输出
logger.addTransport(new ConsoleTransport({ level: LogLevel.INFO }));

// 文件输出 (使用 JSON 格式)
logger.addTransport(new FileTransport({
  filePath: './logs/app.log',
  level: LogLevel.WARNING,
  formatter: new JSONFormatter()
}));

// 打印日志
logger.info('这是一条信息日志，仅控制台输出');
logger.warning('这是一条警告日志，控制台与文件模拟均会输出', { errorToken: 'XYZ' });
```

***

## 💡 进一步完善和优化的建议 (Potential Refinements)

若该系统要完全对接企业级大型 Web/Node 应用，可以在以下几个方向继续完善：

1. **异步队列与批量写入 (Async Buffering)**
   - *问题*：频繁写入文件或发送 HTTP 请求会消耗大量 I/O 资源。
   - *方案*：在 `BaseTransport` 或 `FileTransport` 中建立内存缓冲区（Buffer Queue），每积攒 50 条日志或每隔 5 秒，进行一次批量写入，降低 I/O 压力。
2. **多平台适配 (Multi-Platform Adapters)**
   - *方案*：根据当前运行环境（Node.js / Browser）动态选择默认注册的输出端。在前端 Web 中可自动注册 `ConsoleTransport` 和基于 `fetch` 的上报端，而在 Node.js 中自动注册 `FileTransport`。
3. **日志滚动轮转 (Log Rotation)**
   - *问题*：长期运行的项目，单个日志文件体积会无限制增大。
   - *方案*：升级 `FileTransport`，支持按日期（如每天生成一个新文件）或按大小（文件超过 10MB 自动重命名归档并创建新文件）进行日志轮转。
4. **日志级别颜色 (Colorized Output)**
   - *方案*：为 `ConsoleTransport` 编写专门的色彩格式化器，在控制台输出中利用 ANSI 代码为 `[ERROR]` 标红，`[WARNING]` 标黄，提高开发人员排查效率。

