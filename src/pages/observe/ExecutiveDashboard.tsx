import { useMemo } from "react";
import { Link, useNavigate } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useObservabilityList } from "./hooks/useObservabilityApi";
import {
  PageHeader, TimeRangePicker, useTimeRangeParams, useTimeWindow, rangeParams, useSignalTimeline,
  SignalHistogram, ReadoutBand, Panel, EmptyNote, SeverityBadge, Timestamp, StatusBadge,
  formatCompact, formatLatency,
} from "@/shared/observe";
import type { ReadoutCell, TimeWindow } from "@/shared/observe";
import { useEndpointsAnalytics, useServicesAnalytics } from "@/modules/analytics/hooks/useAnalyticsV2";
import type { AnalyticsQueryParams } from "@/modules/analytics/api/analytics-v2.api";
import { useOrgStore } from "@/modules/organizations/store/org.store";
import { useErrorGroupsList } from "@/modules/error-groups/hooks/useErrorGroups";
import { BarList } from "@/pages/dashboards/widgets";
import { cn } from "@/lib/utils";

function analyticsWindow(w: TimeWindow): AnalyticsQueryParams {
  const bucket: AnalyticsQueryParams["window"] =
    w.ms <= 3_600_000 ? "1m" : w.ms <= 86_400_000 ? "5m" : w.ms <= 7 * 86_400_000 ? "1h" : "1d";
  return { from: w.from.toISOString(), to: w.to.toISOString(), window: bucket };
}

interface SignalRow {
  label: string;
  to: string;
  value: string;
  detail: string;
  tone?: "bad" | "warn" | "good";
  loading: boolean;
}

const TONE: Record<string, string> = {
  bad: "text-[var(--red)]",
  warn: "text-[var(--amber)]",
  good: "text-[var(--green)]",
};

