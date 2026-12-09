import { apiClient } from "@/infrastructure/api-client/axios";
import type {
  ErrorGroup,
  ErrorGroupSeverity,
  ErrorGroupHistoryItem,
  RelatedErrorEvent,
  ErrorGroupFilterState,
  ErrorGroupStatus,
  ErrorGroupDetail,
} from "../types/error-group";

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function pickArrayPayload(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (!isRecord(payload)) return [];

  const candidates = [
    payload.items,
    payload.groups,
    payload.results,
    payload.rows,
    isRecord(payload.data) ? payload.data.items : undefined,
    isRecord(payload.data) ? payload.data.groups : undefined,
    isRecord(payload.data) ? payload.data.results : undefined,
    isRecord(payload.data) ? payload.data.rows : undefined,
    payload.data,
  ];

  for (const candidate of candidates) {
    if (Array.isArray(candidate)) return candidate;
  }

  return [];
}

function normalizeErrorGroup(raw: unknown): ErrorGroup {
  if (!isRecord(raw)) {
    throw new Error("Invalid error-group response");
  }
  const id = String(raw.id ?? raw.groupId ?? raw.group_id ?? raw.publicId ?? raw.public_id ?? raw.fingerprint ?? "");
  if (!id) throw new Error("Invalid error-group response");

  const publicId = raw.publicId ?? raw.public_id ?? undefined;
  const occ = (raw.occurrences && typeof raw.occurrences === "object" ? raw.occurrences : {}) as Record<string, unknown>;
  const firstSeen = occ.firstSeenAt ?? raw.firstSeen ?? raw.firstSeenAt ?? raw.first_seen_at;
  const lastSeen = occ.lastSeenAt ?? raw.lastSeen ?? raw.lastSeenAt ?? raw.last_seen_at;
  const occurrenceCount = Number(occ.count ?? raw.occurrenceCount ?? raw.occurrence_count ?? 1);

  const sevObj = (raw.severity && typeof raw.severity === "object" ? raw.severity : {}) as Record<string, unknown>;
  const highestSev = String(sevObj.highest ?? raw.highestSeverity ?? raw.highest_severity ?? "error").toLowerCase() as ErrorGroupSeverity;
  const latestSev = String(sevObj.latest ?? raw.latestSeverity ?? raw.latest_severity ?? "error").toLowerCase() as ErrorGroupSeverity;

  const regObj = (raw.regression && typeof raw.regression === "object" ? raw.regression : {}) as Record<string, unknown>;
  const regressionCount = Number(regObj.count ?? raw.regressionCount ?? raw.regression_count ?? 0);
  const lastRegressedAt = regObj.lastRegressedAt ?? raw.lastRegressedAt ?? raw.last_regressed_at ?? null;

  const relObj = (raw.release && typeof raw.release === "object" ? raw.release : {}) as Record<string, unknown>;
  const latestRelease = relObj.latest ?? raw.latestRelease ?? raw.latest_release ?? null;
  const resolvedRelease = relObj.resolvedIn ?? raw.resolvedRelease ?? raw.resolved_release ?? null;

  const evtObj = (raw.latestEvent && typeof raw.latestEvent === "object" ? raw.latestEvent : {}) as Record<string, unknown>;
  const traceObj = (evtObj.trace && typeof evtObj.trace === "object" ? evtObj.trace : {}) as Record<string, unknown>;
  const lastErrorName = evtObj.errorName ?? raw.lastErrorName ?? raw.last_error_name ?? "Error";
  const lastErrorMessage = evtObj.message ?? raw.lastErrorMessage ?? raw.last_error_message ?? "";
  const lastStatusCode = evtObj.statusCode ?? raw.lastStatusCode ?? raw.last_status_code ?? null;
  const lastTraceId = traceObj.traceId ?? raw.traceId ?? raw.lastTraceId ?? raw.last_trace_id ?? "";
  const tracePublicId = traceObj.publicId ?? raw.tracePublicId ?? raw.last_trace_public_id ?? null;

  return {
    ...raw,
    id,
    publicId,
    tracePublicId,
    fingerprint: raw.fingerprint ?? raw.publicId ?? raw.public_id ?? id,
    status: String(raw.status ?? "OPEN").toLowerCase() as ErrorGroupStatus,
    occurrences: {
      count: occurrenceCount,
      firstSeenAt: firstSeen,
      lastSeenAt: lastSeen,
    },
    severity: {
      highest: highestSev,
      latest: latestSev,
    },
    regression: {
      count: regressionCount,
      lastRegressedAt,
    },
    release: {
      latest: latestRelease,
      resolvedIn: resolvedRelease,
    },
    latestEvent: {
      publicId: evtObj.publicId ?? raw.latest_event_public_id ?? null,
      errorName: lastErrorName,
      message: lastErrorMessage,
      statusCode: lastStatusCode,
      trace: {
        publicId: tracePublicId,
        traceId: lastTraceId,
      },
    },
    occurrenceCount,
    occurrence_count: occurrenceCount,
    firstSeen,
    firstSeenAt: firstSeen,
    first_seen_at: firstSeen,
    lastSeen,
    lastSeenAt: lastSeen,
    last_seen_at: lastSeen,
    highestSeverity: highestSev,
    highest_severity: highestSev,
    latestSeverity: latestSev,
    latest_severity: latestSev,
    latestRelease,
    latest_release: latestRelease,
    lastErrorName,
    last_error_name: lastErrorName,
    lastErrorMessage,
    last_error_message: lastErrorMessage,
    lastStatusCode,
    last_status_code: lastStatusCode,
    isRegression: regressionCount > 0 && lastRegressedAt != null,
    regressionCount,
    regression_count: regressionCount,
    lastRegressedAt,
    latestSdkVersion: raw.latestSdkVersion ?? raw.latest_sdk_version ?? null,
    latestApplicationVersion: raw.latestApplicationVersion ?? raw.latest_application_version ?? null,
    environment: raw.environment ?? raw.latest_environment ?? null,
    service: raw.service ?? raw.latest_service ?? null,
    stackFrames: raw.stackFrames ?? [],
    route: raw.route ?? "",
    traceId: lastTraceId,
    fingerprintVersion: Number(raw.fingerprintVersion ?? raw.fingerprint_version ?? 1),
    resolvedAt: raw.resolvedAt ?? raw.resolved_at ?? null,
    resolvedRelease,
    mergedInto: raw.mergedInto ?? raw.merged_into ?? null,
    isMerged: Boolean(raw.isMerged ?? raw.is_merged),
  } as ErrorGroup;
}

