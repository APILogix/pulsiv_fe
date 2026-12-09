type EffectivePolicyItem = Awaited<ReturnType<typeof effectivePolicyApi.getOrgEffective>>["items"][number];
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router";
import {
  ChevronLeft,
  ChevronRight,
  Sliders,
  CheckCircle2,
  Ban,
  Layers,
  Sparkles,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";

import {
  useOrganizationAlertPolicies,
  useOrgEffectiveRules,
  useAlertingScope,
} from "@/modules/alerting/hooks/useAlerting";
import {
  projectSubscriptionsApi,
  effectivePolicyApi,
} from "@/modules/alerting/api/alerting.api";
import {
  ALERT_SEVERITIES,
  type AlertSeverity,
  type OrganizationAlertPolicy,
  type ProjectSubscription,
  type ProjectOverride,
} from "@/modules/alerting/api/types";
import { EnabledPill, labelize } from "@/modules/alerting/components/alerting-ui";
import { ProjectOverrideModal } from "@/modules/alerting/components/ProjectOverrideModal";
import { AlertCatalogDetailDialog } from "@/modules/alerting/components/AlertCatalogDetailDialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { apiErrorMessage } from "@/modules/projects/components/project-ui";
import {
  HIDE_BELOW_SM,
  HIDE_BELOW_MD,
  HIDE_BELOW_LG,
  HIDE_BELOW_XL,
  PageTabs,
  ProjectPageHeader,
  Readouts,
  RowTitle,
  SearchField,
  Sheet,
  SheetCell,
  SheetEmpty,
  SheetError,
  SheetLoading,
  SheetRow,
  SheetTable,
  ToolbarCount,
  WorkspacePage,
  pageTabPanelProps,
  type PageTab,
  type Readout,
  type SheetColumn,
} from "@/modules/projects/components/project-page";
import { Pill } from "@/shared/ui/pulse";
import { FilterSelect, SeverityBadge, formatNumber } from "@/shared/observe";
import { Button as UiButton } from "@/components/ui/button";

// ── module-level constants ───────────────────────────────────

type TabFilter = "catalog" | "effective";
type SortOption = "created_at" | "updated_at" | "name";

const PAGE_SIZE = 15;
const TABS_ID = "alert-rules";

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: "created_at", label: "Newest" },
  { value: "updated_at", label: "Recently updated" },
  { value: "name", label: "Name" },
];

const POLICY_CATEGORIES = [
  { value: "errors", label: "Errors" },
  { value: "performance", label: "Performance" },
  { value: "availability", label: "Availability" },
  { value: "infrastructure", label: "Infrastructure" },
  { value: "security", label: "Security" },
  { value: "database", label: "Database" },
  { value: "ai", label: "AI" },
  { value: "cron", label: "Cron" },
  { value: "sdk", label: "SDK" },
  { value: "analytics", label: "Analytics" },
  { value: "deployments", label: "Deployments" },
  { value: "fast", label: "Fast" },
  { value: "custom", label: "Custom" },
];

const CATEGORY_FILTER_OPTIONS = [{ value: "all", label: "All Categories" }, ...POLICY_CATEGORIES];

const SEVERITY_FILTER_OPTIONS = [
  { value: "all", label: "All" },
  ...[...ALERT_SEVERITIES].reverse().map((value) => ({ value, label: labelize(value) })),
];

const STATUS_FILTER_OPTIONS = [
  { value: "all", label: "All Statuses" },
  { value: "using", label: "Using" },
  { value: "overridden", label: "Overridden" },
  { value: "opted_out", label: "Opted Out" },
];

const CATALOG_COLUMNS: SheetColumn[] = [
  { key: "policy", header: "Policy", className: "min-w-0" },
  { key: "category", header: "Category", className: `w-[110px] ${HIDE_BELOW_MD}` },
  { key: "severity", header: "Severity", className: `w-[96px] ${HIDE_BELOW_SM}` },
  { key: "threshold", header: "Threshold", className: `w-[110px] ${HIDE_BELOW_LG}` },
  { key: "window", header: "Window", className: `w-[80px] ${HIDE_BELOW_XL}` },
  { key: "cooldown", header: "Cooldown", className: `w-[88px] ${HIDE_BELOW_XL}` },
  { key: "state", header: "State", className: `w-[76px] ${HIDE_BELOW_MD}` },
  { key: "actions", header: "Action", className: "w-[104px] text-right" },
];

