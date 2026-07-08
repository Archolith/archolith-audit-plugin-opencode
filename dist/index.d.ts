interface PluginContext {
    sessionId: string;
    config: Record<string, unknown>;
}
interface ToolExecuteAfterEvent {
    tool: string;
    result: unknown;
    durationMs: number;
}
export default function archolith_audit_plugin(context: PluginContext): {
    "tool.execute.after": (event: ToolExecuteAfterEvent) => void;
};
export {};
//# sourceMappingURL=index.d.ts.map