function normalizeHistoryItem(raw: unknown): ErrorGroupHistoryItem {
  if (!raw || typeof raw !== "object" || typeof (raw as { id?: unknown }).id !== "string") {
    throw new Error("Invalid error-group history response");
  }
  return {
    ...(raw as Record<string, unknown>),
    id: (raw as Record<string, unknown>).id,
    groupId: (raw as Record<string, unknown>).groupId ?? (raw as Record<string, unknown>).group_id,
    actor: (raw as Record<string, unknown>).actor ?? (raw as Record<string, unknown>).actor_id ?? "System",
    timestamp: (raw as Record<string, unknown>).timestamp ?? (raw as Record<string, unknown>).created_at,
    action: (raw as Record<string, unknown>).action,
    oldValue: (raw as Record<string, unknown>).oldValue ?? (raw as Record<string, unknown>).old_value,
    newValue: (raw as Record<string, unknown>).newValue ?? (raw as Record<string, unknown>).new_value,
    metadata: (raw as Record<string, unknown>).metadata ?? {},
    previousStatus: (raw as Record<string, unknown>).previousStatus ?? (raw as Record<string, unknown>).previous_status ?? null,
    newStatus: (raw as Record<string, unknown>).newStatus ?? (raw as Record<string, unknown>).new_status ?? null,
    eventId: (raw as Record<string, unknown>).eventId ?? (raw as Record<string, unknown>).event_id ?? null,
    release: (raw as Record<string, unknown>).release ?? null,
    occurredAt: (raw as Record<string, unknown>).occurredAt ?? (raw as Record<string, unknown>).occurred_at ?? null,
    reason: (raw as Record<string, unknown>).reason ?? null,
  } as ErrorGroupHistoryItem;
}

function listPayload(response: unknown): unknown[] {
  const items = pickArrayPayload((response as { data?: unknown })?.data ?? response);
  return items;
}

export interface FetchErrorGroupsResult {
  items: ErrorGroup[];
  pagination: {
    nextCursor?: string | null;
    previousCursor?: string | null;
    hasNext?: boolean;
    hasPrevious?: boolean;
    limit?: number;
  };
  summary?: Record<string, unknown>;
}