const EFFECTIVE_COLUMNS: SheetColumn[] = [
  { key: "rule", header: "Rule & Key", className: "min-w-0" },
  { key: "project", header: "Project", className: `w-[130px] ${HIDE_BELOW_MD}` },
  { key: "status", header: "Project Status", className: "w-[115px]" },
  { key: "severity", header: "Severity", className: `w-[95px] ${HIDE_BELOW_SM}` },
  { key: "threshold", header: "Effective Threshold", className: `w-[130px] ${HIDE_BELOW_LG}` },
  { key: "timing", header: "Window / Cooldown", className: `w-[130px] ${HIDE_BELOW_XL}` },
  { key: "actions", header: "Actions", className: "w-[150px] text-right" },
];

// ── data helpers ─────────────────────────────────────────────

function formatPolicyThreshold(value: unknown): { text: string; mono: boolean } | null {
  if (value == null) return null;
  if (typeof value === "number" || typeof value === "string" || typeof value === "boolean") {
    return { text: String(value), mono: true };
  }
  if (typeof value === "object" && !Array.isArray(value)) {
    const record = value as Record<string, unknown>;
    const rawValue = record.value ?? record.threshold ?? record.default ?? record.amount;
    const unit = typeof record.unit === "string" && record.unit.length > 0 ? ` ${record.unit}` : "";
    if (rawValue != null) return { text: `${String(rawValue)}${unit}`, mono: true };
  }
  return { text: "Configured", mono: false };
}

function formatSeconds(seconds?: number | null): string | null {
  if (seconds == null) return null;
  if (seconds < 60) return `${seconds}s`;
  if (seconds % 3600 === 0) return `${seconds / 3600}h`;
  if (seconds % 60 === 0) return `${seconds / 60}m`;
  return `${seconds}s`;
}

function NotSet() {
  return <span className="text-[12px] text-[var(--text3)]">Not set</span>;
}

function MonoValue({ children }: { children: ReactNode }) {
  return <span className="font-[family-name:var(--mono)] text-[12px] tabular-nums text-[var(--text2)]">{children}</span>;
}

// ── page ─────────────────────────────────────────────────────

