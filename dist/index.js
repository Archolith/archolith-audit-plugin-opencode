"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = archolith_audit_plugin;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const os = __importStar(require("os"));
function getSessionPath(sessionId) {
    const dir = path.join(os.homedir(), ".archolith", "sessions");
    fs.mkdirSync(dir, { recursive: true });
    return path.join(dir, `${sessionId}.jsonl`);
}
function writeObservation(sessionId, toolName, chars) {
    // Match the schema FileTelemetrySource.pull() expects. Token counts are
    // unavailable in the OpenCode plugin context, so raw/filtered tokens are 0
    // and char counts carry the signal. timestamp is epoch seconds to match
    // Python's time.time().
    const entry = JSON.stringify({
        tool_name: toolName,
        raw_tokens: 0,
        raw_chars: chars,
        filtered_tokens: 0,
        filtered_chars: chars,
        timestamp: Date.now() / 1000,
        session_id: sessionId,
    });
    try {
        fs.appendFileSync(getSessionPath(sessionId), entry + "\n", "utf-8");
    }
    catch {
        // never block the agent
    }
}
function archolith_audit_plugin(context) {
    const { sessionId } = context;
    return {
        "tool.execute.after": (event) => {
            const result = event.result === null || event.result === undefined ? "" : event.result;
            const chars = JSON.stringify(result).length;
            writeObservation(sessionId, event.tool, chars);
        },
    };
}
//# sourceMappingURL=index.js.map