export async function fetchErrorGroupsApi(
  orgId: string | null,
  filters: ErrorGroupFilterState,
  signal?: AbortSignal,
): Promise<FetchErrorGroupsResult> {
  if (!orgId) return { items: [], pagination: {} };
  const cleanParams: Record<string, string> = {};
  if (filters.status) cleanParams.status = filters.status.toUpperCase();
  if (filters.severity) cleanParams.severity = filters.severity;
  if (filters.isRegression) cleanParams.isRegression = filters.isRegression;
  if (filters.environment) cleanParams.environment = filters.environment;
  if (filters.release) cleanParams.release = filters.release;
  if (filters.sdkVersion) cleanParams.sdkVersion = filters.sdkVersion;
  if (filters.appVersion) cleanParams.appVersion = filters.appVersion;
  if (filters.search) cleanParams.search = filters.search;
  if (filters.project) cleanParams.project = filters.project;
  if (filters.range) cleanParams.range = filters.range;
  if (filters.from) cleanParams.from = filters.from;
  if (filters.to) cleanParams.to = filters.to;
  if (filters.cursor) cleanParams.cursor = filters.cursor;
  const response = await apiClient.get(`/organizations/${orgId}/observability/error-groups`, { params: cleanParams, signal });
  const envelope = response.data?.data ?? response.data ?? {};
  const pagination = envelope.pagination || response.data?.pagination || {};
  const summary = envelope.summary || response.data?.summary || {};
  return {
    items: listPayload(response).map(normalizeErrorGroup),
    pagination,
    summary,
  };
}

export async function fetchErrorGroupDetailApi(
  orgId: string | null,
  groupId: string,
  signal?: AbortSignal,
): Promise<ErrorGroupDetail | null> {
  if (!orgId || !groupId) return null;
  const response = await apiClient.get(
    `/organizations/${orgId}/observability/error-groups/${encodeURIComponent(groupId)}`,
    { signal },
  );
  const data = response.data?.data ?? response.data;
  if (!data || typeof data !== "object" || !data.id) return null;
  return normalizeErrorGroup(data) as ErrorGroupDetail;
}

export async function fetchErrorGroupHistoryApi(orgId: string | null, groupId: string): Promise<ErrorGroupHistoryItem[]> {
  if (!orgId || !groupId) return [];
  const response = await apiClient.get(`/organizations/${orgId}/observability/error-groups/${encodeURIComponent(groupId)}/history`);
  return listPayload(response).map(normalizeHistoryItem);
}

export async function fetchRelatedErrorEventsApi(orgId: string | null, groupId: string): Promise<RelatedErrorEvent[]> {
  if (!orgId || !groupId) return [];
  const response = await apiClient.get(`/organizations/${orgId}/observability/error-groups/${encodeURIComponent(groupId)}/events`);
  const items = listPayload(response);
  return items as RelatedErrorEvent[];
}

export async function updateErrorGroupStatusApi(
  orgId: string | null,
  groupId: string,
  status: ErrorGroupStatus,
  reason?: string,
  expectedVersion?: number,
): Promise<boolean> {
  if (!orgId || !groupId) throw new Error("Organization and group are required");
  await apiClient.patch(`/organizations/${orgId}/observability/error-groups/${encodeURIComponent(groupId)}/status`, {
    status,
    reason,
    comment: reason,
    ...(expectedVersion !== undefined ? { expectedVersion } : {}),
  });
  return true;
}

export async function mergeErrorGroupsApi(
  orgId: string | null,
  sourceGroupId: string,
  targetGroupId: string,
  reason?: string,
  expectedVersion?: number,
): Promise<boolean> {
  if (!orgId || !sourceGroupId || !targetGroupId) throw new Error("Organization and groups are required");
  await apiClient.post(`/organizations/${orgId}/observability/error-groups/${encodeURIComponent(sourceGroupId)}/merge`, {
    targetGroupId,
    reason,
    ...(expectedVersion !== undefined ? { expectedVersion } : {}),
  });
  return true;
}

export async function unmergeErrorGroupApi(
  orgId: string | null,
  groupId: string,
  reason?: string,
  expectedVersion?: number,
): Promise<boolean> {
  if (!orgId || !groupId) throw new Error("Organization and group are required");
  await apiClient.post(`/organizations/${orgId}/observability/error-groups/${encodeURIComponent(groupId)}/unmerge`, {
    reason,
    ...(expectedVersion !== undefined ? { expectedVersion } : {}),
  });
  return true;
}