/** One row per Observe signal: what it holds right now, one click to open it. */
function SignalIndex({ rows }: { rows: SignalRow[] }) {
  return (
    <ul className="divide-y divide-[var(--border)]">
      {rows.map((r) => (
        <li key={r.label}>
          <Link
            to={r.to}
            className="group grid grid-cols-[minmax(0,1fr)_auto_16px] items-center gap-x-3 gap-y-1 px-5 py-3 transition-colors hover:bg-[var(--bg2)] focus-visible:bg-[var(--bg2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--brand)]"
          >
            <span className="text-[13px] text-[var(--text)]">{r.label}</span>
            {r.loading ? (
              <span className="h-4 w-12 animate-pulse rounded-[4px] bg-[var(--bg3)]" />
            ) : (
              <span className="text-right font-[family-name:var(--mono)] text-[14px] tabular-nums text-[var(--text)]">{r.value}</span>
            )}
            <ArrowUpRight className="size-3.5 text-[var(--text3)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
            <span className={cn("col-span-3 text-[12px] leading-relaxed", r.tone ? TONE[r.tone] : "text-[var(--text3)]")}>{r.loading ? "" : r.detail}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function ExecutiveDashboard() {
  const navigate = useNavigate();
  const { timeRangeState } = useTimeRangeParams();
  const window = useTimeWindow(timeRangeState);
  const project = useOrgStore((s) => s.activeProjectSlug) ?? undefined;
  const scope = useMemo(() => ({ project, ...rangeParams(timeRangeState) }), [project, timeRangeState]);
  const overrides = useMemo(() => analyticsWindow(window), [window]);

  const singleItemParams = useMemo(() => ({ ...scope, limit: 1 }), [scope]);
  const servicesParams = useMemo(() => ({ ...overrides, limit: 12 }), [overrides]);
  const endpointsParams = useMemo(() => ({ ...overrides, limit: 50 }), [overrides]);
  const groupsParams = useMemo(
    () => ({
      status: "open",
      severity: "",
      isRegression: "",
      environment: "",
      release: "",
      sdkVersion: "",
      appVersion: "",
      minOccurrences: "",
      search: "",
      project,
      range: scope.range,
      from: scope.from,
      to: scope.to,
    }),
    [project, scope.range, scope.from, scope.to],
  );

  const queryClient = useQueryClient();
  const activeOrgId = useOrgStore((s) => s.activeOrgId);

  // Decouple secondary widget queries from the route-level blocking gate
  if (activeOrgId) {
    queryClient.setQueryDefaults(["observability", activeOrgId, "traces"], { meta: { nonBlocking: true } });
    queryClient.setQueryDefaults(["observability", activeOrgId, "logs"], { meta: { nonBlocking: true } });
    queryClient.setQueryDefaults(["observability", activeOrgId, "crons"], { meta: { nonBlocking: true } });
  }
  queryClient.setQueryDefaults(["observe-timeline"], { meta: { nonBlocking: true } });
  queryClient.setQueryDefaults(["analytics-v2", "services"], { meta: { nonBlocking: true } });
  queryClient.setQueryDefaults(["analytics-v2", "endpoints"], { meta: { nonBlocking: true } });
  queryClient.setQueryDefaults(["error-groups"], { meta: { nonBlocking: true } });

  const requests = useObservabilityList<Record<string, unknown>>("requests", singleItemParams);
  const errors = useObservabilityList<Record<string, unknown>>("errors", singleItemParams);
  const traces = useObservabilityList<Record<string, unknown>>("traces", singleItemParams);
  const logs = useObservabilityList<Record<string, unknown>>("logs", singleItemParams);
  const crons = useObservabilityList<Record<string, unknown>>("crons", singleItemParams);
  const traffic = useSignalTimeline("requests", scope, window, 72);
  const services = useServicesAnalytics(servicesParams);
  const endpoints = useEndpointsAnalytics(endpointsParams);
  const groups = useErrorGroupsList(groupsParams);

  const rq = requests.data?.summary ?? {};
  const rs = requests.data?.statistics ?? {};
  const total = Number(rq.total ?? 0);
  const failed = Number(rq.errors ?? 0);
  const errorRate = rs.errorRate != null ? Number(rs.errorRate) : total ? failed / total : 0;
  const es = errors.data?.summary ?? {};
  const errorEvents = Number(es.total ?? 0);
  const users = Number(es.affectedUsers ?? 0);
  const cs = crons.data?.summary ?? {};
  const cronFailed = Number(cs.failed ?? 0);
  const openGroups = groups.groups.length;
  const isErrorsLoading = errors.isLoading && !errors.data;

  const cells: ReadoutCell[] = [
    { label: "Requests", value: formatCompact(total), sub: `${formatCompact(total / Math.max(1, window.ms / 60_000))} per minute` },
    { label: "Error rate", value: `${(errorRate * 100).toFixed(2)}%`, sub: `${formatCompact(failed)} failed requests`, tone: errorRate >= 0.05 ? "bad" : errorRate >= 0.01 ? "warn" : "good" },
    { label: "p95 latency", value: rs.p95 != null ? formatLatency(Number(rs.p95)) : "—", sub: rs.p50 != null ? `p50 ${formatLatency(Number(rs.p50))}` : undefined, tone: Number(rs.p95 ?? 0) >= 1000 ? "bad" : Number(rs.p95 ?? 0) >= 500 ? "warn" : "neutral" },
    {
      label: "Error events",
      value: isErrorsLoading ? <span className="h-[22px] w-16 animate-pulse rounded-[4px] bg-[var(--bg3)] inline-block" /> : formatCompact(errorEvents),
      sub: isErrorsLoading ? undefined : `${formatCompact(Number(es.uniqueFingerprints ?? 0))} distinct groups`,
      tone: errorEvents > 0 ? "bad" : "good",
    },
    {
      label: "Affected users",
      value: isErrorsLoading ? <span className="h-[22px] w-16 animate-pulse rounded-[4px] bg-[var(--bg3)] inline-block" /> : formatCompact(users),
      sub: isErrorsLoading ? undefined : "saw at least one error",
    },
  ];

  const signals: SignalRow[] = [
    { label: "Requests", to: "/observability/requests", value: formatCompact(total), detail: total ? `${(errorRate * 100).toFixed(2)}% errors · p99 ${rs.p99 != null ? formatLatency(Number(rs.p99)) : "—"}` : "no traffic", tone: errorRate >= 0.05 ? "bad" : undefined, loading: requests.isLoading },
    { label: "Errors", to: "/observability/errors", value: formatCompact(errorEvents), detail: `${formatCompact(Number(es.fatal ?? 0))} fatal`, tone: Number(es.fatal ?? 0) > 0 ? "bad" : undefined, loading: errors.isLoading },
    { label: "Error groups", to: "/observability/error-groups", value: formatCompact(openGroups), detail: "open issues seen in window", tone: openGroups > 0 ? "warn" : undefined, loading: groups.isLoading },
    { label: "Traces", to: "/observability/traces", value: formatCompact(Number(traces.data?.summary?.total ?? 0)), detail: traces.data?.statistics?.p95 != null ? `p95 ${formatLatency(Number(traces.data.statistics.p95))}` : "distributed traces", loading: traces.isLoading },
    { label: "Logs", to: "/observability/logs", value: formatCompact(Number(logs.data?.summary?.total ?? 0)), detail: `${formatCompact(Number(logs.data?.summary?.errorLogs ?? 0))} error lines`, tone: Number(logs.data?.summary?.errorLogs ?? 0) > 0 ? "warn" : undefined, loading: logs.isLoading },
    { label: "Cron check-ins", to: "/observability/crons", value: formatCompact(Number(cs.total ?? 0)), detail: cronFailed ? `${cronFailed} failed` : `${formatCompact(Number(cs.uniqueMonitors ?? 0))} monitors healthy`, tone: cronFailed > 0 ? "bad" : Number(cs.total ?? 0) > 0 ? "good" : undefined, loading: crons.isLoading },
  ];

  const serviceRows = services.data?.data?.table?.rows ?? [];
  const slowest = [...(endpoints.data?.data?.table?.rows ?? [])].sort((a, b) => (b.p95Ms ?? 0) - (a.p95Ms ?? 0)).slice(0, 6);
  const topGroups = [...groups.groups]
    .sort((a, b) => Number(b.occurrences?.count ?? b.occurrenceCount ?? 0) - Number(a.occurrences?.count ?? a.occurrenceCount ?? 0))
    .slice(0, 6);

  return (
    <div className="min-w-0 flex flex-col gap-4">
      <PageHeader
        title="Overview"
        actions={<TimeRangePicker />}
      />

      <ReadoutBand cells={cells} loading={requests.isLoading && !requests.data} />

      <div className="min-w-0 grid gap-4 xl:grid-cols-[minmax(0,5fr)_minmax(0,3fr)]">
        <Panel title="Traffic" description="Requests per bucket, with the failed share stacked in red." flush>
          <SignalHistogram bars={traffic.bars} loading={traffic.isLoading} height={132} countLabel="Requests" errorLabel="Errors" className="px-5 pb-4 pt-4" />
        </Panel>
        <Panel title="Signals" flush>
          <SignalIndex rows={signals} />
        </Panel>
      </div>

      <Panel title="Services" description="Health per service from the analytics rollups." flush>
        {services.isLoading ? (
          <div className="min-w-0 flex flex-col gap-1.5 p-5">{Array.from({ length: 4 }, (_, i) => <div key={i} className="h-8 animate-pulse rounded-[var(--radius)] bg-[var(--bg2)]" />)}</div>
        ) : serviceRows.length === 0 ? (
          <div className="p-5"><EmptyNote>No service rollups for this window yet. Services appear once requests are ingested and the analytics workers have run.</EmptyNote></div>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-[680px]">
              <div className="min-w-0 grid grid-cols-[minmax(0,1fr)_96px_90px_90px_100px_100px] gap-4 border-b border-[var(--border)] px-5 py-2.5 text-[12px] font-medium text-[var(--text3)]">
                <span>Service</span><span className="text-right">Requests</span><span className="text-right">Errors</span><span className="text-right">p95</span><span className="text-right">Availability</span><span>Status</span>
              </div>
              <ul className="divide-y divide-[var(--border)]">
                {serviceRows.map((s) => {
                  const err = s.errorRatePct ?? 0;
                  const avail = s.availabilityPct;
                  return (
                    <li key={s.service} className="grid grid-cols-[minmax(0,1fr)_96px_90px_90px_100px_100px] items-center gap-4 px-5 py-2.5 text-[12px]">
                      <span className="truncate font-[family-name:var(--mono)] text-[var(--text)]">{s.service}</span>
                      <span className="text-right font-[family-name:var(--mono)] tabular-nums text-[var(--text2)]">{formatCompact(s.requests)}</span>
                      <span className={cn("text-right font-[family-name:var(--mono)] tabular-nums", err >= 5 ? "text-[var(--red)]" : err >= 1 ? "text-[var(--amber)]" : "text-[var(--text2)]")}>{s.errorRatePct != null ? `${err.toFixed(2)}%` : "—"}</span>
                      <span className={cn("text-right font-[family-name:var(--mono)] tabular-nums", (s.p95Ms ?? 0) >= 1000 ? "text-[var(--red)]" : (s.p95Ms ?? 0) >= 500 ? "text-[var(--amber)]" : "text-[var(--text2)]")}>{s.p95Ms != null ? formatLatency(s.p95Ms) : "—"}</span>
                      <span className={cn("text-right font-[family-name:var(--mono)] tabular-nums", avail == null ? "text-[var(--text3)]" : avail >= 99.9 ? "text-[var(--green)]" : avail >= 99 ? "text-[var(--amber)]" : "text-[var(--red)]")}>{avail != null ? `${avail.toFixed(2)}%` : "—"}</span>
                      <span>{s.status ? <StatusBadge status={s.status} /> : <span className="text-[var(--text3)]">—</span>}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        )}
      </Panel>

      <div className="min-w-0 grid gap-4 xl:grid-cols-2">
        <Panel title="Open issues" description="Most frequent open error groups in the window." action={<Link to="/observability/error-groups" className="text-[12px] text-[var(--text2)] hover:text-[var(--text)]">All groups</Link>} flush>
          {groups.isLoading ? (
            <div className="min-w-0 flex flex-col gap-1.5 p-5">{Array.from({ length: 4 }, (_, i) => <div key={i} className="h-10 animate-pulse rounded-[var(--radius)] bg-[var(--bg2)]" />)}</div>
          ) : topGroups.length === 0 ? (
            <div className="p-5"><EmptyNote title="No open issues">No open error group was seen in this window.</EmptyNote></div>
          ) : (
            <ul className="divide-y divide-[var(--border)]">
              {topGroups.map((g) => {
                const id = g.publicId ?? g.id;
                return (
                  <li key={id}>
                    <Link to={`/observability/error-groups/${encodeURIComponent(id)}`} className="grid grid-cols-[76px_minmax(0,1fr)_64px_88px] items-center gap-3 px-5 py-2.5 transition-colors hover:bg-[var(--bg2)] focus-visible:bg-[var(--bg2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--brand)]">
                      <SeverityBadge severity={g.severity?.highest ?? g.highestSeverity ?? "error"} />
                      <span className="min-w-0">
                        <span className="block truncate text-[13px] text-[var(--text)]">{g.latestEvent?.errorName ?? g.lastErrorName ?? "Error"}</span>
                        <span className="block truncate font-[family-name:var(--mono)] text-[11px] text-[var(--text3)]">{g.latestEvent?.message ?? g.lastErrorMessage}</span>
                      </span>
                      <span className="text-right font-[family-name:var(--mono)] text-[12px] tabular-nums text-[var(--text)]">{formatCompact(Number(g.occurrences?.count ?? g.occurrenceCount ?? 0))}</span>
                      <span className="text-right"><Timestamp value={g.occurrences?.lastSeenAt ?? g.lastSeenAt} /></span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </Panel>

        <Panel title="Slowest endpoints" description="Ranked by p95 latency." action={<Link to="/observability/latency" className="text-[12px] text-[var(--text2)] hover:text-[var(--text)]">Latency</Link>}>
          {endpoints.isLoading ? (
            <div className="min-w-0 flex flex-col gap-2">{Array.from({ length: 4 }, (_, i) => <div key={i} className="h-9 animate-pulse rounded-[var(--radius)] bg-[var(--bg2)]" />)}</div>
          ) : slowest.length === 0 ? (
            <EmptyNote>No endpoint rollups for this window yet.</EmptyNote>
          ) : (
            <BarList
              items={slowest.map((e) => ({
                label: e.endpoint,
                value: e.p95Ms ?? 0,
                sub: `${formatCompact(e.requests)} req`,
                color: (e.p95Ms ?? 0) >= 1000 ? "var(--red)" : (e.p95Ms ?? 0) >= 500 ? "var(--amber)" : "var(--text2)",
                onClick: () => navigate("/observability/latency"),
              }))}
              valueFormat={(v) => formatLatency(v)}
            />
          )}
        </Panel>
      </div>
    </div>
  );
}