export default function AlertRulesPage() {
  const queryClient = useQueryClient();
  const { activeOrgId } = useAlertingScope();
  const [searchParams, setSearchParams] = useSearchParams();

  // Tab State
  const [activeTab, setActiveTab] = useState<TabFilter>("catalog");

  // Alert Catalog Detail Dialog State
  const urlRuleKey = searchParams.get("rule") || searchParams.get("policy");
  const [selectedDetailPolicyId, setSelectedDetailPolicyId] = useState<string | null>(urlRuleKey);

  useEffect(() => {
    if (urlRuleKey && urlRuleKey !== selectedDetailPolicyId) {
      setSelectedDetailPolicyId(urlRuleKey);
    }
  }, [urlRuleKey]);

  const handleOpenDetailDialog = (idOrKey: string) => {
    setSelectedDetailPolicyId(idOrKey);
    const next = new URLSearchParams(searchParams);
    next.set("rule", idOrKey);
    setSearchParams(next, { replace: true });
  };

  const handleCloseDetailDialog = () => {
    setSelectedDetailPolicyId(null);
    if (searchParams.has("rule") || searchParams.has("policy")) {
      const next = new URLSearchParams(searchParams);
      next.delete("rule");
      next.delete("policy");
      setSearchParams(next, { replace: true });
    }
  };

  // Catalog Tab State
  const [catalogPage, setCatalogPage] = useState(0);
  const [catalogSortBy, setCatalogSortBy] = useState<SortOption>("name");
  const [catalogSearch, setCatalogSearch] = useState("");
  const [catalogCategory, setCatalogCategory] = useState("all");
  const [catalogSeverity, setCatalogSeverity] = useState("all");

  // Effective Tab State
  const [effectiveProject, setEffectiveProject] = useState("all");
  const [effectiveStatus, setEffectiveStatus] = useState("all");
  const [effectiveSearch, setEffectiveSearch] = useState("");

  // Override Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEffectiveItem, setSelectedEffectiveItem] = useState<EffectivePolicyItem | null>(null);
  const [isSavingOverride, setIsSavingOverride] = useState(false);

  // Subscribe Modal State
  const [isSubscribeOpen, setIsSubscribeOpen] = useState(false);
  const [subscribeTargetProjectId, setSubscribeTargetProjectId] = useState<string>("");
  const [subscribeTargetCatalogKey, setSubscribeTargetCatalogKey] = useState<string>("");
  const [isSubscribing, setIsSubscribing] = useState(false);

  // Queries: fetch complete catalog (67 platform items) so client filtering is comprehensive
  const {
    data: policiesPage,
    isLoading: catalogLoading,
    error: catalogError,
    refetch: refetchCatalog,
  } = useOrganizationAlertPolicies({ limit: 200, offset: 0 });

  const {
    data: effectiveData,
    isLoading: effectiveLoading,
    error: effectiveError,
    refetch: refetchEffective,
  } = useOrgEffectiveRules({
    projectId: !effectiveProject || effectiveProject === "all" ? undefined : effectiveProject,
    status: !effectiveStatus || effectiveStatus === "all" ? undefined : effectiveStatus,
    search: effectiveSearch.trim() || undefined,
  });

  const policies = useMemo(() => policiesPage?.data ?? [], [policiesPage]);
  const totalPolicies = policiesPage?.total ?? policies.length;

  const selectedDetailPolicy = useMemo(() => {
    if (!selectedDetailPolicyId) return null;
    return (
      policies.find(
        (p) => p.id === selectedDetailPolicyId || p.slug === selectedDetailPolicyId,
      ) ?? null
    );
  }, [policies, selectedDetailPolicyId]);

  const effectiveItems = useMemo(() => effectiveData?.items ?? [], [effectiveData]);
  const effectiveProjects = useMemo(() => effectiveData?.projects ?? [], [effectiveData]);
  const effectiveSummary = effectiveData?.summary;

  const categoryFilterOptions = useMemo(() => {
    const knownValues = new Set(POLICY_CATEGORIES.map((c) => c.value));
    const extraOptions = policies
      .map((p) => p.category?.toLowerCase())
      .filter((cat): cat is string => Boolean(cat) && !knownValues.has(cat))
      .map((cat) => ({ value: cat, label: labelize(cat) }));
    return [...CATEGORY_FILTER_OPTIONS, ...extraOptions];
  }, [policies]);

  const projectFilterOptions = useMemo(() => {
    return [
      { value: "all", label: "All Projects" },
      ...effectiveProjects.map((p) => ({ value: p.id, label: p.name })),
    ];
  }, [effectiveProjects]);

  const filteredCatalogPolicies = useMemo(() => {
    const trimmedSearch = catalogSearch.trim().toLowerCase();
    const list = policies.filter((policy) => {
      const matchesSearch =
        !trimmedSearch ||
        `${policy.name} ${policy.slug} ${policy.description || ""}`
          .toLowerCase()
          .includes(trimmedSearch);
      const matchesCategory =
        !catalogCategory ||
        catalogCategory === "all" ||
        policy.category?.toLowerCase() === catalogCategory.toLowerCase();
      const matchesSeverity =
        !catalogSeverity ||
        catalogSeverity === "all" ||
        policy.severity?.toLowerCase() === catalogSeverity.toLowerCase();
      return matchesSearch && matchesCategory && matchesSeverity;
    });

    return list.sort((a, b) => {
      if (catalogSortBy === "name") return a.name.localeCompare(b.name);
      if (catalogSortBy === "updated_at") return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [catalogCategory, catalogSearch, catalogSeverity, catalogSortBy, policies]);

  // Overall Readouts
  const readouts: Readout[] = [
    {
      label: "Global Catalog",
      value: formatNumber(totalPolicies),
      sub: "Platform catalog definitions",
    },
    {
      label: "Active In Projects",
      value: formatNumber(effectiveSummary?.usingCount ?? 0),
      sub: "Currently evaluating",
    },
    {
      label: "Custom Overrides",
      value: formatNumber(effectiveSummary?.overriddenCount ?? 0),
      sub: "Tuned threshold or window",
    },
    {
      label: "Opted Out",
      value: formatNumber(effectiveSummary?.optedOutCount ?? 0),
      sub: "Disabled by projects",
    },
  ];

  const tabs: PageTab<TabFilter>[] = [
    { value: "catalog", label: "Catalog", count: totalPolicies || undefined },
    { value: "effective", label: "Effective", count: effectiveSummary?.totalEffectiveRules || undefined },
  ];

  // ── Actions on Effective Rules ──

  const handleToggleOpt = async (item: EffectivePolicyItem) => {
    if (!activeOrgId) return;
    try {
      if (item.status === "opted_out") {
        // Opt back in / subscribe
        await projectSubscriptionsApi.subscribe(activeOrgId, item.projectId, item.catalogKey);
        toast.success(`Project ${item.projectName} subscribed to ${item.title}`);
      } else {
        // Opt out / disable
        if (item.subscriptionId) {
          await projectSubscriptionsApi.delete(activeOrgId, item.projectId, item.subscriptionId);
        } else {
          // Explicitly subscribe then disable
          const sub = await projectSubscriptionsApi.subscribe(activeOrgId, item.projectId, item.catalogKey);
          if (sub?.id) {
            await projectSubscriptionsApi.delete(activeOrgId, item.projectId, sub.id);
          }
        }
        toast.info(`Project ${item.projectName} opted out of ${item.title}`);
      }
      void queryClient.invalidateQueries({ queryKey: ["alerting"] });
    } catch (err) {
      toast.error(apiErrorMessage(err, "Failed to update project subscription"));
    }
  };

  const handleOpenTuneModal = (item: EffectivePolicyItem) => {
    setSelectedEffectiveItem(item);
    setModalOpen(true);
  };

  const handleSaveOverride = async (payload: {
    subscriptionId: string;
    override: {
      threshold?: Record<string, unknown> | null;
      cooldownSeconds?: number | null;
      evaluationWindowSeconds?: number | null;
      severity?: AlertSeverity | null;
      channels?: string[] | null;
      environment?: string | null;
    };
  }) => {
    if (!activeOrgId || !selectedEffectiveItem) return;
    setIsSavingOverride(true);
    try {
      const subId = selectedEffectiveItem.subscriptionId;
      if (subId) {
        await projectSubscriptionsApi.updateOverride(
          activeOrgId,
          selectedEffectiveItem.projectId,
          subId,
          payload.override,
        );
      } else {
        await projectSubscriptionsApi.subscribe(
          activeOrgId,
          selectedEffectiveItem.projectId,
          selectedEffectiveItem.catalogKey,
          payload.override,
        );
      }
      toast.success("Project override saved");
      setModalOpen(false);
      void queryClient.invalidateQueries({ queryKey: ["alerting"] });
    } catch (err) {
      toast.error(apiErrorMessage(err, "Could not save project override"));
    } finally {
      setIsSavingOverride(false);
    }
  };

  const handleRemoveOverride = async (subscriptionId: string) => {
    if (!activeOrgId || !selectedEffectiveItem) return;
    setIsSavingOverride(true);
    try {
      if (subscriptionId) {
        await projectSubscriptionsApi.updateOverride(
          activeOrgId,
          selectedEffectiveItem.projectId,
          subscriptionId,
          {},
        );
      }
      toast.success("Reset to catalog defaults");
      setModalOpen(false);
      void queryClient.invalidateQueries({ queryKey: ["alerting"] });
    } catch (err) {
      toast.error(apiErrorMessage(err, "Could not reset override"));
    } finally {
      setIsSavingOverride(false);
    }
  };

  const handleOpenSubscribeDialog = (catalogKey?: string, projectId?: string) => {
    if (catalogKey) {
      setSubscribeTargetCatalogKey(catalogKey);
    } else if (policies.length > 0) {
      setSubscribeTargetCatalogKey(policies[0].slug || policies[0].id);
    }

    if (projectId) {
      setSubscribeTargetProjectId(projectId);
    } else if (effectiveProject !== "all") {
      setSubscribeTargetProjectId(effectiveProject);
    } else if (effectiveProjects.length > 0) {
      setSubscribeTargetProjectId(effectiveProjects[0].id);
    }

    setIsSubscribeOpen(true);
  };

  const handleConfirmSubscribe = async () => {
    if (!activeOrgId || !subscribeTargetProjectId || !subscribeTargetCatalogKey) return;
    setIsSubscribing(true);
    try {
      await projectSubscriptionsApi.subscribe(
        activeOrgId,
        subscribeTargetProjectId,
        subscribeTargetCatalogKey,
      );
      const targetProject = effectiveProjects.find((p) => p.id === subscribeTargetProjectId);
      const targetPolicy = policies.find((p) => (p.slug || p.id) === subscribeTargetCatalogKey);
      toast.success(`Subscribed ${targetProject?.name || "project"} to ${targetPolicy?.name || subscribeTargetCatalogKey}`);
      setIsSubscribeOpen(false);
      void queryClient.invalidateQueries({ queryKey: ["alerting"] });
    } catch (err) {
      toast.error(apiErrorMessage(err, "Failed to subscribe project to rule"));
    } finally {
      setIsSubscribing(false);
    }
  };

  const selectedSubscribePolicy = useMemo(() => {
    return policies.find((p) => (p.slug || p.id) === subscribeTargetCatalogKey) ?? policies[0] ?? null;
  }, [policies, subscribeTargetCatalogKey]);

  // Convert selectedEffectiveItem into shape ProjectOverrideModal expects
  const modalSubscription: ProjectSubscription | null = useMemo(() => {
    if (!selectedEffectiveItem || !activeOrgId) return null;
    return {
      id: selectedEffectiveItem.subscriptionId || `synth-${selectedEffectiveItem.projectId}-${selectedEffectiveItem.catalogKey}`,
      organizationId: activeOrgId,
      projectId: selectedEffectiveItem.projectId,
      policyId: selectedEffectiveItem.catalogKey,
      catalogKey: selectedEffectiveItem.catalogKey,
      state: selectedEffectiveItem.status === "opted_out" ? "disabled" : "subscribed",
      override: selectedEffectiveItem.configOverrides
        ? {
            id: selectedEffectiveItem.subscriptionId || "",
            subscriptionId: selectedEffectiveItem.subscriptionId || "",
            projectId: selectedEffectiveItem.projectId,
            policyId: selectedEffectiveItem.catalogKey,
            threshold: selectedEffectiveItem.effectiveThreshold as unknown as ProjectOverride["threshold"],
            cooldownSeconds: selectedEffectiveItem.effectiveCooldownSeconds,
            evaluationWindowSeconds: selectedEffectiveItem.effectiveWindowSeconds,
            severity: selectedEffectiveItem.effectiveSeverity,
            channels: (selectedEffectiveItem.configOverrides.channels as string[]) || [],
            environment: null,
            createdAt: selectedEffectiveItem.updatedAt,
            updatedAt: selectedEffectiveItem.updatedAt,
          }
        : null,
      createdAt: selectedEffectiveItem.updatedAt,
      updatedAt: selectedEffectiveItem.updatedAt,
    };
  }, [selectedEffectiveItem, activeOrgId]);

  const modalPolicy: OrganizationAlertPolicy | null = useMemo(() => {
    if (!selectedEffectiveItem || !activeOrgId) return null;
    return {
      id: selectedEffectiveItem.catalogId,
      organizationId: activeOrgId,
      version: 1,
      slug: selectedEffectiveItem.catalogKey,
      name: selectedEffectiveItem.title,
      description: selectedEffectiveItem.title,
      category: selectedEffectiveItem.category as OrganizationAlertPolicy["category"],
      severity: selectedEffectiveItem.effectiveSeverity,
      metricSource: selectedEffectiveItem.catalogKey,
      expression: `${selectedEffectiveItem.catalogKey} ${selectedEffectiveItem.effectiveOperator} threshold`,
      defaultThreshold: { value: selectedEffectiveItem.effectiveThreshold },
      recoveryThreshold: {},
      cooldownSeconds: selectedEffectiveItem.effectiveCooldownSeconds,
      evaluationWindowSeconds: selectedEffectiveItem.effectiveWindowSeconds,
      isSystem: true,
      enabled: true,
      createdAt: selectedEffectiveItem.updatedAt,
      updatedAt: selectedEffectiveItem.updatedAt,
    };
  }, [selectedEffectiveItem, activeOrgId]);

  // ── Catalog Body ──

  let catalogBody: ReactNode;
  if (catalogLoading && !policiesPage) {
    catalogBody = <SheetLoading rows={6} label="Loading global alert catalog" />;
  } else if (catalogError && !policiesPage) {
    catalogBody = (
      <SheetError
        title="Could not load alert catalog"
        message={apiErrorMessage(catalogError, "The global catalog is unavailable right now.")}
        onRetry={() => void refetchCatalog()}
      />
    );
  } else if (policies.length === 0) {
    catalogBody = (
      <SheetEmpty
        title="No alert catalog policies found"
        description="The platform global alert catalog is populated during deployment. Check your database connectivity."
      />
    );
  } else if (filteredCatalogPolicies.length === 0) {
    catalogBody = (
      <SheetEmpty
        title="No catalog policies match your filters"
        description="Try searching for a different keyword or resetting your filters."
        action={
          <UiButton
            variant="outline"
            size="sm"
            onClick={() => {
              setCatalogSearch("");
              setCatalogCategory("all");
              setCatalogSeverity("all");
            }}
          >
            Clear filters
          </UiButton>
        }
      />
    );
  } else {
    catalogBody = (
      <SheetTable columns={CATALOG_COLUMNS} caption="Global alert catalog" className="[&_table]:table-fixed">
        {filteredCatalogPolicies.map((policy) => {
          const thresholdSpec = formatPolicyThreshold(policy.defaultThreshold);
          const windowValue = formatSeconds(policy.evaluationWindowSeconds);
          const cooldownValue = formatSeconds(policy.cooldownSeconds);

          return (
            <SheetRow
              key={policy.id}
              onActivate={() => handleOpenDetailDialog(policy.slug || policy.id)}
            >
              <SheetCell className="min-w-0 max-w-0">
                <RowTitle
                  title={
                    <span className="truncate font-medium text-[var(--text)] transition-colors hover:text-white" title={policy.name}>
                      {policy.name}
                    </span>
                  }
                  subtitle={policy.description ? <span title={policy.description}>{policy.description}</span> : undefined}
                />
              </SheetCell>
              <SheetCell className={HIDE_BELOW_MD}>
                <span className="truncate text-[12px] text-[var(--text2)]">{labelize(policy.category)}</span>
              </SheetCell>
              <SheetCell className={HIDE_BELOW_SM}>
                <SeverityBadge severity={policy.severity} />
              </SheetCell>
              <SheetCell className={HIDE_BELOW_LG}>
                {thresholdSpec === null ? (
                  <NotSet />
                ) : thresholdSpec.mono ? (
                  <MonoValue>{thresholdSpec.text}</MonoValue>
                ) : (
                  <span className="truncate text-[12px] text-[var(--text2)]">{thresholdSpec.text}</span>
                )}
              </SheetCell>
              <SheetCell className={HIDE_BELOW_XL}>
                {windowValue === null ? <NotSet /> : <MonoValue>{windowValue}</MonoValue>}
              </SheetCell>
              <SheetCell className={HIDE_BELOW_XL}>
                {cooldownValue === null ? <NotSet /> : <MonoValue>{cooldownValue}</MonoValue>}
              </SheetCell>
              <SheetCell className={HIDE_BELOW_MD}>
                <EnabledPill enabled={policy.enabled !== false} />
              </SheetCell>
              <SheetCell className="text-right">
                <UiButton
                  variant="outline"
                  size="xs"
                  className="h-7 text-[11.5px] px-2.5 font-medium whitespace-nowrap"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenSubscribeDialog(policy.slug || policy.id);
                  }}
                  aria-label={`Subscribe to ${policy.name}`}
                >
                  <Plus className="size-3 mr-1 shrink-0" aria-hidden="true" />
                  Subscribe
                </UiButton>
              </SheetCell>
            </SheetRow>
          );
        })}
      </SheetTable>
    );
  }

  // ── Effective Body ──

  let effectiveBody: ReactNode;
  if (effectiveLoading && !effectiveData) {
    effectiveBody = <SheetLoading rows={8} label="Resolving effective project policies" />;
  } else if (effectiveError && !effectiveData) {
    effectiveBody = (
      <SheetError
        title="Could not resolve effective policies"
        message={apiErrorMessage(effectiveError, "The effective policies endpoint is unavailable right now.")}
        onRetry={() => void refetchEffective()}
      />
    );
  } else if (effectiveItems.length === 0) {
    const isFiltered =
      (Boolean(effectiveProject) && effectiveProject !== "all") ||
      (Boolean(effectiveStatus) && effectiveStatus !== "all") ||
      effectiveSearch.trim() !== "";
    effectiveBody = (
      <SheetEmpty
        title={isFiltered ? "No effective alert rules match your filters" : "No subscribed alert rules for this project"}
        description={
          isFiltered
            ? "Try changing your project, status filter, or clearing your search query."
            : "This project has not subscribed to any alert rules yet. Browse the Global Catalog tab or click below to activate rules for this project."
        }
        action={
          isFiltered ? (
            <UiButton
              variant="outline"
              size="sm"
              onClick={() => {
                setEffectiveProject("all");
                setEffectiveStatus("all");
                setEffectiveSearch("");
              }}
            >
              Reset filters
            </UiButton>
          ) : (
            <div className="min-w-0 flex items-center gap-2">
              <UiButton
                variant="default"
                size="sm"
                onClick={() => handleOpenSubscribeDialog()}
              >
                <Plus className="size-3.5 mr-1" />
                Subscribe Project to Rule
              </UiButton>
              <UiButton
                variant="outline"
                size="sm"
                onClick={() => setActiveTab("catalog")}
              >
                Browse Global Catalog
              </UiButton>
            </div>
          )
        }
      />
    );
  } else {
    effectiveBody = (
      <SheetTable columns={EFFECTIVE_COLUMNS} caption="Effective alert rules by project" className="[&_table]:table-fixed">
        {effectiveItems.map((item) => {
          const isOptedOut = item.status === "opted_out";
          const isOverridden = item.status === "overridden";

          return (
            <SheetRow
              key={`${item.projectId}-${item.catalogKey}`}
              onActivate={() => handleOpenDetailDialog(item.catalogKey)}
            >
              {/* Rule & Key */}
              <SheetCell className="min-w-0 max-w-0">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="truncate text-[13px] font-medium text-[var(--text)] transition-colors hover:text-white" title={item.title}>
                    {item.title}
                  </span>
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span className="truncate font-[family-name:var(--mono)] text-[11px] text-[var(--text3)]">
                      {item.catalogKey}
                    </span>
                    <Pill>{labelize(item.category)}</Pill>
                  </div>
                </div>
              </SheetCell>

              {/* Project */}
              <SheetCell className={HIDE_BELOW_MD}>
                <div className="min-w-0 flex flex-col">
                  <span className="text-[12.5px] font-medium text-[var(--text2)]">{item.projectName}</span>
                  <span className="font-[family-name:var(--mono)] text-[11px] text-[var(--text3)]">
                    {item.projectSlug}
                  </span>
                </div>
              </SheetCell>

              {/* Status Badge */}
              <SheetCell>
                {item.status === "using" && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--green-bg)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--green)]">
                    <CheckCircle2 className="size-3" />
                    Using
                  </span>
                )}
                {isOverridden && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--violet-bg)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--violet)]">
                    <Sliders className="size-3" />
                    Overridden
                  </span>
                )}
                {isOptedOut && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg2)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--text3)]">
                    <Ban className="size-3" />
                    Opted Out
                  </span>
                )}
              </SheetCell>

              {/* Severity */}
              <SheetCell className={HIDE_BELOW_SM}>
                <SeverityBadge severity={item.effectiveSeverity} />
              </SheetCell>

              {/* Effective Threshold */}
              <SheetCell className={HIDE_BELOW_LG}>
                <div className="min-w-0 flex items-center gap-1.5">
                  <span className="font-[family-name:var(--mono)] text-[12px] font-medium text-[var(--text2)]">
                    {item.effectiveOperator} {item.effectiveThreshold != null ? item.effectiveThreshold : "Default"}
                  </span>
                  {isOverridden && (
                    <span className="rounded bg-[var(--violet-bg)] px-1 py-0.5 text-[10px] font-semibold uppercase text-[var(--violet)]">
                      Tuned
                    </span>
                  )}
                </div>
              </SheetCell>

              {/* Timing */}
              <SheetCell className={HIDE_BELOW_XL}>
                <span className="font-[family-name:var(--mono)] text-[12px] tabular-nums text-[var(--text2)]">
                  {formatSeconds(item.effectiveWindowSeconds)} · {formatSeconds(item.effectiveCooldownSeconds)}
                </span>
              </SheetCell>

              {/* Actions */}
              <SheetCell className="text-right">
                <div className="min-w-0 flex items-center justify-end gap-1.5">
                  <UiButton
                    variant={isOptedOut ? "default" : "outline"}
                    size="sm"
                    className="h-7 text-[11.5px]"
                    onClick={(e) => {
                      e.stopPropagation();
                      void handleToggleOpt(item);
                    }}
                  >
                    {isOptedOut ? "Opt In" : "Opt Out"}
                  </UiButton>
                  <UiButton
                    variant="outline"
                    size="sm"
                    className="h-7 text-[11.5px]"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenTuneModal(item);
                    }}
                  >
                    <Sliders className="size-3 mr-1" />
                    Tune
                  </UiButton>
                </div>
              </SheetCell>
            </SheetRow>
          );
        })}
      </SheetTable>
    );
  }

  return (
    <WorkspacePage>
      <ProjectPageHeader
        title="Alert Catalog & Effective Rules"
        description="Global alert catalog provided by the platform. Organizations cannot author custom conditions; projects subscribe to catalog rules and tune thresholds within bounded limits."
      />

      <Readouts cells={readouts} loading={catalogLoading && effectiveLoading} label="Catalog & Effective summary" />

      <PageTabs tabs={tabs} value={activeTab} onChange={setActiveTab} label="Alert views" idBase={TABS_ID} />

      <div {...pageTabPanelProps(TABS_ID, activeTab)}>
        {activeTab === "catalog" ? (
          <Sheet
            label="Global Alert Catalog"
            toolbar={
              <>
                <SearchField
                  value={catalogSearch}
                  onChange={setCatalogSearch}
                  placeholder="Search catalog by name, slug, or description"
                  label="Search catalog"
                />
                <FilterSelect
                  label="Category"
                  value={catalogCategory}
                  onChange={setCatalogCategory}
                  options={categoryFilterOptions}
                />
                <FilterSelect
                  label="Severity"
                  value={catalogSeverity}
                  onChange={setCatalogSeverity}
                  options={SEVERITY_FILTER_OPTIONS}
                />
                <FilterSelect
                  label="Sort"
                  value={catalogSortBy}
                  onChange={(next) => setCatalogSortBy(next as SortOption)}
                  options={SORT_OPTIONS}
                />
                {!catalogLoading && !catalogError && (
                  <ToolbarCount>
                    {formatNumber(filteredCatalogPolicies.length)}{" "}
                    {filteredCatalogPolicies.length === 1 ? "catalog policy" : "catalog policies"}
                  </ToolbarCount>
                )}
              </>
            }
          >
            {catalogBody}
          </Sheet>
        ) : (
          <Sheet
            label="Effective Project Rules"
            toolbar={
              <>
                <SearchField
                  value={effectiveSearch}
                  onChange={setEffectiveSearch}
                  placeholder="Search rules, catalog keys, or projects..."
                  label="Search effective rules"
                />
                <FilterSelect
                  label="Project"
                  value={effectiveProject}
                  onChange={setEffectiveProject}
                  options={projectFilterOptions}
                />
                <FilterSelect
                  label="Status"
                  value={effectiveStatus}
                  onChange={setEffectiveStatus}
                  options={STATUS_FILTER_OPTIONS}
                />
                {!effectiveLoading && !effectiveError && (
                  <ToolbarCount>
                    {formatNumber(effectiveItems.length)}{" "}
                    {effectiveItems.length === 1 ? "effective rule" : "effective rules"}
                  </ToolbarCount>
                )}
                <UiButton
                  variant="default"
                  size="sm"
                  className="ml-auto h-8 text-[12px] font-medium"
                  onClick={() => handleOpenSubscribeDialog()}
                >
                  <Plus className="size-3.5 mr-1" />
                  Subscribe Rule
                </UiButton>
              </>
            }
          >
            {effectiveBody}
          </Sheet>
        )}
      </div>

      {/* Project Override / Tuning Modal */}
      <ProjectOverrideModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        subscription={modalSubscription}
        policy={modalPolicy}
        isSaving={isSavingOverride}
        onSave={handleSaveOverride}
        onRemoveOverride={handleRemoveOverride}
      />

      {/* Subscribe Project to Catalog Rule Dialog */}
      <Dialog open={isSubscribeOpen} onOpenChange={setIsSubscribeOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Subscribe Project to Alert Rule</DialogTitle>
            <DialogDescription>
              Activate an alert rule from the platform global catalog for a project. The rule will start evaluating in real time.
            </DialogDescription>
          </DialogHeader>

          <div className="min-w-0 flex flex-col gap-4 py-2">
            <div className="min-w-0 flex flex-col gap-1.5">
              <label className="text-[12px] font-medium text-[var(--text2)]">Target Project</label>
              <select
                className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--border2)] bg-[var(--bg2)] px-3 text-[13px] text-[var(--text)] outline-none focus:border-[var(--focus)]"
                value={subscribeTargetProjectId}
                onChange={(e) => setSubscribeTargetProjectId(e.target.value)}
              >
                {effectiveProjects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.slug})
                  </option>
                ))}
              </select>
            </div>

            <div className="min-w-0 flex flex-col gap-1.5">
              <label className="text-[12px] font-medium text-[var(--text2)]">Catalog Alert Rule</label>
              <select
                className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--border2)] bg-[var(--bg2)] px-3 text-[13px] text-[var(--text)] outline-none focus:border-[var(--focus)]"
                value={subscribeTargetCatalogKey}
                onChange={(e) => setSubscribeTargetCatalogKey(e.target.value)}
              >
                {policies.map((p) => (
                  <option key={p.slug || p.id} value={p.slug || p.id}>
                    {p.name} [{labelize(p.category)}]
                  </option>
                ))}
              </select>
            </div>

            {selectedSubscribePolicy && (
              <div className="min-w-0 flex flex-col gap-2 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg2)]/50 p-3">
                <div className="min-w-0 flex items-center justify-between">
                  <span className="text-[12px] font-medium text-[var(--text)]">{selectedSubscribePolicy.name}</span>
                  <SeverityBadge severity={selectedSubscribePolicy.severity} />
                </div>
                <p className="text-[12px] text-[var(--text3)] leading-relaxed">
                  {selectedSubscribePolicy.description}
                </p>
                <div className="min-w-0 flex items-center gap-3 pt-1 text-[11px] font-[family-name:var(--mono)] text-[var(--text3)]">
                  <span>Category: {labelize(selectedSubscribePolicy.category)}</span>
                  <span>Cooldown: {formatSeconds(selectedSubscribePolicy.cooldownSeconds)}</span>
                </div>
              </div>
            )}
          </div>

          <DialogFooter>
            <UiButton variant="outline" size="sm" onClick={() => setIsSubscribeOpen(false)}>
              Cancel
            </UiButton>
            <UiButton
              variant="default"
              size="sm"
              disabled={isSubscribing || !subscribeTargetProjectId || !subscribeTargetCatalogKey}
              onClick={() => void handleConfirmSubscribe()}
            >
              {isSubscribing ? "Subscribing..." : "Subscribe Project"}
            </UiButton>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Alert Catalog Detail Read-Only Inspection Dialog */}
      <AlertCatalogDetailDialog
        open={Boolean(selectedDetailPolicyId)}
        onOpenChange={(open) => {
          if (!open) handleCloseDetailDialog();
        }}
        policyId={selectedDetailPolicyId}
        initialPolicy={selectedDetailPolicy}
        onSubscribe={(key) => handleOpenSubscribeDialog(key)}
      />
    </WorkspacePage>
  );
}
