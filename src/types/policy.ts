export type RuntimeMode = "grpc-sidecar" | "napi-inprocess";

export interface InitAssemblyOptions {
  gateway: string;
  apiKey: string;
  mode?: RuntimeMode;
  /**
   * Fail-closed posture for the native policy check (AAASM-4013). When `true`
   * (set only under `enforcementMode: "enforce"`), a runtime that returns no
   * authoritative verdict — the fail-open sentinel or an unknown decision — is
   * treated as a denial rather than an allow. Defaults to `false` (fail open),
   * preserving the advisory behavior for `observe` / `disabled` / unset modes.
   */
  failClosed?: boolean;
  /**
   * The agent identity the runtime session handshake is signed with
   * (AAASM-6520). The native `connect` signs the proof for this id and the
   * runtime drops a session whose proof does not verify, so it must be the same
   * id later passed to `register`. Omitted only by standalone callers that never
   * register.
   */
  agentId?: string;
}

export interface AssemblyRuntimeHandle {
  close: () => Promise<void>;
}
