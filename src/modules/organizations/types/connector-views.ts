/** Fields consumed by the existing integration views. Type contracts only;
 * requests, response unwrapping and runtime validation are unchanged. */
export interface ConnectorInstance {
  id: string; name: string; type: string; status: string; createdAt: string;
  health?: { lastSuccessfulDeliveryAt?: string | null };
}
export interface ConnectorTypeView {
  type: string; displayName: string; description: string;
  configFields?: { key: string; label: string; secret?: boolean; required?: boolean }[];
}
export interface ConnectorAuditEntry {
  id: string; action: string; createdAt: string;
  actorId?: string | null; connectorId?: string | null; changesSummary?: unknown;
}
export interface ConnectorDelivery {
  id: string; status: string; notificationType: string; severity: string;
  responseStatusCode?: number; latencyMs?: number; attempts: number; maxAttempts: number; createdAt: string;
}
export interface ConnectorRoute {
  id: string; eventType: string; severity?: string; environment?: string; createdAt: string; enabled: boolean;
}
export interface ConnectorTestRun { id: string; status: string; durationMs?: number; createdAt: string }
export interface ConnectorListResponse<T> { data: T[]; meta?: { total?: number } }
export interface SlackChannelView { id: string; name: string; isPrivate?: boolean }
