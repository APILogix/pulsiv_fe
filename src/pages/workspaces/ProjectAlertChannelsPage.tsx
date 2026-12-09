import { useState, useMemo, type ReactNode } from "react";
import { AlertTriangle, Loader2, Pencil, Plus, Send, SlidersHorizontal, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  useAlertChannelMutations,
  useAlertChannels,
  useMyChannelPreferences,
} from "@/modules/projects/hooks/useProjectAlerting";
import {
  ConnectorPicker,
  getProviderMeta,
} from "@/modules/organizations/components/ConnectorPicker";
import {
  useConnectorPicker,
  type ConnectorPickerItem,
} from "@/modules/organizations/hooks/useConnectors";
import { useNotificationEntitlement } from "@/modules/alerting/hooks/useAlerting";
import { EntitlementRestrictedBanner } from "@/modules/alerting/components/EntitlementRestrictedBanner";
import {
  CHANNEL_DIGEST_MODES,
  CHANNEL_SEVERITIES,
  type AlertChannelBody,
  type ChannelDigestMode,
  type ChannelSeverity,
  type MemberChannelPreference,
  type ProjectAlertChannel,
} from "@/modules/projects/api/types";
import {
  ConfirmDialog,
  DialogField,
  FormDialog,
  apiErrorMessage,
  optionalText,
} from "@/modules/projects/components/project-ui";
import {
  HIDE_BELOW_LG,
  HIDE_BELOW_XL,
  ProjectPageHeader,
  RowActions,
  RowTitle,
  Sheet,
  SheetCell,
  SheetEmpty,
  SheetError,
  SheetList,
  SheetListItem,
  SheetLoading,
  SheetRow,
  SheetTable,
  ToolbarCount,
  WorkspacePage,
  type SheetColumn,
} from "@/modules/projects/components/project-page";
import {
  Notice,
  Pill,
  SegmentedControl,
  Toggle,
  fieldInputClass,
  fieldMonoClass,
  fieldTextareaClass,
  type SegmentOption,
} from "@/shared/ui/pulse";
import { FilterSelect, Timestamp, formatNumber } from "@/shared/observe";
import { Button as UiButton } from "@/components/ui/button";
import { DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { useCurrentProject } from "./ProjectShellPage";

// ── module-level constants (rules.md §1.2) ───────────────────

const CHANNEL_TYPES: Array<{ value: string; label: string; hint: string; placeholder: string }> = [
  {
    value: "email",
    label: "Email",
    hint: "Optional. Without one, alerts go to members' email addresses.",
    placeholder: "oncall@example.com",
  },
  {
    value: "slack",
    label: "Slack",
    hint: "A channel webhook URL, or leave it empty and use a connector.",
    placeholder: "https://hooks.example.com/…",
  },
  {
    value: "webhook",
    label: "Webhook",
    hint: "The HTTPS endpoint that receives the alert payload.",
    placeholder: "https://hooks.example.com/…",
  },
  {
    value: "teams",
    label: "Microsoft Teams",
    hint: "The channel's incoming webhook URL.",
    placeholder: "https://hooks.example.com/…",
  },
  { value: "sms", label: "SMS", hint: "A phone number in E.164 format.", placeholder: "+14155550100" },
];

// Display names for types the list can return but the form does not create.
const TYPE_LABEL: Record<string, string> = {
  ...Object.fromEntries(CHANNEL_TYPES.map((type) => [type.value, type.label])),
  pagerduty: "PagerDuty",
  discord: "Discord",
  in_app: "In-app",
  route: "Route",
};

const TYPE_FILTER_OPTIONS = [
  { value: "", label: "All types" },
  ...CHANNEL_TYPES.map((type) => ({ value: type.value, label: type.label })),
];

const DIGEST_LABEL: Record<ChannelDigestMode, string> = {
  immediate: "Immediate",
  hourly: "Hourly digest",
  daily: "Daily digest",
  weekly: "Weekly digest",
};

/** The shared helpers stop at xl; the updated date only fits from 2xl. */
const HIDE_BELOW_2XL = "hidden 2xl:table-cell";

const COLUMNS: SheetColumn[] = [
  { key: "channel", header: "Channel" },
  { key: "destination", header: "Destination", className: `w-[240px] ${HIDE_BELOW_LG}` },
  { key: "preference", header: "My delivery", className: `w-[184px] ${HIDE_BELOW_XL}` },
  { key: "updated", header: "Updated", className: `w-[120px] ${HIDE_BELOW_2XL}` },
  { key: "enabled", header: "Enabled", className: "w-[84px]" },
  { key: "actions", header: "Actions", srOnly: true, className: "w-[60px]" },
];

const CHECKBOX_CLASS =
  "size-4 shrink-0 cursor-pointer rounded-[4px] accent-[var(--text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--border2)]";

const sentenceCase = (value: string) => (value ? value.charAt(0).toUpperCase() + value.slice(1) : value);

function channelTypeLabel(type: string) {
  return TYPE_LABEL[type] ?? sentenceCase(type.replace(/_/g, " "));
}

/** "Warning+ · Hourly digest" in a row, the full sentence in a list or title. */
function preferenceSummary(preference: MemberChannelPreference, form: "compact" | "full") {
  const severity = sentenceCase(preference.severityThreshold);
  const parts = [
    form === "compact" ? `${severity}+` : `${severity} and above`,
    DIGEST_LABEL[preference.digestMode] ?? preference.digestMode,
  ];
  if (form === "full") parts.push(preference.category === "all" ? "All categories" : preference.category);
  else if (preference.category !== "all") parts.push(preference.category);
  return parts.join(" · ");
}

// ── row pieces ───────────────────────────────────────────────

function ChannelDestination({
  channel,
  connectorsMap,
}: {
  channel: ProjectAlertChannel;
  connectorsMap?: Map<string, ConnectorPickerItem>;
}) {
  const connector = channel.connectorId ? connectorsMap?.get(channel.connectorId) : null;

  if (channel.connectorId) {
    if (connector) {
      const meta = getProviderMeta(connector.type);
      const Icon = meta.icon;
      return (
        <span
          className="flex items-center gap-1.5 truncate text-[12px] text-[var(--text2)]"
          title={`${connector.name} (${meta.label})${channel.destination ? ` · ${channel.destination}` : ""}`}
        >
          <span className="flex size-4 shrink-0 items-center justify-center rounded-xs bg-[var(--bg2)]">
            <Icon className="size-3 text-[var(--text2)]" aria-hidden="true" />
          </span>
          <span className="truncate font-medium text-[var(--text)]">{connector.name}</span>
          {channel.destination ? (
            <span className="truncate font-[family-name:var(--mono)] text-[11px] text-[var(--text3)]">
              {channel.destination}
            </span>
          ) : (
            <span className="truncate text-[11px] text-[var(--text3)]">({meta.label})</span>
          )}
        </span>
      );
    }

    return (
      <span
        className="inline-flex items-center gap-1.5 truncate text-[12px] text-[var(--amber)] dark:text-[var(--amber)]"
        title="Linked organization connector is unavailable or was removed"
      >
        <AlertTriangle className="size-3.5 shrink-0" aria-hidden="true" />
        <span className="font-medium">Connector unavailable</span>
      </span>
    );
  }

  if (channel.destination) {
    return (
      <span
        className="block truncate font-[family-name:var(--mono)] text-[12px] text-[var(--text2)]"
        title={channel.destination}
      >
        {channel.destination}
      </span>
    );
  }

  return (
    <span className="text-[12px] text-[var(--text3)]">
      {channel.channelType === "email" ? "Member emails" : "Not set"}
    </span>
  );
}

function PreferenceCell({ preference }: { preference?: MemberChannelPreference }) {
  if (!preference) return <span className="text-[12px] text-[var(--text3)]">Project defaults</span>;
  if (!preference.enabled) return <Pill>Muted</Pill>;
  return (
    <span className="block truncate text-[12px] text-[var(--text2)]" title={preferenceSummary(preference, "full")}>
      {preferenceSummary(preference, "compact")}
    </span>
  );
}

// ── channel form ─────────────────────────────────────────────

interface ChannelFieldsProps {
  channel?: ProjectAlertChannel;
  projectId?: string;
  onTest?: () => void;
  testing?: boolean;
}

function ChannelFields({ channel, projectId, onTest, testing = false }: ChannelFieldsProps) {
  const [useConnector, setUseConnector] = useState(Boolean(channel?.connectorId || !channel));
  const [selectedConnectorId, setSelectedConnectorId] = useState<string | null>(
    channel?.connectorId ?? null
  );
  const [selectedConnector, setSelectedConnector] = useState<ConnectorPickerItem | null>(null);
  const [channelType, setChannelType] = useState(channel?.channelType ?? "email");
  const [name, setName] = useState(channel?.name ?? "");
  const [destination, setDestination] = useState(channel?.destination ?? "");

  const handleConnectorChange = (connector: ConnectorPickerItem | null) => {
    setSelectedConnector(connector);
    setSelectedConnectorId(connector?.id ?? null);
    if (connector) {
      setChannelType(connector.type);
      // Reset destination if connector changes
      setDestination("");
      // Auto-suggest name if empty
      if (!name) {
        setName(`${connector.name} Channel`);
      }
    }
  };

  const handleRoutingModeToggle = (nextUseConnector: boolean) => {
    setUseConnector(nextUseConnector);
    if (!nextUseConnector) {
      setSelectedConnectorId(null);
      setSelectedConnector(null);
    }
  };

  const activeType = CHANNEL_TYPES.find((t) => t.value === channelType);

  // Type-specific destination field configuration
  const destinationMeta = useMemo(() => {
    const type = channelType.toLowerCase();
    switch (type) {
      case "slack":
        return {
          label: "Slack channel",
          placeholder: "#alerts or #general",
          hint: "Specific Slack channel for notifications. Leave blank to use connector's default channel.",
        };
      case "email":
        return {
          label: "Recipient email addresses",
          placeholder: "alerts@example.com, oncall@example.com",
          hint: "Optional comma-separated email list. Without one, alerts go to all project members.",
        };
      case "webhook":
        return {
          label: "Webhook endpoint path",
          placeholder: useConnector ? "/webhook/alerts (optional path)" : "https://hooks.example.com/alerts",
          hint: useConnector
            ? "Optional path or URL override relative to the connector's base destination."
            : "The full HTTPS endpoint that receives the alert payload.",
        };
      case "teams":
        return {
          label: "Teams channel target",
          placeholder: "#general or channel webhook path",
          hint: "Target Teams channel or webhook URL path.",
        };
      case "discord":
        return {
          label: "Discord channel",
          placeholder: "#alerts or webhook slug",
          hint: "Target channel name or webhook path within the server.",
        };
      case "pagerduty":
        return {
          label: "PagerDuty service routing key",
          placeholder: "service-integration-key",
          hint: "PagerDuty routing key or integration reference.",
        };
      default:
        return {
          label: "Destination",
          placeholder: activeType?.placeholder ?? "https://hooks.example.com/…",
          hint: activeType?.hint ?? "Destination for alert payloads.",
        };
    }
  }, [channelType, useConnector, activeType]);

  return (
    <>
      {/* Connector Picker Section */}
      <div className="min-w-0 flex flex-col gap-2">
        <div className="min-w-0 flex items-center justify-between">
          <label className="text-[13px] font-medium text-[var(--text)]">
            Organization connector <span className="font-normal text-[var(--brand)]">(Recommended)</span>
          </label>
          <button
            type="button"
            onClick={() => handleRoutingModeToggle(!useConnector)}
            className="text-[12px] text-[var(--text3)] underline transition-colors hover:text-[var(--text)]"
          >
            {useConnector ? "Use custom destination without connector" : "Route via organization connector"}
          </button>
        </div>

        {useConnector ? (
          <div>
            <ConnectorPicker
              value={selectedConnectorId}
              projectId={projectId}
              onChange={handleConnectorChange}
              placeholder="Search and select an organization connector…"
            />
            <p className="mt-1.5 text-[11px] text-[var(--text3)]">
              Connectors securely route alerts to Slack, Discord, Teams, PagerDuty, or Webhooks without sharing tokens or credentials.
            </p>
          </div>
        ) : (
          <div className="rounded-[var(--radius)] border border-dashed border-[var(--border)] p-3 text-[12px] text-[var(--text3)]">
            Custom destination mode enabled. You can manually enter an endpoint or email address for this channel.
          </div>
        )}
      </div>

      {/* Hidden input to pass connectorId in FormData */}
      <input type="hidden" name="connectorId" value={useConnector ? (selectedConnectorId ?? "") : ""} />

      <div className="min-w-0 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <DialogField
          label="Channel type"
          name="channelType"
          required
          hint={useConnector && selectedConnector ? `Locked to ${selectedConnector.name}'s provider` : undefined}
        >
          {useConnector && selectedConnector ? (
            <div className="min-w-0 flex h-9 w-full items-center justify-between rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg2)] px-3 text-[13px] text-[var(--text)]">
              <span className="capitalize">{channelType}</span>
              <input type="hidden" name="channelType" value={channelType} />
              <span className="text-[11px] text-[var(--text3)]">From connector</span>
            </div>
          ) : (
            <select
              id="channelType"
              name="channelType"
              required
              value={channelType}
              onChange={(event) => setChannelType(event.target.value)}
              className={fieldInputClass}
            >
              {CHANNEL_TYPES.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          )}
        </DialogField>

        <DialogField label="Channel name" name="name" required>
          <input
            id="name"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={150}
            autoComplete="off"
            placeholder="e.g. On-call Slack or Critical Incidents"
            className={fieldInputClass}
          />
        </DialogField>
      </div>

      {/* Type-Specific Destination Config */}
      <DialogField label={destinationMeta.label} name="destination" hint={destinationMeta.hint}>
        <input
          id="destination"
          name="destination"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          maxLength={2048}
          autoComplete="off"
          spellCheck={false}
          placeholder={destinationMeta.placeholder}
          className={fieldMonoClass}
        />
      </DialogField>

      <DialogField label="Description" name="description">
        <textarea
          id="description"
          name="description"
          defaultValue={channel?.description ?? ""}
          maxLength={5000}
          placeholder="Optional notes about when and how this alert channel is used."
          className={fieldTextareaClass}
        />
      </DialogField>

      <fieldset className="flex flex-col gap-3 border-t border-[var(--border)] pt-4">
        <legend className="sr-only">Channel options</legend>
        <label className="flex items-center gap-2.5 text-[13px] text-[var(--text)]">
          <input type="checkbox" name="enabled" defaultChecked={channel?.enabled ?? true} className={CHECKBOX_CLASS} />
          Enabled
        </label>
        <label className="flex items-center gap-2.5 text-[13px] text-[var(--text)]">
          <input
            type="checkbox"
            name="isDefault"
            defaultChecked={channel?.isDefault ?? false}
            className={CHECKBOX_CLASS}
          />
          Default channel for this project
        </label>
      </fieldset>

      {/* Test delivery button in edit mode */}
      {channel && onTest && (
        <div className="min-w-0 flex items-center justify-between rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg2)]/50 p-3">
          <div className="min-w-0 flex flex-col">
            <span className="text-[13px] font-medium text-[var(--text)]">Test alert delivery</span>
            <span className="text-[11px] text-[var(--text3)]">
              Send a test notification payload to verify channel connectivity (rate-limited to 5/min).
            </span>
          </div>
          <UiButton
            type="button"
            variant="outline"
            size="sm"
            onClick={onTest}
            disabled={testing}
            className="shrink-0"
          >
            {testing ? (
              <Loader2 className="mr-1.5 size-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="mr-1.5 size-3.5" aria-hidden="true" />
            )}
            Send test
          </UiButton>
        </div>
      )}
    </>
  );
}

function readChannelForm(form: FormData): AlertChannelBody {
  const rawConnectorId = optionalText(form.get("connectorId"));
  return {
    channelType: String(form.get("channelType") ?? "email"),
    name: String(form.get("name") ?? "").trim(),
    destination: optionalText(form.get("destination")) ?? null,
    connectorId: rawConnectorId || null,
    description: optionalText(form.get("description")) ?? null,
    enabled: form.get("enabled") === "on",
    isDefault: form.get("isDefault") === "on",
  };
}

// ── page ─────────────────────────────────────────────────────

export default function ProjectAlertChannelsPage() {
  const { projectId } = useCurrentProject();

  const [channelType, setChannelType] = useState("");
  const [enabledFilter, setEnabledFilter] = useState("");

  const { data, isLoading, error, refetch } = useAlertChannels(projectId, {
    ...(channelType ? { channelType } : {}),
    ...(enabledFilter ? { enabled: enabledFilter === "true" } : {}),
  });
  const channels = data?.data ?? [];

  // Readings describe every channel in the project, never the filtered view.
  // With no filter applied this is the same query as the list above.
  const { data: summary } = useAlertChannels(projectId);
  const allChannels = summary?.data ?? [];

  const { data: preferences = [] } = useMyChannelPreferences(projectId);
  const {
    createChannel,
    updateChannel,
    toggleChannel,
    deleteChannel,
    upsertPreference,
    deletePreference,
    testChannel,
  } = useAlertChannelMutations(projectId);

  // Prefetch connectors for this project/org to avoid waterfall requests
  const { data: pickerConnectors = [] } = useConnectorPicker({ projectId });
  const connectorsMap = useMemo(() => {
    return new Map(pickerConnectors.map((c) => [c.id, c]));
  }, [pickerConnectors]);

  const [testingChannelId, setTestingChannelId] = useState<string | null>(null);

  const handleTestChannel = async (channel: ProjectAlertChannel) => {
    setTestingChannelId(channel.id);
    try {
      const res = await testChannel.mutateAsync(channel.id);
      if (res?.success) {
        toast.success(`Test alert queued for "${channel.name}"`, {
          description: "Verification payload was dispatched through the alert queue.",
        });
      } else {
        toast.error(`Test delivery failed: ${res?.error || "Unknown error"}`);
      }
    } catch (err) {
      if ((err as { response?: { status?: number }; message?: string })?.response?.status === 429 || (err as Error)?.message?.includes("Rate limit")) {
        toast.error("Test rate limit reached: Maximum 5 test notifications per minute. Please try again shortly.");
      } else {
        toast.error(apiErrorMessage(err, "Failed to send test notification"));
      }
    } finally {
      setTestingChannelId(null);
    }
  };

  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<ProjectAlertChannel | null>(null);
  const [deleting, setDeleting] = useState<ProjectAlertChannel | null>(null);
  const [tuning, setTuning] = useState<ProjectAlertChannel | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const preferenceFor = (channelId: string) =>
    preferences.find((preference) => preference.projectAlertChannelId === channelId);

  const { isRestricted, decision, isLoading: entitlementLoading } = useNotificationEntitlement();
  // Until entitlements load every provider reads as not allowed, so the plan
  // badge waits for them instead of flashing on every row.
  const blockedByPlan = (channel: ProjectAlertChannel) =>
    !entitlementLoading && channel.channelType !== "email" && !decision.isProviderAllowed(channel.channelType);

  const enabledCount = allChannels.filter((channel) => channel.enabled).length;
  const disabledCount = allChannels.length - enabledCount;
  const defaultChannels = allChannels.filter((channel) => channel.isDefault);

  const filtered = Boolean(channelType) || Boolean(enabledFilter);
  const clearFilters = () => {
    setChannelType("");
    setEnabledFilter("");
  };


  const stateOptions: SegmentOption<string>[] = [
    { value: "", label: "All", count: summary ? allChannels.length : undefined },
    { value: "true", label: "Enabled", count: summary ? enabledCount : undefined },
    { value: "false", label: "Disabled", count: summary ? disabledCount : undefined },
  ];

  const newChannelButton = (
    <UiButton size="lg" onClick={() => setCreating(true)}>
      <Plus className="size-4" aria-hidden="true" /> New channel
    </UiButton>
  );

  let body: ReactNode;
  if (isLoading) {
    body = <SheetLoading rows={4} label="Loading channels" />;
  } else if (error) {
    body = <SheetError title="Could not load channels" message={apiErrorMessage(error)} onRetry={() => void refetch()} />;
  } else if (channels.length === 0) {
    body = filtered ? (
      <SheetEmpty
        title="No channels match"
        description="No channel in this project has the selected type and state."
        action={
          <UiButton variant="outline" size="lg" onClick={clearFilters}>
            Clear filters
          </UiButton>
        }
      />
    ) : (
      <SheetEmpty
        title="Add your first channel"
        description="Add an email or Slack channel so threshold breaches and alert routes have somewhere to go."
        action={newChannelButton}
      />
    );
  } else {
    body = (
      <SheetTable columns={COLUMNS} caption="Alert channels" className="[&_table]:table-fixed">
        {channels.map((channel) => {
          const preference = preferenceFor(channel.id);
          const blocked = blockedByPlan(channel);
          const typeLabel = channelTypeLabel(channel.channelType);
          const subtitle = channel.description ? `${typeLabel} · ${channel.description}` : typeLabel;

          return (
            <SheetRow key={channel.id}>
              <SheetCell>
                <RowTitle
                  title={channel.name}
                  badges={
                    (channel.isDefault || blocked) && (
                      <span className="flex shrink-0 items-center gap-1.5">
                        {channel.isDefault && <Pill>Default</Pill>}
                        {blocked && <Pill tone="amber">Not in your plan</Pill>}
                      </span>
                    )
                  }
                  subtitle={<span title={subtitle}>{subtitle}</span>}
                />
              </SheetCell>
              <SheetCell className={HIDE_BELOW_LG}>
                <ChannelDestination channel={channel} connectorsMap={connectorsMap} />
              </SheetCell>
              <SheetCell className={HIDE_BELOW_XL}>
                <PreferenceCell preference={preference} />
              </SheetCell>
              <SheetCell className={HIDE_BELOW_2XL}>
                <Timestamp value={channel.updatedAt} />
              </SheetCell>
              <SheetCell>
                <Toggle
                  checked={channel.enabled}
                  label={`${channel.name} enabled`}
                  disabled={toggleChannel.isPending}
                  onChange={(next) =>
                    toggleChannel.mutate({ id: channel.id, enabled: next, version: channel.version })
                  }
                />
              </SheetCell>
              <SheetCell align="right">
                <RowActions label={`Actions for ${channel.name}`}>
                  <DropdownMenuItem
                    onSelect={() => {
                      setFormError(null);
                      setEditing(channel);
                    }}
                  >
                    <Pencil aria-hidden="true" /> Edit channel
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    disabled={testingChannelId === channel.id}
                    onSelect={() => void handleTestChannel(channel)}
                  >
                    {testingChannelId === channel.id ? (
                      <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Send className="size-4" aria-hidden="true" />
                    )}
                    Send test notification
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setTuning(channel)}>
                    <SlidersHorizontal aria-hidden="true" /> My delivery preferences
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem variant="destructive" onSelect={() => setDeleting(channel)}>
                    <Trash2 aria-hidden="true" /> Delete channel
                  </DropdownMenuItem>
                </RowActions>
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
        title="Channels"
        actions={newChannelButton}
      />

      {isRestricted && <EntitlementRestrictedBanner projectId={projectId} />}

      {allChannels.length > 0 && defaultChannels.length === 0 && (
        <Notice tone="amber" icon={AlertTriangle} title="No default channel">
          <span className="block max-w-[72ch]">
            Alerts without a matching route fall back to the default channel. Edit a channel and turn on “Default
            channel for this project”.
          </span>
        </Notice>
      )}

      <Sheet
        label="Alert channels"
        toolbar={
          <>
            <SegmentedControl
              value={enabledFilter}
              onChange={setEnabledFilter}
              options={stateOptions}
              ariaLabel="Filter channels by state"
            />
            <FilterSelect label="Type" value={channelType} onChange={setChannelType} options={TYPE_FILTER_OPTIONS} />
            {!isLoading && !error && (
              <ToolbarCount>
                {formatNumber(channels.length)} {channels.length === 1 ? "channel" : "channels"}
              </ToolbarCount>
            )}
          </>
        }
      >
        {body}
      </Sheet>

      {preferences.length > 0 && (
        <Sheet
          title="Delivery preferences"
        >
          <SheetList label="My delivery preferences">
            {preferences.map((preference) => (
              <SheetListItem key={preference.id}>
                <div className="min-w-0 flex-1">
                  {preference.channel?.name ? (
                    <p className="truncate text-[13px] font-medium text-[var(--text)]">{preference.channel.name}</p>
                  ) : (
                    <p className="truncate font-[family-name:var(--mono)] text-[12px] text-[var(--text)]">
                      {preference.projectAlertChannelId}
                    </p>
                  )}
                  <div className="mt-1 flex min-w-0 items-center gap-2">
                    {!preference.enabled && <Pill>Muted</Pill>}
                    <span className="truncate text-[12px] text-[var(--text3)]">
                      {preferenceSummary(preference, "full")}
                    </span>
                  </div>
                </div>
                <UiButton
                  variant="outline"
                  size="sm"
                  aria-label={`Reset to default for ${preference.channel?.name ?? "this channel"}`}
                  onClick={() =>
                    deletePreference.mutate({
                      channelId: preference.projectAlertChannelId,
                      category: preference.category,
                    })
                  }
                  disabled={deletePreference.isPending}
                >
                  Reset to default
                </UiButton>
              </SheetListItem>
            ))}
          </SheetList>
        </Sheet>
      )}

      {/* ── create ── */}
      <FormDialog
        open={creating}
        onOpenChange={(open) => {
          setCreating(open);
          if (!open) setFormError(null);
        }}
        title="New channel"
        submitLabel="Create channel"
        pending={createChannel.isPending}
        error={formError}
        onSubmit={(form) => {
          setFormError(null);
          createChannel.mutate(readChannelForm(form), {
            onSuccess: () => setCreating(false),
            onError: (mutationError) => setFormError(apiErrorMessage(mutationError)),
          });
        }}
      >
        <ChannelFields projectId={projectId} />
      </FormDialog>

      {/* ── edit ── */}
      <FormDialog
        open={!!editing}
        onOpenChange={(open) => {
          if (!open) {
            setEditing(null);
            setFormError(null);
          }
        }}
        title={editing ? `Edit ${editing.name}` : "Edit channel"}
        submitLabel="Save changes"
        pending={updateChannel.isPending}
        error={formError}
        onSubmit={(form) => {
          if (!editing) return;
          setFormError(null);
          updateChannel.mutate(
            { id: editing.id, payload: { ...readChannelForm(form), version: editing.version } },
            {
              onSuccess: () => setEditing(null),
              onError: (mutationError) => setFormError(apiErrorMessage(mutationError)),
            },
          );
        }}
      >
        {editing && (
          <ChannelFields
            channel={editing}
            projectId={projectId}
            onTest={() => void handleTestChannel(editing)}
            testing={testingChannelId === editing.id}
          />
        )}
      </FormDialog>

      {/* ── personal preference ── */}
      <FormDialog
        open={!!tuning}
        onOpenChange={(open) => {
          if (!open) {
            setTuning(null);
            setFormError(null);
          }
        }}
        title={tuning ? `My delivery preferences for ${tuning.name}` : "My delivery preferences"}
        description="These settings apply to your account only."
        submitLabel="Save preference"
        pending={upsertPreference.isPending}
        error={formError}
        onSubmit={(form) => {
          if (!tuning) return;
          setFormError(null);
          upsertPreference.mutate(
            {
              channelId: tuning.id,
              payload: {
                category: String(form.get("category") ?? "all"),
                severityThreshold: String(form.get("severityThreshold") ?? "warning") as ChannelSeverity,
                digestMode: String(form.get("digestMode") ?? "immediate") as ChannelDigestMode,
                enabled: form.get("enabled") === "on",
              },
            },
            {
              onSuccess: () => setTuning(null),
              onError: (mutationError) => setFormError(apiErrorMessage(mutationError)),
            },
          );
        }}
      >
        {tuning && (
          <>
            <DialogField label="Category" name="category" hint="Enter “all” to cover every alert category.">
              <input
                id="category"
                name="category"
                defaultValue={preferenceFor(tuning.id)?.category ?? "all"}
                maxLength={100}
                autoComplete="off"
                className={fieldInputClass}
              />
            </DialogField>
            <div className="min-w-0 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <DialogField label="Minimum severity" name="severityThreshold">
                <select
                  id="severityThreshold"
                  name="severityThreshold"
                  defaultValue={preferenceFor(tuning.id)?.severityThreshold ?? "warning"}
                  className={fieldInputClass}
                >
                  {CHANNEL_SEVERITIES.map((severity) => (
                    <option key={severity} value={severity}>
                      {sentenceCase(severity)}
                    </option>
                  ))}
                </select>
              </DialogField>
              <DialogField label="Digest cadence" name="digestMode">
                <select
                  id="digestMode"
                  name="digestMode"
                  defaultValue={preferenceFor(tuning.id)?.digestMode ?? "immediate"}
                  className={fieldInputClass}
                >
                  {CHANNEL_DIGEST_MODES.map((mode) => (
                    <option key={mode} value={mode}>
                      {sentenceCase(mode)}
                    </option>
                  ))}
                </select>
              </DialogField>
            </div>
            <label className="flex items-center gap-2.5 border-t border-[var(--border)] pt-4 text-[13px] text-[var(--text)]">
              <input
                type="checkbox"
                name="enabled"
                defaultChecked={preferenceFor(tuning.id)?.enabled ?? true}
                className={CHECKBOX_CLASS}
              />
              Deliver alerts to me on this channel
            </label>
          </>
        )}
      </FormDialog>

      {/* ── delete ── */}
      <ConfirmDialog
        open={!!deleting}
        onOpenChange={(open) => !open && setDeleting(null)}
        title={`Delete ${deleting?.name ?? "channel"}?`}
        description="Alert routes and thresholds pointing at this channel stop delivering. Member preferences for it are removed."
        confirmLabel="Delete channel"
        pending={deleteChannel.isPending}
        onConfirm={() => {
          if (!deleting) return;
          deleteChannel.mutate(deleting.id, { onSuccess: () => setDeleting(null) });
        }}
      />
    </WorkspacePage>
  );
}
