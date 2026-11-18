# Frontend source inventory

Generated from the current `src` tree with the TypeScript parser. All TSX files are listed, including page-local and feature components so route aliases and inline shared surfaces are not omitted. Named symbols are static candidates, not a claim that every symbol is mounted. State flags indicate a source reference; they do not prove a usable state or runtime coverage.

## Counts

- sourceFiles: 560
- tsxFiles: 389
- routes: 212
- hardcodedHexLines: 1001
- hardcodedHexComponentFiles: 20
- spinnerFiles: 60

- Feature components and providers: 73
- Layouts and shell: 22
- Shared components and themes: 83
- Pages and page-local components: 211

## Feature components and providers

| File | Named components | L / E / X / T |
|---|---|---|
| `src/app/App.tsx` | GlobalStepUpGate, App | yes / — / — / — |
| `src/app/navigation/navigation.tsx` | (default/anonymous/re-export) | — / — / — / — |
| `src/app/providers/AppProviders.tsx` | AppProviders | yes / — / — / — |
| `src/app/providers/QueryProvider.tsx` | QueryProvider | — / — / — / — |
| `src/app/router/DocumentHeadManager.tsx` | DocumentHeadManager | — / — / — / — |
| `src/app/router/protected-route-guards.tsx` | OrgRouteGuard, OrgScopedRedirect | yes / — / — / — |
| `src/app/router/protected-routes.tsx` | LazyAuthenticatedLayout, LazyModuleLayout, LazySettingsLayout, AlertPolicyRedirect | yes / — / — / — |
| `src/app/router/public-routes.tsx` | (default/anonymous/re-export) | — / — / — / — |
| `src/app/router/route-guards.tsx` | RequireAuth, RequireGuest | — / — / — / — |
| `src/app/router/routes.tsx` | (default/anonymous/re-export) | — / — / yes / — |
| `src/main.tsx` | (default/anonymous/re-export) | — / — / — / — |
| `src/modules/ai/components/AiDrawer.tsx` | AiDrawer | — / — / — / yes |
| `src/modules/ai/components/AiDrawerChat.tsx` | Citations, AiDrawerChat | yes / — / — / yes |
| `src/modules/ai/components/AiDrawerInvestigate.tsx` | AiDrawerInvestigate | yes / — / yes / yes |
| `src/modules/ai/components/InvestigationResult.tsx` | EvidenceCard, CauseCard, InvestigationResult | — / yes / — / yes |
| `src/modules/ai/components/Markdown.tsx` | CodeBlock, Markdown | — / — / — / yes |
| `src/modules/ai/components/states.tsx` | AiErrorState, AiLoadingBlock | — / — / yes / yes |
| `src/modules/alerting/components/AlertCatalogDetailDialog.tsx` | AlertCatalogDetailDialog | yes / — / — / yes |
| `src/modules/alerting/components/alerting-ui.tsx` | EventStatusPill, DeliveryStatusPill, BatchStatusPill, DeadLetterStatusPill, EnabledPill, MetaCell, CodeChip | — / — / — / yes |
| `src/modules/alerting/components/EffectivePolicyViewer.tsx` | EffectivePolicyViewer | — / — / — / yes |
| `src/modules/alerting/components/EntitlementRestrictedBanner.tsx` | EntitlementRestrictedBanner | — / — / — / yes |
| `src/modules/alerting/components/ExpressionBuilder.tsx` | ExpressionBuilder | — / — / — / yes |
| `src/modules/alerting/components/IncidentStateBadge.tsx` | IncidentStateBadge | — / — / — / — |
| `src/modules/alerting/components/IncidentTimeline.tsx` | IncidentTimeline | — / — / — / yes |
| `src/modules/alerting/components/ProjectOverrideModal.tsx` | ProjectOverrideModal | — / — / — / yes |
| `src/modules/auth/components/GlobalStepUpModal.tsx` | GlobalStepUpModal | yes / — / — / yes |
| `src/modules/auth/components/LoginBackupCodeForm.tsx` | BackupCodeChallenge, LoginBackupCodeForm | yes / — / — / — |
| `src/modules/auth/components/LoginForm.tsx` | LoginForm | yes / — / — / yes |
| `src/modules/auth/components/LoginMetricsTransition.tsx` | LoginMetricsTransition | — / — / — / yes |
| `src/modules/auth/components/LoginMfaForm.tsx` | LoginMfaForm | yes / — / — / yes |
| `src/modules/auth/components/MfaMethods.tsx` | ActiveMethodFact, MethodList | — / — / — / yes |
| `src/modules/auth/components/PasswordRequirements.tsx` | PasswordRequirements | — / — / — / yes |
| `src/modules/auth/components/PostLoginSetup.tsx` | PostLoginSetup | — / — / — / yes |
| `src/modules/auth/components/profile/AccountOverviewPanel.tsx` | AccountOverviewSkeleton, AccountOverviewPanel | yes / — / — / yes |
| `src/modules/auth/components/profile/ActiveSessionsPanel.tsx` | ActiveSessionsSkeleton, ActiveSessionsPanel | yes / — / — / yes |
| `src/modules/auth/components/profile/AddDeviceDialog.tsx` | AddDeviceDialog | — / — / — / yes |
| `src/modules/auth/components/profile/AuditLogsPanel.tsx` | AuditSkeleton, AuditLogsPanel | yes / — / — / yes |
| `src/modules/auth/components/profile/BackupCodesPanel.tsx` | BackupCodesPanel | yes / — / — / yes |
| `src/modules/auth/components/profile/ChangePasswordPanel.tsx` | ChangePasswordPanel | yes / — / — / yes |
| `src/modules/auth/components/profile/LinkedAccountsPanel.tsx` | GoogleIcon, LinkedAccountsSkeleton, LinkedAccountsPanel | yes / — / — / yes |
| `src/modules/auth/components/profile/MfaRecoveryPanel.tsx` | MfaRecoveryPanel | yes / — / — / yes |
| `src/modules/auth/components/profile/MfaSecurityPanel.tsx` | MfaSkeleton, MfaSecurityPanel | yes / — / — / yes |
| `src/modules/auth/components/profile/PasskeysPanel.tsx` | PasskeysSkeleton, PasskeysPanel | yes / — / — / yes |
| `src/modules/auth/components/profile/PersonalDetailsPanel.tsx` | ProfileSkeleton, PersonalDetailsPanel | yes / — / — / yes |
| `src/modules/auth/components/profile/PrivacyAndDeletionPanel.tsx` | PrivacyAndDeletionPanel | yes / — / — / yes |
| `src/modules/auth/components/profile/TrustedDevicesPanel.tsx` | TrustedDevicesPanel | yes / — / — / yes |
| `src/modules/auth/components/RegisterForm.tsx` | RegisterForm | yes / — / yes / yes |
| `src/modules/auth/components/SocialProviders.tsx` | GoogleIcon, GithubIcon, SocialProviderButtons | yes / — / — / yes |
| `src/modules/error-groups/components/AskAICard.tsx` | AskAICard | — / yes / yes / yes |
| `src/modules/error-groups/components/ErrorGroupFilters.tsx` | ErrorGroupFilters | — / — / — / yes |
| `src/modules/error-groups/components/ErrorGroupHeader.tsx` | ErrorGroupHeader | — / — / — / yes |
| `src/modules/error-groups/components/ErrorGroupStatusBadge.tsx` | ErrorGroupStatusBadge, RegressionBadge | — / — / — / yes |
| `src/modules/error-groups/components/ErrorOverviewCards.tsx` | ErrorOverviewCards | — / — / — / — |
| `src/modules/error-groups/components/HistoryTimeline.tsx` | HistoryTimeline | — / yes / — / yes |
| `src/modules/error-groups/components/LatestEventCard.tsx` | LatestEventCard | — / — / — / yes |
| `src/modules/error-groups/components/MergeDialog.tsx` | MergeDialog | — / — / — / yes |
| `src/modules/error-groups/components/OccurrenceChart.tsx` | OccurrenceChart | yes / — / — / yes |
| `src/modules/error-groups/components/RegressionBanner.tsx` | RegressionBanner | — / — / — / yes |
| `src/modules/error-groups/components/RelatedEventsTable.tsx` | RelatedEventsTable | — / yes / — / yes |
| `src/modules/error-groups/components/ResolveDialog.tsx` | ResolveDialog | — / — / — / yes |
| `src/modules/organizations/components/ConnectorPicker.tsx` | ConnectorPicker | yes / — / yes / yes |
| `src/modules/organizations/components/OrgCreationDialog.tsx` | OrgCreationDialog | — / — / — / yes |
| `src/modules/projects/ActivityStream.tsx` | EventIcon, ActivityStream | — / — / — / yes |
| `src/modules/projects/components/ActiveProjectNav.tsx` | ActiveProjectNav, WorkspaceProjectList | yes / — / — / yes |
| `src/modules/projects/components/ApiKeyRevealModal.tsx` | ApiKeyRevealModal | — / — / — / yes |
| `src/modules/projects/components/CreateProjectDialog.tsx` | CreateProjectDialog | yes / — / yes / yes |
| `src/modules/projects/components/project-page.tsx` | WorkspacePage, ProjectPageHeader, Readouts, Sheet, SheetTable, SheetRow, SheetCell, RowTitle, SheetList, SheetListItem, SheetLoading, SheetEmpty, SheetError, PageTabs, RowActions, TextLink, SearchField, ToolbarCount | — / — / yes / yes |
| `src/modules/projects/components/project-ui.tsx` | FormDialog, ConfirmDialog, DialogField, TogglePanelRow, AsyncPanel | — / — / — / yes |
| `src/modules/projects/components/ProjectHeaderBar.tsx` | EnvironmentSelector, LifecycleMenu, ProjectHeaderBar | yes / — / — / yes |
| `src/modules/projects/components/ProjectSidebar.tsx` | ProjectSidebar | — / — / — / yes |
| `src/modules/projects/components/ProjectSwitcher.tsx` | ProjectSwitcher | — / — / — / yes |
| `src/modules/projects/components/UsageTrendChart.tsx` | UsageTrendChart | — / yes / — / yes |
| `src/modules/search/components/PulseCommandPalette.tsx` | PulseCommandPalette | yes / — / — / yes |

## Layouts and shell

| File | Named components | L / E / X / T |
|---|---|---|
| `src/app/layouts/AppDualSidebar.tsx` | AppDualSidebar | — / — / — / yes |
| `src/app/layouts/AppHeader/AvatarDropdown/AvatarButton.tsx` | (default/anonymous/re-export) | — / — / — / yes |
| `src/app/layouts/AppHeader/AvatarDropdown/DropdownMenu.tsx` | AccountMenuContent, DropdownMenu | yes / — / — / yes |
| `src/app/layouts/AppHeader/AvatarDropdown/MenuDivider.tsx` | MenuDivider | — / — / — / yes |
| `src/app/layouts/AppHeader/AvatarDropdown/MenuGroup.tsx` | MenuGroup | — / — / — / yes |
| `src/app/layouts/AppHeader/AvatarDropdown/MenuItem.tsx` | MenuItem | yes / — / — / yes |
| `src/app/layouts/AppHeader/GlobalSearch.tsx` | GlobalSearch | — / — / — / yes |
| `src/app/layouts/AppHeader/HelpMenu.tsx` | HelpMenu | — / — / — / yes |
| `src/app/layouts/AppHeader/index.tsx` | AppHeader | — / — / — / yes |
| `src/app/layouts/AppHeader/NotificationCenter.tsx` | NotificationCenter | — / — / — / yes |
| `src/app/layouts/AppHeader/OrgSwitcher.tsx` | OrgSwitcher | yes / — / — / yes |
| `src/app/layouts/AppHeader/ProjectSwitcher.tsx` | ProjectSwitcher | yes / — / — / yes |
| `src/app/layouts/AppHeader/UserAvatarMenu.tsx` | UserAvatarMenu | — / — / — / — |
| `src/app/layouts/AppLayout.tsx` | AppLayout | yes / — / yes / yes |
| `src/app/layouts/auth-panels.tsx` | Wordmark, AsideFrame, FigureCaption, SignalPanel, SetupPanel, Station, HandoffPanel | — / — / — / yes |
| `src/app/layouts/AuthenticatedAppLayout.tsx` | AuthenticatedAppLayout | yes / — / — / — |
| `src/app/layouts/AuthLayout.tsx` | AuthLayout | yes / — / — / yes |
| `src/app/layouts/ModuleLayout.tsx` | ModuleLayout | — / — / — / — |
| `src/app/layouts/PrimaryRail.tsx` | ActiveMarker, ZoneDivider, PrimaryRail | — / — / — / yes |
| `src/app/layouts/QuotaCardWidget.tsx` | QuotaCardWidget | yes / — / — / yes |
| `src/app/layouts/RootLayout.tsx` | RootLayout | yes / — / — / yes |
| `src/app/layouts/SettingsLayout.tsx` | SettingsLayout | — / — / — / yes |

## Shared components and themes

| File | Named components | L / E / X / T |
|---|---|---|
| `src/components/ui/avatar.tsx` | Avatar, AvatarImage, AvatarFallback, AvatarBadge, AvatarGroup, AvatarGroupCount | — / — / — / yes |
| `src/components/ui/badge.tsx` | Badge | — / — / — / yes |
| `src/components/ui/button.tsx` | Button | — / — / — / yes |
| `src/components/ui/card.tsx` | Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter | — / — / — / yes |
| `src/components/ui/command.tsx` | Command, CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandSeparator, CommandItem, CommandShortcut | — / — / — / yes |
| `src/components/ui/connector-selector.tsx` | ConnectorSelector | — / — / — / yes |
| `src/components/ui/dialog.tsx` | Dialog, DialogTrigger, DialogPortal, DialogClose, DialogOverlay, DialogContent, DialogHeader, DialogFooter, DialogTitle, DialogDescription | — / — / — / yes |
| `src/components/ui/dropdown-menu.tsx` | DropdownMenu, DropdownMenuPortal, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent | — / — / — / yes |
| `src/components/ui/input-group.tsx` | InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupInput, InputGroupTextarea | — / — / — / yes |
| `src/components/ui/input.tsx` | Input | — / — / — / yes |
| `src/components/ui/label.tsx` | Label | — / — / — / yes |
| `src/components/ui/PageLoader.tsx` | PageLoader | — / — / — / — |
| `src/components/ui/popover.tsx` | Popover, PopoverTrigger, PopoverAnchor, PopoverContent | — / — / — / yes |
| `src/components/ui/quiet-hours-picker.tsx` | QuietHoursPicker | — / — / — / yes |
| `src/components/ui/route-condition-builder.tsx` | RouteConditionBuilder | — / — / — / yes |
| `src/components/ui/severity-badge.tsx` | SeverityBadge | — / — / — / yes |
| `src/components/ui/sheet.tsx` | Sheet, SheetTrigger, SheetClose, SheetPortal, SheetOverlay, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription | — / — / — / yes |
| `src/components/ui/skeleton.tsx` | Skeleton | yes / — / — / yes |
| `src/components/ui/sonner.tsx` | Toaster | — / — / — / — |
| `src/components/ui/switch.tsx` | Switch | — / — / — / yes |
| `src/components/ui/table.tsx` | Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption | — / — / — / yes |
| `src/components/ui/tabs.tsx` | Tabs, TabsList, TabsTrigger, TabsContent | — / — / — / yes |
| `src/components/ui/textarea.tsx` | Textarea | — / — / — / yes |
| `src/components/ui/tooltip.tsx` | TooltipProvider, Tooltip, TooltipTrigger, TooltipContent | — / — / — / yes |
| `src/shared/components/animations/DomainVerificationAnimation.tsx` | DomainVerificationAnimation | — / — / — / yes |
| `src/shared/components/EmptyState.tsx` | EmptyState | — / yes / — / — |
| `src/shared/components/error-boundary/AppErrorBoundary.tsx` | AppErrorFallback, AppErrorBoundary | — / — / yes / yes |
| `src/shared/components/error-boundary/RouteErrorBoundary.tsx` | ErrorLoadingState, RouteErrorBoundary | yes / — / yes / — |
| `src/shared/components/LoadingScreen.tsx` | LoadingScreen | — / — / — / — |
| `src/shared/components/LynkTraceLogo.tsx` | LynkTraceLogo, LynkTraceWordmark | — / — / — / yes |
| `src/shared/components/ParticleField.tsx` | ParticleField | — / — / — / — |
| `src/shared/components/PulsivLogo.tsx` | (default/anonymous/re-export) | — / — / — / — |
| `src/shared/motion/ai.tsx` | ThinkingIndicator, TypingDots, ReasoningPulse, StreamingText, MessageReveal, SuggestedPrompts, AiBlockReveal | — / — / — / yes |
| `src/shared/motion/AnimatedEmptyState.tsx` | Folder, Bell, Terminal, Team, DashboardArt, AiArt, SearchArt, ChartArt, KeyArt, ConnectorArt, WorkflowArt, InboxArt, AnimatedEmptyState | — / yes / — / yes |
| `src/shared/motion/CreationTransition.tsx` | CreationTransition | — / — / yes / yes |
| `src/shared/motion/data-motion.tsx` | CounterAnimation, AnimatedLine, AnimatedArea, AnimatedBar, ChartAnimation, AnimatedSkeleton, LiveValue | yes / — / — / yes |
| `src/shared/motion/interactions.tsx` | AnimatedButton, AnimatedCard, AnimatedTableRow, AnimatedList, AnimatedListItem, AnimatedTabIndicator, AnimatedCheckbox, AnimatedRadio, AnimatedProgress, FieldFeedback, AnimatedCollapse, HoverLift | — / — / — / yes |
| `src/shared/motion/LoadingBoundary.tsx` | RouteBoundary, SuspenseMarker, GateContent, AnimatedRoute, LoadingBoundary | yes / — / — / — |
| `src/shared/motion/MotionPreferenceContext.tsx` | MotionPreferenceProvider | — / — / — / — |
| `src/shared/motion/MotionProvider.tsx` | MotionProvider | — / — / — / — |
| `src/shared/motion/overlays.tsx` | AnimatedModal, AnimatedDrawer, MotionSurface | — / — / — / yes |
| `src/shared/motion/PageTransition.tsx` | PageTransition, ProgressiveReveal, RevealItem | — / — / — / — |
| `src/shared/motion/scroll.tsx` | SectionReveal, ScrollToTop, StickyHeader | — / — / — / yes |
| `src/shared/motion/WorkflowProgress.tsx` | StepIcon, MonoProgressBar, WorkflowProgress, SuccessBurst, WorkflowOverlay, WorkflowInline | — / — / — / — |
| `src/shared/observe/ask-ai/AskAiButton.tsx` | AskAiButton | — / — / — / yes |
| `src/shared/observe/ask-ai/AskAiModal.tsx` | AskAiModal | yes / — / — / yes |
| `src/shared/observe/ask-ai.tsx` | (default/anonymous/re-export) | — / — / — / — |
| `src/shared/observe/controls/controls.tsx` | SearchInput, FilterSelect, FilterBar, Table, Tr, Td, Button | — / — / — / yes |
| `src/shared/observe/controls/TableToolbar.tsx` | TableToolbar | — / — / — / yes |
| `src/shared/observe/controls/TimeRangePicker.tsx` | TimeRangePicker | — / — / — / yes |
| `src/shared/observe/controls.tsx` | (default/anonymous/re-export) | — / — / — / — |
| `src/shared/observe/form.tsx` | SubmitButton, Field | — / — / — / yes |
| `src/shared/observe/infinite.tsx` | Sentinel, InfiniteTable, InfiniteScrollArea, ListShell | — / — / — / yes |
| `src/shared/observe/InfiniteCards.tsx` | InfiniteCards | yes / yes / — / yes |
| `src/shared/observe/InfiniteTable.tsx` | InfiniteTable | yes / yes / — / yes |
| `src/shared/observe/JsonViewer.tsx` | JsonViewer | — / — / — / yes |
| `src/shared/observe/primitives.tsx` | SeverityBadge, StatusCodeBadge, MethodBadge, StatusBadge, EventTypeBadge, EnvironmentBadge, Timestamp, CopyButton, MonospaceText, PageHeader, SectionCard, FillPage, KpiCard, MetricSparkline, LatencyBar | — / — / — / yes |
| `src/shared/observe/selection/SelectionContext.tsx` | SelectionProvider | — / — / — / — |
| `src/shared/observe/sheet.tsx` | DetailPage, DetailHeader, SectionTabs, Panel, KeyValueList, EmptyNote, CodeBlock, DetailNotFound | — / yes / — / yes |
| `src/shared/observe/signal.tsx` | Cells, ReadoutBand, SignalHistogram, SignalSheet | yes / — / yes / yes |
| `src/shared/observe/Skeletons.tsx` | DetailSkeleton, CardSkeleton | yes / — / — / yes |
| `src/shared/observe/Tabs.tsx` | Tabs | — / — / — / yes |
| `src/shared/observe/VirtualList.tsx` | VirtualList | — / — / — / — |
| `src/shared/skeletons/AuthCardSkeleton.tsx` | AuthCardSkeleton | yes / — / — / — |
| `src/shared/skeletons/pages.tsx` | DashboardSkeleton, DashboardGallerySkeleton, MetricsSkeleton, GeoSkeleton, ExplorerTableSkeleton, LogsSkeleton, ErrorGroupsSkeleton, TraceWaterfallSkeleton, ServiceHealthSkeleton, WizardSkeleton, OrganizationCreateSkeleton, KeysSkeleton, AlertsSkeleton, RulesSkeleton, MembersSkeleton, SettingsSkeleton, IntegrationsSkeleton, AuditSkeleton, BillingSkeleton, AiConversationSkeleton, AiOverviewSkeleton, DetailSkeleton, ListSkeleton, GenericPageSkeleton, AuthCardSkeleton | yes / — / — / yes |
| `src/shared/skeletons/primitives.tsx` | SkeletonShell, Block, SurfaceCard, SkeletonPageHeader, SkeletonKpiRow, SkeletonChartCard, SkeletonTable, SkeletonCardGrid, SkeletonForm, SkeletonPeopleList, SkeletonLogStream, SkeletonDetailPanels, Skeleton, SkeletonText, SkeletonCircle, SkeletonButton, SkeletonInput, SkeletonToggle, SkeletonSelect, SkeletonTabs, SkeletonFilters, SkeletonCard, SkeletonList, SkeletonDrawer, SkeletonModal | yes / — / — / yes |
| `src/shared/skeletons/RouteSkeleton.tsx` | ProjectHeaderSkeleton, RouteFrame, RouteSkeleton | yes / — / — / yes |
| `src/shared/skeletons/workspace.tsx` | WorkspaceShell, HeaderSkeleton, ReadoutsSkeleton, SheetSkeleton, PanelSkeleton, ChartBodySkeleton, MeterRowsSkeleton, SettingRowsSkeleton, FieldsSkeleton, StepsSkeleton, ProjectsSkeleton, ProjectCreateSkeleton, ProjectOverviewSkeleton, ProjectTableSkeleton, ProjectChartsSkeleton, ProjectRouteEditorSkeleton, ProjectSettingsSkeleton, ProjectPreferencesSkeleton, RemoteConfigSkeleton | yes / — / — / yes |
| `src/shared/ui/connector-icon.tsx` | ConnectorIcon | — / — / — / — |
| `src/shared/ui/loading/AppBootstrapLoader.tsx` | BrandMark, AppBootstrapLoader, AppBootstrapGate | — / — / — / yes |
| `src/shared/ui/loading/MetricLoader.tsx` | MetricLoader, MetricRouteBoundary | yes / — / — / yes |
| `src/shared/ui/loading/ParticleLoadingCanvas.tsx` | ParticleLoadingCanvas | — / — / — / — |
| `src/shared/ui/loading/RouteLoadingRegion.tsx` | RouteLoadingRegion | — / — / — / yes |
| `src/shared/ui/loading/TableLoadingRows.tsx` | TableLoadingRows | — / — / — / yes |
| `src/shared/ui/pulse/auth.tsx` | AuthHeading, AuthCallout, AuthFact, AuthPending, AuthTextButton, AuthCard, AuthDivider, OAuthButton, AuthButton, AuthLinkButton, AuthSubmit, AuthResult, AuthFooter, AuthNote, AuthLink, AuthField | — / — / yes / yes |
| `src/shared/ui/pulse/chart-tooltip.tsx` | ChartTooltip, ChartCrosshair | — / — / — / yes |
| `src/shared/ui/pulse/chips.tsx` | IconChip | — / — / — / yes |
| `src/shared/ui/pulse/controls.tsx` | SegmentedControl, PasswordInput, PasswordStrength, CodeInput, SecretField | — / — / — / yes |
| `src/shared/ui/pulse/metrics.tsx` | TrendPill, Sparkline, StatCard, Meter, Ring, KeyValueGrid | — / — / — / yes |
| `src/shared/ui/pulse/surfaces.tsx` | Breadcrumbs, LiveDot, Pill, PageHero, HeroFacts, DangerGlyph, Panel, Toolbar, SectionHeading, EmptyPanel, Notice, SettingRow, RowStack, Row, Toggle, SetupSteps, SplitShell | — / — / — / yes |
| `src/shared/ui/sentinel/index.tsx` | Eyebrow, FocusRail, DataRail, StatusPill, ConfidencePill, AiWatchingDot, AiAnalyzing, AiSpark, AiInsightCard, AiActionButton, LynkTraceLogoMark | — / — / — / yes |
| `src/theme/ThemeProvider.tsx` | ThemeProvider | — / — / — / yes |
| `src/theme/ThemeSwitcher.tsx` | ThemeSwitcher | — / — / — / yes |

## Pages and page-local components

| File | Named components | L / E / X / T |
|---|---|---|
| `src/modules/auth/pages/AccountDeletionConfirmPage.tsx` | AccountDeletionConfirmPage | — / — / yes / yes |
| `src/modules/auth/pages/AccountUnlockConfirmPage.tsx` | AccountUnlockConfirmPage | yes / — / yes / — |
| `src/modules/auth/pages/AccountUnlockRequestPage.tsx` | AccountUnlockRequestPage | yes / — / — / — |
| `src/modules/auth/pages/AuthCallbackPage.tsx` | AuthCallbackPage | — / — / yes / yes |
| `src/modules/auth/pages/BackupCodesPage.tsx` | BackupCodesPage | yes / — / — / — |
| `src/modules/auth/pages/EffectiveAuthPolicyPage.tsx` | PolicyValue, EffectiveAuthPolicyPage | yes / — / — / yes |
| `src/modules/auth/pages/EmailVerificationStatusPage.tsx` | EmailVerificationStatusPage | yes / — / — / yes |
| `src/modules/auth/pages/ForgotPasswordPage.tsx` | ForgotPasswordPage | yes / — / — / — |
| `src/modules/auth/pages/LoginMfaPage.tsx` | LoginMfaPage | yes / — / — / yes |
| `src/modules/auth/pages/LoginPage.tsx` | LoginPage, WorkspaceHint | yes / — / — / yes |
| `src/modules/auth/pages/RegisterPage.tsx` | RegisterPage | — / — / — / — |
| `src/modules/auth/pages/ResetPasswordPage.tsx` | ResetPasswordPage | yes / — / — / — |
| `src/modules/auth/pages/SecurityCenterPage.tsx` | ActionCard, SecurityCenterPage | yes / — / — / yes |
| `src/modules/auth/pages/SessionsPage.tsx` | SessionRow, SessionsPage | yes / — / — / yes |
| `src/modules/auth/pages/SsoLoginPage.tsx` | DiscoveryResult, SsoLoginPage | — / — / yes / yes |
| `src/modules/auth/pages/StepUpPage.tsx` | StepUpPage | yes / — / yes / — |
| `src/modules/auth/pages/VerifyEmailPage.tsx` | VerifyEmailPage | yes / — / — / — |
| `src/modules/billing/pages/CheckoutCancelPage.tsx` | CheckoutCancelPage | — / — / — / yes |
| `src/modules/billing/pages/CheckoutSuccessPage.tsx` | CheckoutSuccessPage | — / — / — / yes |
| `src/modules/dashboard/DashboardPage.tsx` | ServiceDetail, DashboardPage | — / — / — / yes |
| `src/modules/error-groups/pages/ErrorGroupDetailPage.tsx` | ErrorGroupDetailPage | yes / — / — / — |
| `src/modules/error-groups/pages/ErrorGroupsListPage.tsx` | ErrorGroupsListPage | yes / yes / yes / yes |
| `src/modules/organizations/pages/AcceptInviteLandingPage.tsx` | AcceptInviteLandingPage | yes / — / yes / yes |
| `src/modules/organizations/pages/CreateOrganizationPage.tsx` | Wordmark, WorkspaceUrl, OwnerLimitReached, CreateOrganizationPage | yes / — / yes / yes |
| `src/modules/settings/pages/SettingsGeneralPage.tsx` | SettingsGeneralPage | yes / — / — / yes |
| `src/pages/act/AlertEventDetailPage.tsx` | AlertEventDetailPage | yes / yes / — / yes |
| `src/pages/act/AlertEventsPage.tsx` | AlertEventsPage | yes / — / — / yes |
| `src/pages/act/AlertMetricsPage.tsx` | AlertMetricsPage | yes / — / — / yes |
| `src/pages/act/AlertOverviewPage.tsx` | StageCount, AlertOverviewPage | yes / — / — / yes |
| `src/pages/act/AlertRulesPage.tsx` | NotSet, MonoValue, AlertRulesPage | yes / — / — / yes |
| `src/pages/act/ChannelDetailPage.tsx` | ChannelDetailPage | yes / — / — / yes |
| `src/pages/act/ChannelsPage.tsx` | AlertTemplatesPage, PreviewBody | yes / — / yes / yes |
| `src/pages/act/DeadLettersPage.tsx` | DeadLettersPage | yes / — / — / yes |
| `src/pages/act/EscalationDetailPage.tsx` | DetailShell, EscalationDetailPage | yes / — / — / yes |
| `src/pages/act/EscalationsPage.tsx` | EscalationsPage | yes / — / — / yes |
| `src/pages/act/IncidentDetailPage.tsx` | TimelineRow, IncidentDetailPage | yes / — / yes / yes |
| `src/pages/act/IncidentsPage.tsx` | SortButton, IncidentsPage | yes / — / yes / yes |
| `src/pages/act/RoutingRulesPage.tsx` | RoutingRulesPage, TestResult | yes / — / — / yes |
| `src/pages/act/SilencesPage.tsx` | SilencesPage | yes / — / — / yes |
| `src/pages/admin/BillingPlansPage.tsx` | BillingPlansPage | yes / — / — / yes |
| `src/pages/ai/AiAssistantPage.tsx` | ExecutionProgress, Citations, TypingDots, MessageBubble, AiAssistantPage | yes / — / — / yes |
| `src/pages/ai/AiInvestigationsPage.tsx` | AiInvestigationsPage | yes / — / yes / yes |
| `src/pages/ai/AiKnowledgePage.tsx` | AiKnowledgePage | yes / — / yes / yes |
| `src/pages/ai/AiOverviewPage.tsx` | AiOverviewPage | yes / — / — / yes |
| `src/pages/ai/AiReportsPage.tsx` | AiReportsPage | yes / — / yes / yes |
| `src/pages/ai/AiSettingsPage.tsx` | AiSettingsPage | yes / — / yes / yes |
| `src/pages/ai/AiUsagePage.tsx` | AiUsagePage | yes / — / yes / yes |
| `src/pages/billing/BillingUsagePage.tsx` | UsageSkeleton, BillingUsagePage | yes / — / — / yes |
| `src/pages/billing/InvoiceDetailPage.tsx` | InvoiceDetailPage | yes / — / — / yes |
| `src/pages/billing/InvoicesPage.tsx` | InvoicesPage | yes / — / — / yes |
| `src/pages/billing/PaymentMethodsPage.tsx` | PaymentMethodsPage | yes / — / — / yes |
| `src/pages/billing/PlanPage.tsx` | EntitlementLine, PlanSkeleton, PlanPage | yes / — / — / yes |
| `src/pages/connections/ApiEndpointsPage.tsx` | ApiEndpointsPage | yes / — / yes / yes |
| `src/pages/connections/ConnectionHealthPage.tsx` | ConnectionHealthPage | yes / — / yes / yes |
| `src/pages/connections/ConnectionsOverview.tsx` | ConnectionsOverview | yes / — / yes / yes |
| `src/pages/connections/KeysTokensPage.tsx` | KeysTokensPage | yes / — / yes / yes |
| `src/pages/connections/PipelinePage.tsx` | PipelinePage | yes / — / yes / yes |
| `src/pages/connections/RateLimitsPage.tsx` | RateLimitsPage | yes / — / yes / yes |
| `src/pages/dashboards/board/kit.tsx` | Lamp, Tag, Flip, BoardPage, Verdict, Readouts, Panel, Segmented, Ledger, Meter, Trend, Facts, ModelNote, TimeChart, Columns, SplitBar, RankList, Timeline, BoardButton | — / — / — / yes |
| `src/pages/dashboards/BusinessMetrics.tsx` | TenantDetail, BusinessMetrics | — / — / — / yes |
| `src/pages/dashboards/CreateReportPage.tsx` | CreateReportPage | — / — / — / yes |
| `src/pages/dashboards/DashboardsOverview.tsx` | DashboardsOverview | — / — / — / yes |
| `src/pages/dashboards/ErrorTriage.tsx` | IssueDetail, ErrorTriage | — / — / — / yes |
| `src/pages/dashboards/ExecutiveCommandCenter.tsx` | SloDetail, ExecutiveCommandCenter | — / — / — / yes |
| `src/pages/dashboards/GeoAnalytics.tsx` | CountryDetail, GeoAnalytics | — / — / — / yes |
| `src/pages/dashboards/InfrastructureCost.tsx` | NodeDetail, InfrastructureCost | — / — / — / yes |
| `src/pages/dashboards/PerformanceDeepDive.tsx` | EndpointDetail, ServiceDetail, LatencyHeatmap, PerformanceDeepDive | — / — / — / yes |
| `src/pages/dashboards/RealtimeTraffic.tsx` | RouteDetail, RealtimeTraffic | — / — / — / yes |
| `src/pages/dashboards/ReleaseQuality.tsx` | ReleaseDetail, ReleaseQuality | — / — / — / yes |
| `src/pages/dashboards/ScheduledReportsPage.tsx` | ScheduledReportsPage | — / — / — / yes |
| `src/pages/dashboards/SecurityThreat.tsx` | SourceDetail, SecurityThreat | — / — / — / yes |
| `src/pages/dashboards/TracingDependencyMap.tsx` | Topology, EdgeDetail, TracingDependencyMap | — / — / — / yes |
| `src/pages/dashboards/widgets.tsx` | Gauge, Donut, BarList, MultiLineChart, AreaChart, DualAxisChart, StackedBars, Heatmap, Funnel, Banner, ChartCard, HeroBand, MiniSpark, ZoneLabel, StatTile | — / — / — / yes |
| `src/pages/dashboards/WorldChoropleth.tsx` | WorldChoropleth | — / — / — / yes |
| `src/pages/insights/AiOverviewPage.tsx` | AiOverviewPage | — / — / — / yes |
| `src/pages/insights/AnomaliesPage.tsx` | AnomaliesPage | yes / — / yes / yes |
| `src/pages/insights/CostUsagePage.tsx` | CostUsagePage | — / — / — / — |
| `src/pages/insights/PoliciesPage.tsx` | PoliciesPage | — / — / — / — |
| `src/pages/insights/ReleaseImpactPage.tsx` | ReleaseImpactPage | yes / — / yes / yes |
| `src/pages/insights/RootCausePage.tsx` | RootCausePage, Fact | yes / — / yes / yes |
| `src/pages/observe/components/detail-kit.tsx` | PairTable, RelatedPanel, RelatedRow, AiAnalysisBody, AiRerunButton, TagChips | — / yes / — / yes |
| `src/pages/observe/components/perf.tsx` | RuntimeNotReporting | — / yes / — / yes |
| `src/pages/observe/components/RelatedTab.tsx` | RelatedTab | yes / — / — / yes |
| `src/pages/observe/components/TimeSeriesChart.tsx` | TimeSeriesChart | — / — / — / yes |
| `src/pages/observe/CronDetailPage.tsx` | CronDetailPage | — / — / — / — |
| `src/pages/observe/CronsPage.tsx` | CronStatus, MonitorBoard, CronsPage | yes / yes / — / yes |
| `src/pages/observe/detail/detail-config.tsx` | (default/anonymous/re-export) | — / — / — / yes |
| `src/pages/observe/detail/detail-panels.tsx` | FieldList, CorrelationList, RelatedResources, AttributesPanels, AIInvestigationPanel | — / yes / yes / yes |
| `src/pages/observe/detail/ResourceDetailPage.tsx` | ProfileFunctions, CronExecution, ResourceDetailPage | yes / yes / — / yes |
| `src/pages/observe/error-detail/BreadcrumbsTimeline.tsx` | BreadcrumbsTimeline | — / yes / — / yes |
| `src/pages/observe/error-detail/ErrorDetailView.tsx` | ErrorDetailView | yes / — / — / yes |
| `src/pages/observe/error-detail/SectionNavigation.tsx` | SectionNavigation | — / — / — / — |
| `src/pages/observe/error-detail/sections.tsx` | OverviewSection, StackTraceSection, BreadcrumbsSection, HttpSection, ContextSection, MetadataSection, RelatedSection, TagsSection | — / — / — / yes |
| `src/pages/observe/error-detail/StackTraceViewer.tsx` | StackTraceViewer | — / yes / — / yes |
| `src/pages/observe/error-detail/StickyErrorHeader.tsx` | StickyErrorHeader | — / — / — / yes |
| `src/pages/observe/error-detail/SummaryCards.tsx` | SummaryCards | — / — / — / — |
| `src/pages/observe/error-detail/ui.tsx` | SectionShell, KeyValueGrid, EmptyInline | — / yes / — / — |
| `src/pages/observe/ErrorDetailPage.tsx` | ErrorDetailPage | — / — / — / — |
| `src/pages/observe/ErrorGroupsPage.tsx` | ErrorGroupsPage | yes / yes / — / yes |
| `src/pages/observe/EventDetailPage.tsx` | EventDetailPage | — / — / — / — |
| `src/pages/observe/EventLoopPage.tsx` | EventLoopPage | yes / yes / — / yes |
| `src/pages/observe/EventsExplorer.tsx` | EventsExplorer | yes / — / — / yes |
| `src/pages/observe/ExecutiveDashboard.tsx` | SignalIndex, ExecutiveDashboard | yes / yes / yes / yes |
| `src/pages/observe/GcMonitoringPage.tsx` | GcMonitoringPage | yes / yes / — / yes |
| `src/pages/observe/LatencyPage.tsx` | LatencyHistogramView, HttpStatusBreakdownCard, LatencyPage | yes / yes / — / yes |
| `src/pages/observe/LogDetailPage.tsx` | LogDetailPage | — / — / — / — |
| `src/pages/observe/LogsPage.tsx` | LogTime, LevelMark, LogsPage | yes / yes / — / yes |
| `src/pages/observe/MetricDetailPage.tsx` | MetricDetailPage | — / — / — / — |
| `src/pages/observe/MetricsPage.tsx` | Catalog, MetricsPage | yes / yes / — / yes |
| `src/pages/observe/ProfileDetailPage.tsx` | ProfileDetailPage | — / — / — / — |
| `src/pages/observe/ProfilingPage.tsx` | ProfileType, ProfilingPage | yes / yes / — / yes |
| `src/pages/observe/request-detail/RequestDetailView.tsx` | RequestDetailView | yes / — / — / yes |
| `src/pages/observe/request-detail/SectionNavigation.tsx` | SectionNavigation | — / — / — / — |
| `src/pages/observe/request-detail/sections.tsx` | OverviewSection, PairTable, HttpSection, PerformanceSection, ContextSection, MetadataSection, RelatedRow, RelatedSection, TagsSection | — / — / — / yes |
| `src/pages/observe/request-detail/StickyRequestHeader.tsx` | StickyRequestHeader | — / — / — / yes |
| `src/pages/observe/request-detail/SummaryCards.tsx` | SummaryCards | — / — / — / — |
| `src/pages/observe/request-detail/ui.tsx` | SectionShell, KeyValueGrid, EmptyInline | — / yes / — / — |
| `src/pages/observe/RequestDetailPage.tsx` | RequestDetailPage | — / — / — / — |
| `src/pages/observe/RequestsPage.tsx` | RequestsPage | yes / yes / — / yes |
| `src/pages/observe/RuntimeMetricsPage.tsx` | RuntimeMetricsPage | yes / — / — / yes |
| `src/pages/observe/ServiceHealthPage.tsx` | ServiceHealthPage | yes / — / yes / yes |
| `src/pages/observe/SpanDetailPage.tsx` | SpanDetailPage | — / — / — / — |
| `src/pages/observe/trace-detail/AIInvestigationSection.tsx` | AIInvestigationSection | — / — / — / yes |
| `src/pages/observe/trace-detail/CorrelatedSignalsSection.tsx` | CorrelatedSignalsSection | — / — / — / yes |
| `src/pages/observe/trace-detail/SectionNavigation.tsx` | SectionNavigation | — / — / — / — |
| `src/pages/observe/trace-detail/SpanDetailDrawer.tsx` | SpanDetailDrawer | — / — / — / yes |
| `src/pages/observe/trace-detail/SpanTreeWaterfall.tsx` | SpanTreeWaterfall | — / — / — / yes |
| `src/pages/observe/trace-detail/StickyTraceHeader.tsx` | StickyTraceHeader | — / — / — / yes |
| `src/pages/observe/trace-detail/SummaryCards.tsx` | SummaryCards | — / — / — / yes |
| `src/pages/observe/trace-detail/TraceDetailView.tsx` | TraceDetailView | yes / — / — / yes |
| `src/pages/observe/trace-detail/ui.tsx` | SectionShell, KeyValueGrid, EmptyInline | — / yes / — / — |
| `src/pages/observe/TraceDetailPage.tsx` | TraceDetailPage | — / — / — / — |
| `src/pages/observe/TracesPage.tsx` | RootStatus, SpanCount, TracesPage | yes / yes / — / yes |
| `src/pages/services/ServiceCatalogPage.tsx` | ServiceCatalogPage | yes / yes / — / yes |
| `src/pages/services/ServiceDependenciesPage.tsx` | ServiceDependenciesPage | — / — / — / yes |
| `src/pages/services/ServiceSlosPage.tsx` | ServiceSlosPage | — / — / — / yes |
| `src/pages/settings/components/IntegrationAudit.tsx` | IntegrationAudit | yes / — / — / yes |
| `src/pages/settings/components/IntegrationDeliveries.tsx` | IntegrationDeliveries | yes / — / — / yes |
| `src/pages/settings/components/IntegrationRoutes.tsx` | ConditionSummary, IntegrationRoutes | yes / — / — / yes |
| `src/pages/settings/DataRetentionPage.tsx` | DataRetentionPage | yes / — / yes / yes |
| `src/pages/settings/IntegrationDetailPage.tsx` | ConfigValue, IntegrationDetailPage | yes / — / — / yes |
| `src/pages/settings/IntegrationsAuditPage.tsx` | LogSkeleton, MonoCell, IntegrationsAuditPage | yes / — / — / yes |
| `src/pages/settings/IntegrationsPage.tsx` | ConnectorTile, CardGrid, GridSkeleton, ConnectorCardShell, ConnectedConnectorCard, CatalogConnectorCard, IntegrationsPage | yes / — / — / yes |
| `src/pages/settings/SlackErrorPage.tsx` | SlackErrorPage | — / — / — / yes |
| `src/pages/settings/SlackSuccessPage.tsx` | ResultShell, SlackSuccessPage | yes / — / — / yes |
| `src/pages/settings/WebhookDetailPage.tsx` | WebhookDetailPage | — / — / — / — |
| `src/pages/settings/WebhooksPage.tsx` | WebhooksPage | — / — / — / — |
| `src/pages/team/AuditLogsPage.tsx` | AuditLogsPage | yes / — / yes / yes |
| `src/pages/team/CompliancePage.tsx` | StatePill, CompliancePage | — / — / — / yes |
| `src/pages/team/DomainsPage.tsx` | DetailsLoading, DnsCheckStatus, MenuItemLabel, DomainsPage | yes / — / yes / yes |
| `src/pages/team/InvitationsPage.tsx` | InvitationsPage | yes / — / — / yes |
| `src/pages/team/MemberDetailPage.tsx` | MemberDetailPage | yes / — / yes / yes |
| `src/pages/team/MembersPage.tsx` | MembersPage | yes / — / — / yes |
| `src/pages/team/OrgOverviewPage.tsx` | OrgOverviewPage | yes / — / — / yes |
| `src/pages/team/OrgProfilePage.tsx` | OrgProfilePage | yes / — / yes / yes |
| `src/pages/team/OrgSettingsPage.tsx` | OrgSettingsPage | yes / — / yes / yes |
| `src/pages/team/RolesPermissionsPage.tsx` | RoleCard, PermissionTile, RolesPermissionsPage | — / — / — / yes |
| `src/pages/team/ScimPage.tsx` | ScopeTile, ScimProvisioningPage, ScimPage | yes / — / yes / yes |
| `src/pages/team/SdkConfigPage.tsx` | SdkConfigPage | yes / — / — / yes |
| `src/pages/team/SecurityEventsPage.tsx` | EventDetail, SecurityEventsPage | yes / — / yes / yes |
| `src/pages/team/SsoPage.tsx` | EndpointField, SsoPage | yes / — / yes / yes |
| `src/pages/team/TeamPage.tsx` | MemberAvatar, TeamPage | yes / — / yes / yes |
| `src/pages/workspaces/AlertDeliveryLogsPage.tsx` | AlertDeliveryLogsPage | yes / — / — / yes |
| `src/pages/workspaces/AlertRouteWizardPage.tsx` | AlertRouteWizardPage | yes / — / yes / yes |
| `src/pages/workspaces/CreateProjectWizardPage.tsx` | CreateProjectWizardPage | — / — / — / — |
| `src/pages/workspaces/DeadLetterQueuePage.tsx` | DeadLetterQueuePage | yes / — / — / yes |
| `src/pages/workspaces/MemberAlertPreferencesPage.tsx` | MemberAlertPreferencesPage | yes / — / yes / yes |
| `src/pages/workspaces/ProjectActivityPage.tsx` | ActivityRow, ProjectActivityPage | yes / — / — / yes |
| `src/pages/workspaces/ProjectAlertChannelsPage.tsx` | ChannelDestination, PreferenceCell, ChannelFields, ProjectAlertChannelsPage | yes / — / — / yes |
| `src/pages/workspaces/ProjectAlertRoutesPage.tsx` | DestinationValue, ProjectAlertRoutesPage | yes / — / yes / yes |
| `src/pages/workspaces/ProjectAlertsPage.tsx` | ProjectAlertsPage | yes / — / — / yes |
| `src/pages/workspaces/ProjectAnalyticsCharts.tsx` | VolumeChart, HeatmapGrid | — / — / — / yes |
| `src/pages/workspaces/ProjectAnalyticsPage.tsx` | PanelError, ProjectAnalyticsPage | yes / — / yes / yes |
| `src/pages/workspaces/ProjectApiKeysPage.tsx` | MenuItemText, CopyIconButton, KeyUsageDrawer, ProjectApiKeysPage, ProjectApiKeysContent | yes / yes / yes / yes |
| `src/pages/workspaces/ProjectConnectorsPage.tsx` | CheckboxGroup, SubscriptionFields, ProjectConnectorsPage | yes / — / — / yes |
| `src/pages/workspaces/ProjectEnvironmentsPage.tsx` | EnvironmentFields, MenuItemText, EnvironmentRow, ProjectEnvironmentsPage | yes / — / yes / yes |
| `src/pages/workspaces/ProjectMembersPage.tsx` | ProjectMembersPage | yes / — / — / yes |
| `src/pages/workspaces/ProjectOverviewPage.tsx` | HourlyBars, Breakdown, OnOff, ProjectOverviewPage | yes / yes / — / yes |
| `src/pages/workspaces/ProjectSettingsPage.tsx` | SaveButton, ProjectSettingsPage | yes / — / yes / yes |
| `src/pages/workspaces/ProjectShellPage.tsx` | ProjectShellPage | yes / — / — / yes |
| `src/pages/workspaces/ProjectsPage.tsx` | ProjectsPage | yes / — / — / yes |
| `src/pages/workspaces/ProjectThresholdsPage.tsx` | ProjectThresholdsPage | yes / — / — / yes |
| `src/pages/workspaces/ProjectUsagePage.tsx` | ProjectUsagePage | yes / yes / yes / yes |
| `src/pages/workspaces/ProjectUuidRedirect.tsx` | ProjectUuidRedirect | yes / — / — / — |
| `src/pages/workspaces/RemoteConfig/components/AuditLogPanel.tsx` | AuditLogPanel | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/components/ConfigNav.tsx` | ConfigNav | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/components/DependencyGraphModal.tsx` | DependencyGraphModal | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/components/DraftStateBanner.tsx` | DraftStateBanner | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/components/HelpSystem.tsx` | DefinitionDisclosure, SectionBanner, FieldTooltip, MicroCopy, AbstractIcon | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/components/InheritanceVisualizer.tsx` | InheritanceVisualizer | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/components/NumberField.tsx` | NumberField | — / — / yes / yes |
| `src/pages/workspaces/RemoteConfig/components/PublishDrawer.tsx` | PublishDrawer | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/components/RemoteConfigEmptyState.tsx` | RemoteConfigEmptyState | — / yes / — / — |
| `src/pages/workspaces/RemoteConfig/components/RemoteConfigErrorState.tsx` | RemoteConfigErrorState | — / — / yes / — |
| `src/pages/workspaces/RemoteConfig/components/RemoteConfigHeader.tsx` | RemoteConfigHeader | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/components/RemoteConfigNav.tsx` | RemoteConfigNav | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/components/RemoteConfigOverview.tsx` | RemoteConfigOverview | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/components/RemoteConfigSkeleton.tsx` | (default/anonymous/re-export) | yes / — / — / — |
| `src/pages/workspaces/RemoteConfig/components/RolloutStrategyPanel.tsx` | RolloutStrategyPanel | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/components/SdkTelemetryPanel.tsx` | SdkTelemetryPanel | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/RemoteConfigPanel.tsx` | RemoteConfigPanel | — / — / — / — |
| `src/pages/workspaces/RemoteConfig/tabs/FeaturesTab.tsx` | FeatureRow, FeaturesTab | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/tabs/InstrumentationTab.tsx` | InstrumentationTab | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/tabs/KillswitchesTab.tsx` | KillswitchesTab | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/tabs/LimitsTab.tsx` | LimitsTab | — / — / yes / yes |
| `src/pages/workspaces/RemoteConfig/tabs/PrivacyTab.tsx` | SwitchRow, PatternListEditor, PrivacyTab | — / — / — / yes |
| `src/pages/workspaces/RemoteConfig/tabs/SamplingTab.tsx` | RateControl, SignalRow, SamplingTab | — / — / yes / yes |
| `src/pages/workspaces/RemoteConfig/tabs/TransportTab.tsx` | CellNumber, SelectField, SwitchRow, TransportTab | — / — / — / yes |
| `src/pages/workspaces/RemoteConfigPage.tsx` | VersionsTab, ResolveTab, RemoteConfigPageContent, RemoteConfigPage | yes / yes / yes / yes |
| `src/shared/components/error-boundary/ErrorPreviewPage.tsx` | CrashingComponent, ErrorPreviewPage | — / — / yes / yes |
| `src/shared/components/NotFoundPage.tsx` | NotFoundPage | — / — / — / yes |

L = loading reference; E = empty reference; X = error reference; T = theme token/hook reference.

## Route declarations

Nested path literals are joined within each route file. Public/protected array spreads attach under the root `/`; index routes share their parent URL. Redirects and compatibility aliases are retained. This is a declaration inventory, not a count of distinct working screens.

| Path | Element | Source |
|---|---|---|
| `/:orgSlug` | `<OrgRouteGuard />` | `src/app/router/protected-routes.tsx:225` |
| `/:orgSlug (index)` | `<Navigate to="dashboard" replace />` | `src/app/router/protected-routes.tsx:229` |
| `/:orgSlug/dashboard` | `<AnimatedRoute><DashboardPage /></AnimatedRoute>` | `src/app/router/protected-routes.tsx:230` |
| `/:orgSlug/dashboards` | `<LazyModuleLayout />` | `src/app/router/protected-routes.tsx:232` |
| `/:orgSlug/dashboards (index)` | `<DashboardsOverview />` | `src/app/router/protected-routes.tsx:236` |
| `/:orgSlug/dashboards/overview` | `<DashboardsOverview />` | `src/app/router/protected-routes.tsx:237` |
| `/:orgSlug/dashboards/executive` | `<ExecutiveCommandCenter />` | `src/app/router/protected-routes.tsx:238` |
| `/:orgSlug/dashboards/performance` | `<PerformanceDeepDive />` | `src/app/router/protected-routes.tsx:239` |
| `/:orgSlug/dashboards/errors` | `<ErrorTriage />` | `src/app/router/protected-routes.tsx:240` |
| `/:orgSlug/dashboards/geo` | `<GeoAnalytics />` | `src/app/router/protected-routes.tsx:241` |
| `/:orgSlug/dashboards/realtime` | `<RealtimeTraffic />` | `src/app/router/protected-routes.tsx:242` |
| `/:orgSlug/dashboards/tracing` | `<TracingDependencyMap />` | `src/app/router/protected-routes.tsx:243` |
| `/:orgSlug/dashboards/infrastructure` | `<InfrastructureCost />` | `src/app/router/protected-routes.tsx:244` |
| `/:orgSlug/dashboards/security` | `<SecurityThreat />` | `src/app/router/protected-routes.tsx:245` |
| `/:orgSlug/dashboards/releases` | `<ReleaseQuality />` | `src/app/router/protected-routes.tsx:246` |
| `/:orgSlug/dashboards/business` | `<BusinessMetrics />` | `src/app/router/protected-routes.tsx:247` |
| `/:orgSlug/dashboards/reports` | `<ScheduledReportsPage />` | `src/app/router/protected-routes.tsx:248` |
| `/:orgSlug/dashboards/reports/new` | `<CreateReportPage />` | `src/app/router/protected-routes.tsx:249` |
| `/:orgSlug/observability` | `<LazyModuleLayout />` | `src/app/router/protected-routes.tsx:253` |
| `/:orgSlug/observability (index)` | `<ExecutiveDashboard />` | `src/app/router/protected-routes.tsx:257` |
| `/:orgSlug/observability/requests` | `<RequestsPage />` | `src/app/router/protected-routes.tsx:258` |
| `/:orgSlug/observability/requests/:requestId` | `<RequestDetailPage />` | `src/app/router/protected-routes.tsx:259` |
| `/:orgSlug/observability/errors` | `<ErrorGroupsPage />` | `src/app/router/protected-routes.tsx:261` |
| `/:orgSlug/observability/errors/:fingerprint` | `<ErrorDetailPage />` | `src/app/router/protected-routes.tsx:262` |
| `/:orgSlug/observability/errors/:fingerprint/occurrences/:eventId` | `<ErrorDetailPage />` | `src/app/router/protected-routes.tsx:263` |
| `/:orgSlug/observability/error-groups` | `<ErrorGroupsListPage />` | `src/app/router/protected-routes.tsx:264` |
| `/:orgSlug/observability/error-groups/:groupId` | `<ErrorGroupDetailPage />` | `src/app/router/protected-routes.tsx:265` |
| `/:orgSlug/observability/latency` | `<LatencyPage />` | `src/app/router/protected-routes.tsx:266` |
| `/:orgSlug/observability/traces` | `<TracesPage />` | `src/app/router/protected-routes.tsx:267` |
| `/:orgSlug/observability/traces/:traceId` | `<TraceDetailPage />` | `src/app/router/protected-routes.tsx:268` |
| `/:orgSlug/observability/traces/:traceId/spans/:spanId` | `<SpanDetailPage />` | `src/app/router/protected-routes.tsx:269` |
| `/:orgSlug/observability/logs` | `<LogsPage />` | `src/app/router/protected-routes.tsx:270` |
| `/:orgSlug/observability/logs/:eventId` | `<LogDetailPage />` | `src/app/router/protected-routes.tsx:271` |
| `/:orgSlug/observability/metrics` | `<MetricsPage />` | `src/app/router/protected-routes.tsx:272` |
| `/:orgSlug/observability/metrics/:metricId` | `<MetricDetailPage />` | `src/app/router/protected-routes.tsx:273` |
| `/:orgSlug/observability/profiling` | `<ProfilingPage />` | `src/app/router/protected-routes.tsx:274` |
| `/:orgSlug/observability/profiling/:profileId` | `<ProfileDetailPage />` | `src/app/router/protected-routes.tsx:275` |
| `/:orgSlug/observability/crons` | `<CronsPage />` | `src/app/router/protected-routes.tsx:276` |
| `/:orgSlug/observability/crons/:checkinId` | `<CronDetailPage />` | `src/app/router/protected-routes.tsx:277` |
| `/:orgSlug/observability/runtime-metrics` | `<RuntimeMetricsPage />` | `src/app/router/protected-routes.tsx:278` |
| `/:orgSlug/observability/event-loop` | `<EventLoopPage />` | `src/app/router/protected-routes.tsx:279` |
| `/:orgSlug/observability/gc-monitoring` | `<GcMonitoringPage />` | `src/app/router/protected-routes.tsx:280` |
| `/:orgSlug/services` | `<LazyModuleLayout />` | `src/app/router/protected-routes.tsx:284` |
| `/:orgSlug/services (index)` | `<ServiceCatalogPage />` | `src/app/router/protected-routes.tsx:288` |
| `/:orgSlug/services/dependencies` | `<ServiceDependenciesPage />` | `src/app/router/protected-routes.tsx:289` |
| `/:orgSlug/services/slos` | `<ServiceSlosPage />` | `src/app/router/protected-routes.tsx:290` |
| `/:orgSlug/projects` | `(layout children)` | `src/app/router/protected-routes.tsx:294` |
| `/:orgSlug/projects (index)` | `<ProjectsPage />` | `src/app/router/protected-routes.tsx:300` |
| `/:orgSlug/projects/new` | `<CreateProjectWizardPage />` | `src/app/router/protected-routes.tsx:301` |
| `/:orgSlug/projects/:projectId/*` | `<ProjectUuidRedirect />` | `src/app/router/protected-routes.tsx:304` |
| `/:orgSlug/p/:projectPublicId` | `<ProjectShellPage />` | `src/app/router/protected-routes.tsx:308` |
| `/:orgSlug/p/:projectPublicId (index)` | `<Navigate to="overview" replace />` | `src/app/router/protected-routes.tsx:312` |
| `/:orgSlug/p/:projectPublicId/overview` | `<ProjectOverviewPage />` | `src/app/router/protected-routes.tsx:315` |
| `/:orgSlug/p/:projectPublicId/analytics` | `<ProjectAnalyticsPage />` | `src/app/router/protected-routes.tsx:316` |
| `/:orgSlug/p/:projectPublicId/usage` | `<ProjectUsagePage />` | `src/app/router/protected-routes.tsx:317` |
| `/:orgSlug/p/:projectPublicId/activity` | `<ProjectActivityPage />` | `src/app/router/protected-routes.tsx:318` |
| `/:orgSlug/p/:projectPublicId/environments` | `<ProjectEnvironmentsPage />` | `src/app/router/protected-routes.tsx:321` |
| `/:orgSlug/p/:projectPublicId/api-keys` | `<ProjectApiKeysPage />` | `src/app/router/protected-routes.tsx:322` |
| `/:orgSlug/p/:projectPublicId/remote-config` | `<RemoteConfigPage />` | `src/app/router/protected-routes.tsx:323` |
| `/:orgSlug/p/:projectPublicId/alerts` | `<ProjectAlertsPage />` | `src/app/router/protected-routes.tsx:326` |
| `/:orgSlug/p/:projectPublicId/alert-rules` | `<ProjectThresholdsPage />` | `src/app/router/protected-routes.tsx:327` |
| `/:orgSlug/p/:projectPublicId/alert-channels` | `<ProjectAlertChannelsPage />` | `src/app/router/protected-routes.tsx:328` |
| `/:orgSlug/p/:projectPublicId/routes` | `<ProjectAlertRoutesPage />` | `src/app/router/protected-routes.tsx:329` |
| `/:orgSlug/p/:projectPublicId/routes/:routeId` | `<AlertRouteWizardPage />` | `src/app/router/protected-routes.tsx:330` |
| `/:orgSlug/p/:projectPublicId/connectors` | `<ProjectConnectorsPage />` | `src/app/router/protected-routes.tsx:331` |
| `/:orgSlug/p/:projectPublicId/deliveries` | `<AlertDeliveryLogsPage />` | `src/app/router/protected-routes.tsx:332` |
| `/:orgSlug/p/:projectPublicId/dlq` | `<DeadLetterQueuePage />` | `src/app/router/protected-routes.tsx:333` |
| `/:orgSlug/p/:projectPublicId/preferences` | `<MemberAlertPreferencesPage />` | `src/app/router/protected-routes.tsx:334` |
| `/:orgSlug/p/:projectPublicId/members` | `<ProjectMembersPage />` | `src/app/router/protected-routes.tsx:337` |
| `/:orgSlug/p/:projectPublicId/settings` | `<Navigate to="general" replace />` | `src/app/router/protected-routes.tsx:340` |
| `/:orgSlug/p/:projectPublicId/settings/general` | `<ProjectSettingsPage />` | `src/app/router/protected-routes.tsx:341` |
| `/:orgSlug/p/:projectPublicId/alert-thresholds` | `<Navigate to="../alert-rules" replace />` | `src/app/router/protected-routes.tsx:344` |
| `/:orgSlug/p/:projectPublicId/thresholds` | `<Navigate to="../alert-rules" replace />` | `src/app/router/protected-routes.tsx:345` |
| `/:orgSlug/p/:projectPublicId/channels` | `<Navigate to="../alert-channels" replace />` | `src/app/router/protected-routes.tsx:346` |
| `/:orgSlug/alerts` | `<LazyModuleLayout />` | `src/app/router/protected-routes.tsx:350` |
| `/:orgSlug/alerts (index)` | `<IncidentsPage />` | `src/app/router/protected-routes.tsx:354` |
| `/:orgSlug/alerts/overview` | `<AlertOverviewPage />` | `src/app/router/protected-routes.tsx:355` |
| `/:orgSlug/alerts/incidents` | `<IncidentsPage />` | `src/app/router/protected-routes.tsx:357` |
| `/:orgSlug/alerts/incidents/:incidentId` | `<IncidentDetailPage />` | `src/app/router/protected-routes.tsx:358` |
| `/:orgSlug/alerts/events` | `<AlertEventsPage />` | `src/app/router/protected-routes.tsx:361` |
| `/:orgSlug/alerts/events/:eventId` | `<AlertEventDetailPage />` | `src/app/router/protected-routes.tsx:362` |
| `/:orgSlug/alerts/rules` | `<AlertRulesPage />` | `src/app/router/protected-routes.tsx:363` |
| `/:orgSlug/alerts/policies` | `<Navigate to="../rules" replace />` | `src/app/router/protected-routes.tsx:364` |
| `/:orgSlug/alerts/policies/:policyId` | `<AlertPolicyRedirect />` | `src/app/router/protected-routes.tsx:365` |
| `/:orgSlug/alerts/escalations` | `<EscalationsPage />` | `src/app/router/protected-routes.tsx:366` |
| `/:orgSlug/alerts/escalations/:policyId` | `<EscalationDetailPage />` | `src/app/router/protected-routes.tsx:367` |
| `/:orgSlug/alerts/templates` | `<AlertTemplatesPage />` | `src/app/router/protected-routes.tsx:368` |
| `/:orgSlug/alerts/silences` | `<SilencesPage />` | `src/app/router/protected-routes.tsx:369` |
| `/:orgSlug/alerts/routing` | `<RoutingRulesPage />` | `src/app/router/protected-routes.tsx:370` |
| `/:orgSlug/alerts/metrics` | `<AlertMetricsPage />` | `src/app/router/protected-routes.tsx:371` |
| `/:orgSlug/alerts/dead-letters` | `<AlertDeadLettersPage />` | `src/app/router/protected-routes.tsx:372` |
| `/:orgSlug/alerts/channels` | `<Navigate to="../templates" replace />` | `src/app/router/protected-routes.tsx:373` |
| `/:orgSlug/alerts/channels/:channelId` | `<Navigate to="../templates" replace />` | `src/app/router/protected-routes.tsx:374` |
| `/:orgSlug/alerts/:incidentId` | `<IncidentDetailPage />` | `src/app/router/protected-routes.tsx:375` |
| `/:orgSlug/ingestion` | `<LazyModuleLayout />` | `src/app/router/protected-routes.tsx:379` |
| `/:orgSlug/ingestion (index)` | `<ConnectionsOverview />` | `src/app/router/protected-routes.tsx:383` |
| `/:orgSlug/ingestion/endpoints` | `<ApiEndpointsPage />` | `src/app/router/protected-routes.tsx:384` |
| `/:orgSlug/ingestion/health` | `<ConnectionHealthPage />` | `src/app/router/protected-routes.tsx:385` |
| `/:orgSlug/ingestion/keys` | `<KeysTokensPage />` | `src/app/router/protected-routes.tsx:386` |
| `/:orgSlug/ingestion/replay` | `<PipelinePage />` | `src/app/router/protected-routes.tsx:387` |
| `/:orgSlug/ingestion/rate-limits` | `<RateLimitsPage />` | `src/app/router/protected-routes.tsx:388` |
| `/:orgSlug/ai` | `<LazyModuleLayout />` | `src/app/router/protected-routes.tsx:392` |
| `/:orgSlug/ai (index)` | `<AiOverviewPage />` | `src/app/router/protected-routes.tsx:396` |
| `/:orgSlug/ai/assistant` | `<AiAssistantPage />` | `src/app/router/protected-routes.tsx:397` |
| `/:orgSlug/ai/investigations` | `<AiInvestigationsPage />` | `src/app/router/protected-routes.tsx:398` |
| `/:orgSlug/ai/reports` | `<AiReportsPage />` | `src/app/router/protected-routes.tsx:399` |
| `/:orgSlug/ai/usage` | `<AiUsagePage />` | `src/app/router/protected-routes.tsx:400` |
| `/:orgSlug/ai/knowledge` | `<AiKnowledgePage />` | `src/app/router/protected-routes.tsx:401` |
| `/:orgSlug/ai/settings` | `<AiSettingsPage />` | `src/app/router/protected-routes.tsx:402` |
| `/:orgSlug/admin` | `<LazyModuleLayout />` | `src/app/router/protected-routes.tsx:406` |
| `/:orgSlug/admin (index)` | `<OrgProfilePage />` | `src/app/router/protected-routes.tsx:410` |
| `/:orgSlug/admin/settings` | `<OrgSettingsPage />` | `src/app/router/protected-routes.tsx:411` |
| `/:orgSlug/admin/domains` | `<DomainsPage />` | `src/app/router/protected-routes.tsx:412` |
| `/:orgSlug/admin/team` | `<TeamPage />` | `src/app/router/protected-routes.tsx:413` |
| `/:orgSlug/admin/teams` | `<Navigate to="team" replace />` | `src/app/router/protected-routes.tsx:414` |
| `/:orgSlug/admin/members` | `<Navigate to="team" replace />` | `src/app/router/protected-routes.tsx:415` |
| `/:orgSlug/admin/members/:userId` | `<MemberDetailPage />` | `src/app/router/protected-routes.tsx:416` |
| `/:orgSlug/admin/invitations` | `<Navigate to="team" replace />` | `src/app/router/protected-routes.tsx:417` |
| `/:orgSlug/admin/sso` | `<SsoPage />` | `src/app/router/protected-routes.tsx:418` |
| `/:orgSlug/admin/scim` | `<ScimPage />` | `src/app/router/protected-routes.tsx:419` |
| `/:orgSlug/admin/roles` | `<RolesPermissionsPage />` | `src/app/router/protected-routes.tsx:420` |
| `/:orgSlug/admin/security-events` | `<SecurityEventsPage />` | `src/app/router/protected-routes.tsx:421` |
| `/:orgSlug/admin/audit-logs` | `<AuditLogsPage />` | `src/app/router/protected-routes.tsx:422` |
| `/:orgSlug/admin/sdk-config` | `<SdkConfigPage />` | `src/app/router/protected-routes.tsx:423` |
| `/:orgSlug/admin/compliance` | `<CompliancePage />` | `src/app/router/protected-routes.tsx:424` |
| `/:orgSlug/super-admin` | `<LazyModuleLayout />` | `src/app/router/protected-routes.tsx:428` |
| `/:orgSlug/super-admin/billing` | `<BillingPlansPage />` | `src/app/router/protected-routes.tsx:432` |
| `/:orgSlug/billing` | `<LazyModuleLayout />` | `src/app/router/protected-routes.tsx:436` |
| `/:orgSlug/billing (index)` | `<PlanPage />` | `src/app/router/protected-routes.tsx:440` |
| `/:orgSlug/billing/usage` | `<BillingUsagePage />` | `src/app/router/protected-routes.tsx:441` |
| `/:orgSlug/billing/invoices` | `<InvoicesPage />` | `src/app/router/protected-routes.tsx:442` |
| `/:orgSlug/billing/invoices/:invoiceId` | `<InvoiceDetailPage />` | `src/app/router/protected-routes.tsx:443` |
| `/:orgSlug/billing/payment-methods` | `<PaymentMethodsPage />` | `src/app/router/protected-routes.tsx:444` |
| `/:orgSlug/connectors` | `<LazyModuleLayout />` | `src/app/router/protected-routes.tsx:448` |
| `/:orgSlug/connectors/webhooks` | `<WebhooksPage />` | `src/app/router/protected-routes.tsx:452` |
| `/:orgSlug/connectors/webhooks/:webhookId` | `<WebhookDetailPage />` | `src/app/router/protected-routes.tsx:453` |
| `/:orgSlug/connectors/integrations` | `<IntegrationsPage />` | `src/app/router/protected-routes.tsx:454` |
| `/:orgSlug/connectors/integrations/slack/success` | `<SlackSuccessPage />` | `src/app/router/protected-routes.tsx:455` |
| `/:orgSlug/connectors/integrations/slack/error` | `<SlackErrorPage />` | `src/app/router/protected-routes.tsx:456` |
| `/:orgSlug/connectors/integrations/:integrationId` | `<IntegrationDetailPage />` | `src/app/router/protected-routes.tsx:457` |
| `/:orgSlug/connectors/audit` | `<IntegrationsAuditPage />` | `src/app/router/protected-routes.tsx:458` |
| `/:orgSlug/developer` | `<LazyModuleLayout />` | `src/app/router/protected-routes.tsx:462` |
| `/:orgSlug/developer/data-retention` | `<DataRetentionPage />` | `src/app/router/protected-routes.tsx:466` |
| `/:orgSlug/developer/custom-settings` | `<SdkConfigPage />` | `src/app/router/protected-routes.tsx:467` |
| `/:orgSlug/settings` | `<LazySettingsLayout />` | `src/app/router/protected-routes.tsx:471` |
| `/:orgSlug/settings (index)` | `<Navigate to="../account/overview" replace />` | `src/app/router/protected-routes.tsx:475` |
| `/:orgSlug/settings/profile` | `<Navigate to="../account/profile" replace />` | `src/app/router/protected-routes.tsx:476` |
| `/:orgSlug/settings/password` | `<Navigate to="../account/security/password" replace />` | `src/app/router/protected-routes.tsx:477` |
| `/:orgSlug/settings/mfa` | `<Navigate to="../account/security/mfa" replace />` | `src/app/router/protected-routes.tsx:478` |
| `/:orgSlug/settings/sessions` | `<Navigate to="../account/activity/active-sessions" replace />` | `src/app/router/protected-routes.tsx:479` |
| `/:orgSlug/settings/backup-codes` | `<Navigate to="../account/security/recovery-codes" replace />` | `src/app/router/protected-routes.tsx:480` |
| `/:orgSlug/settings/trusted-devices` | `<Navigate to="../account/activity/active-sessions" replace />` | `src/app/router/protected-routes.tsx:481` |
| `/:orgSlug/settings/linked-accounts` | `<Navigate to="../account/connected/linked-accounts" replace />` | `src/app/router/protected-routes.tsx:482` |
| `/:orgSlug/settings/email-verification` | `<Navigate to="../account/profile" replace />` | `src/app/router/protected-routes.tsx:483` |
| `/:orgSlug/settings/authentication-policy` | `<EffectiveAuthPolicyPage />` | `src/app/router/protected-routes.tsx:484` |
| `/:orgSlug/settings/mfa-recovery` | `<MfaRecoveryPanel />` | `src/app/router/protected-routes.tsx:485` |
| `/:orgSlug/settings/privacy` | `<PrivacyAndDeletionPanel />` | `src/app/router/protected-routes.tsx:486` |
| `/:orgSlug/settings/personal-logs` | `<Navigate to="../account/activity/login-history" replace />` | `src/app/router/protected-routes.tsx:487` |
| `/:orgSlug/settings/security` | `<Navigate to="../account/overview" replace />` | `src/app/router/protected-routes.tsx:488` |
| `/:orgSlug/account` | `<LazySettingsLayout />` | `src/app/router/protected-routes.tsx:492` |
| `/:orgSlug/account (index)` | `<Navigate to="overview" replace />` | `src/app/router/protected-routes.tsx:496` |
| `/:orgSlug/account/overview` | `<AccountOverviewPanel />` | `src/app/router/protected-routes.tsx:497` |
| `/:orgSlug/account/profile` | `<PersonalDetailsPanel />` | `src/app/router/protected-routes.tsx:498` |
| `/:orgSlug/account/email` | `<Navigate to="profile" replace />` | `src/app/router/protected-routes.tsx:499` |
| `/:orgSlug/account/security/password` | `<ChangePasswordPanel />` | `src/app/router/protected-routes.tsx:500` |
| `/:orgSlug/account/security/mfa` | `<MfaSecurityPanel />` | `src/app/router/protected-routes.tsx:501` |
| `/:orgSlug/account/security/passkeys` | `<PasskeysPanel />` | `src/app/router/protected-routes.tsx:502` |
| `/:orgSlug/account/security/recovery-codes` | `<BackupCodesPanel />` | `src/app/router/protected-routes.tsx:503` |
| `/:orgSlug/account/activity/active-sessions` | `<ActiveSessionsPanel />` | `src/app/router/protected-routes.tsx:504` |
| `/:orgSlug/account/activity/login-history` | `<AuditLogsPanel />` | `src/app/router/protected-routes.tsx:505` |
| `/:orgSlug/account/connected/linked-accounts` | `<LinkedAccountsPanel />` | `src/app/router/protected-routes.tsx:506` |
| `/ (index)` | `<OrgScopedRedirect target="dashboard" />` | `src/app/router/protected-routes.tsx:513` |
| `/dashboard` | `<OrgScopedRedirect target="dashboard" />` | `src/app/router/protected-routes.tsx:514` |
| `/dashboards/*` | `<OrgScopedRedirect wildcard />` | `src/app/router/protected-routes.tsx:515` |
| `/observability/*` | `<OrgScopedRedirect wildcard />` | `src/app/router/protected-routes.tsx:516` |
| `/services/*` | `<OrgScopedRedirect wildcard />` | `src/app/router/protected-routes.tsx:517` |
| `/projects` | `<OrgScopedRedirect target="projects" />` | `src/app/router/protected-routes.tsx:518` |
| `/projects/new` | `<OrgScopedRedirect target="projects/new" />` | `src/app/router/protected-routes.tsx:519` |
| `/projects/:projectId/*` | `<ProjectUuidRedirect />` | `src/app/router/protected-routes.tsx:520` |
| `/alerts/*` | `<OrgScopedRedirect wildcard />` | `src/app/router/protected-routes.tsx:521` |
| `/ingestion/*` | `<OrgScopedRedirect wildcard />` | `src/app/router/protected-routes.tsx:522` |
| `/ai/*` | `<OrgScopedRedirect wildcard />` | `src/app/router/protected-routes.tsx:523` |
| `/admin/*` | `<OrgScopedRedirect wildcard />` | `src/app/router/protected-routes.tsx:524` |
| `/billing/*` | `<OrgScopedRedirect wildcard />` | `src/app/router/protected-routes.tsx:525` |
| `/connectors/*` | `<OrgScopedRedirect wildcard />` | `src/app/router/protected-routes.tsx:526` |
| `/developer/*` | `<OrgScopedRedirect wildcard />` | `src/app/router/protected-routes.tsx:527` |
| `/settings/*` | `<OrgScopedRedirect wildcard />` | `src/app/router/protected-routes.tsx:528` |
| `/account/*` | `<OrgScopedRedirect wildcard />` | `src/app/router/protected-routes.tsx:529` |
| `/auth/security` | `<AnimatedRoute><SecurityCenterPage /></AnimatedRoute>` | `src/app/router/protected-routes.tsx:531` |
| `/auth/sessions` | `<AnimatedRoute><SessionsPage /></AnimatedRoute>` | `src/app/router/protected-routes.tsx:532` |
| `/auth/step-up` | `<AnimatedRoute><StepUpPage /></AnimatedRoute>` | `src/app/router/protected-routes.tsx:533` |
| `/*` | `<NotFoundPage />` | `src/app/router/protected-routes.tsx:536` |
| `/onboarding/organization` | `<CreateOrganizationPage />` | `src/app/router/protected-routes.tsx:540` |
| `/billing/checkout/success` | `<CheckoutSuccessPage />` | `src/app/router/protected-routes.tsx:541` |
| `/billing/checkout/cancel` | `<CheckoutCancelPage />` | `src/app/router/protected-routes.tsx:542` |
| `/auth/callback` | `<AuthCallbackPage />` | `src/app/router/public-routes.tsx:37` |
| `/account/delete/confirm` | `<AccountDeletionConfirmPage />` | `src/app/router/public-routes.tsx:38` |
| `/accept-invite` | `<AcceptInviteLandingPage />` | `src/app/router/public-routes.tsx:39` |
| `/auth` | `<AuthLayout />` | `src/app/router/public-routes.tsx:45` |
| `/auth/login` | `<LoginPage />` | `src/app/router/public-routes.tsx:49` |
| `/auth/register` | `<RegisterPage />` | `src/app/router/public-routes.tsx:50` |
| `/auth/forgot-password` | `<ForgotPasswordPage />` | `src/app/router/public-routes.tsx:51` |
| `/auth/reset-password` | `<ResetPasswordPage />` | `src/app/router/public-routes.tsx:52` |
| `/auth/verify-email` | `<VerifyEmailPage />` | `src/app/router/public-routes.tsx:53` |
| `/auth/login/mfa` | `<LoginMfaPage />` | `src/app/router/public-routes.tsx:54` |
| `/auth/unlock` | `<AccountUnlockRequestPage />` | `src/app/router/public-routes.tsx:55` |
| `/auth/unlock/confirm` | `<AccountUnlockConfirmPage />` | `src/app/router/public-routes.tsx:56` |
| `/auth/login/sso` | `<SsoLoginPage />` | `src/app/router/public-routes.tsx:57` |
| `/auth/login/backup-code` | `<BackupCodesPage />` | `src/app/router/public-routes.tsx:58` |
| `/loading` | `<LoadingScreen />` | `src/app/router/public-routes.tsx:63` |
| `/error-preview` | `<ErrorPreviewPage />` | `src/app/router/public-routes.tsx:67` |
| `/` | `<RootLayout />` | `src/app/router/routes.tsx:8` |

## Implementation coverage

Current tree: 393 TSX files; 237 edited/new TSX files; 143 direct route-target TSX files. The inventory and state-reference flags above retain baseline provenance.

Every current TSX file is accounted for below. Direct candidates have the eight-sample responsive census. Imported children share a surveyed parent but their conditional states are not claimed as independently mounted. Shared token inheritance alone is not a browser review pass. See source-coverage.json for full parent reachability.

| File | Source status | Browser evidence |
|---|---|---|
| `src/app/App.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/layouts/AppDualSidebar.tsx` | Edited / checked | No independent mount recorded |
| `src/app/layouts/AppHeader/AvatarDropdown/AvatarButton.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/layouts/AppHeader/AvatarDropdown/DropdownMenu.tsx` | Edited / checked | No independent mount recorded |
| `src/app/layouts/AppHeader/AvatarDropdown/MenuDivider.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/layouts/AppHeader/AvatarDropdown/MenuGroup.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/layouts/AppHeader/AvatarDropdown/MenuItem.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/layouts/AppHeader/GlobalSearch.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/layouts/AppHeader/HelpMenu.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/layouts/AppHeader/index.tsx` | Edited / checked | No independent mount recorded |
| `src/app/layouts/AppHeader/NotificationCenter.tsx` | Edited / checked | No independent mount recorded |
| `src/app/layouts/AppHeader/OrgSwitcher.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/layouts/AppHeader/ProjectSwitcher.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/layouts/AppHeader/UserAvatarMenu.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/layouts/AppLayout.tsx` | Edited / checked | No independent mount recorded |
| `src/app/layouts/auth-panels.tsx` | Edited / checked | No independent mount recorded |
| `src/app/layouts/AuthenticatedAppLayout.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/layouts/AuthLayout.tsx` | Edited / checked | No independent mount recorded |
| `src/app/layouts/ModuleLayout.tsx` | Edited / checked | No independent mount recorded |
| `src/app/layouts/PrimaryRail.tsx` | Edited / checked | No independent mount recorded |
| `src/app/layouts/QuotaCardWidget.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/layouts/RootLayout.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/layouts/SettingsLayout.tsx` | Edited / checked | No independent mount recorded |
| `src/app/navigation/navigation.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/providers/AppProviders.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/providers/QueryProvider.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/router/DocumentHeadManager.tsx` | Edited / checked | No independent mount recorded |
| `src/app/router/protected-route-guards.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/router/protected-routes.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/router/public-routes.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/router/route-guards.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/app/router/routes.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/components/ui/avatar.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/components/ui/badge.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/button.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/card.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/components/ui/command.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/components/ui/connector-selector.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/dialog.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/dropdown-menu.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/input-group.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/components/ui/input.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/label.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/PageLoader.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/components/ui/popover.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/quiet-hours-picker.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/route-condition-builder.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/severity-badge.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/sheet.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/skeleton.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/sonner.tsx` | Edited / checked | No independent mount recorded |
| `src/components/ui/switch.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/table.tsx` | Edited / checked | No independent mount recorded |
| `src/components/ui/tabs.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/components/ui/textarea.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/components/ui/tooltip.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/main.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/modules/ai/components/AiDrawer.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/modules/ai/components/AiDrawerChat.tsx` | Edited / checked | No independent mount recorded |
| `src/modules/ai/components/AiDrawerInvestigate.tsx` | Edited / checked | No independent mount recorded |
| `src/modules/ai/components/InvestigationResult.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/ai/components/Markdown.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/ai/components/states.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/alerting/components/AlertCatalogDetailDialog.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/alerting/components/alerting-ui.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/alerting/components/EffectivePolicyViewer.tsx` | Edited / checked | No independent mount recorded |
| `src/modules/alerting/components/EntitlementRestrictedBanner.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/alerting/components/ExpressionBuilder.tsx` | Edited / checked | No independent mount recorded |
| `src/modules/alerting/components/IncidentStateBadge.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/alerting/components/IncidentTimeline.tsx` | Edited / checked | No independent mount recorded |
| `src/modules/alerting/components/ProjectOverrideModal.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/auth/components/GlobalStepUpModal.tsx` | Edited / checked | No independent mount recorded |
| `src/modules/auth/components/LoginBackupCodeForm.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/auth/components/LoginForm.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/auth/components/LoginMetricsTransition.tsx` | Edited / checked | No independent mount recorded |
| `src/modules/auth/components/LoginMfaForm.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/auth/components/MfaMethods.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/auth/components/PasswordRequirements.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/auth/components/PostLoginSetup.tsx` | Edited / checked | No independent mount recorded |
| `src/modules/auth/components/profile/AccountOverviewPanel.tsx` | Edited / checked | AccountOverviewPanel (8 samples each) |
| `src/modules/auth/components/profile/ActiveSessionsPanel.tsx` | Edited / checked | ActiveSessionsPanel (8 samples each) |
| `src/modules/auth/components/profile/AddDeviceDialog.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/auth/components/profile/AuditLogsPanel.tsx` | Edited / checked | AuditLogsPanel (8 samples each) |
| `src/modules/auth/components/profile/BackupCodesPanel.tsx` | Edited / checked | BackupCodesPanel (8 samples each) |
| `src/modules/auth/components/profile/ChangePasswordPanel.tsx` | Edited / checked | ChangePasswordPanel (8 samples each) |
| `src/modules/auth/components/profile/LinkedAccountsPanel.tsx` | Edited / checked | LinkedAccountsPanel (8 samples each) |
| `src/modules/auth/components/profile/MfaRecoveryPanel.tsx` | Edited / checked | MfaRecoveryPanel (8 samples each) |
| `src/modules/auth/components/profile/MfaSecurityPanel.tsx` | Edited / checked | MfaSecurityPanel (8 samples each) |
| `src/modules/auth/components/profile/PasskeysPanel.tsx` | Edited / checked | PasskeysPanel (8 samples each) |
| `src/modules/auth/components/profile/PersonalDetailsPanel.tsx` | Edited / checked | PersonalDetailsPanel (8 samples each) |
| `src/modules/auth/components/profile/PrivacyAndDeletionPanel.tsx` | Edited / checked | PrivacyAndDeletionPanel (8 samples each) |
| `src/modules/auth/components/profile/TrustedDevicesPanel.tsx` | Edited / checked | No independent mount recorded |
| `src/modules/auth/components/RegisterForm.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/auth/components/SocialProviders.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/auth/pages/AccountDeletionConfirmPage.tsx` | Edited / checked | AccountDeletionConfirmPage (8 samples each) |
| `src/modules/auth/pages/AccountUnlockConfirmPage.tsx` | Edited / checked | AccountUnlockConfirmPage (8 samples each) |
| `src/modules/auth/pages/AccountUnlockRequestPage.tsx` | Source audited / shared recipes | AccountUnlockRequestPage (8 samples each) |
| `src/modules/auth/pages/AuthCallbackPage.tsx` | Edited / checked | AuthCallbackPage (8 samples each) |
| `src/modules/auth/pages/BackupCodesPage.tsx` | Source audited / shared recipes | BackupCodesPage (8 samples each) |
| `src/modules/auth/pages/EffectiveAuthPolicyPage.tsx` | Edited / checked | EffectiveAuthPolicyPage (8 samples each) |
| `src/modules/auth/pages/EmailVerificationStatusPage.tsx` | Edited / checked | No independent mount recorded |
| `src/modules/auth/pages/ForgotPasswordPage.tsx` | Source audited / shared recipes | ForgotPasswordPage (8 samples each) |
| `src/modules/auth/pages/LoginMfaPage.tsx` | Edited / checked | LoginMfaPage (8 samples each) |
| `src/modules/auth/pages/LoginPage.tsx` | Edited / checked | LoginPage (8 samples each) |
| `src/modules/auth/pages/RegisterPage.tsx` | Source audited / shared recipes | RegisterPage (8 samples each) |
| `src/modules/auth/pages/ResetPasswordPage.tsx` | Edited / checked | ResetPasswordPage (8 samples each) |
| `src/modules/auth/pages/SecurityCenterPage.tsx` | Edited / checked | SecurityCenterPage (8 samples each) |
| `src/modules/auth/pages/SessionsPage.tsx` | Edited / checked | SessionsPage (8 samples each) |
| `src/modules/auth/pages/SsoLoginPage.tsx` | Edited / checked | SsoLoginPage (8 samples each) |
| `src/modules/auth/pages/StepUpPage.tsx` | Edited / checked | StepUpPage (8 samples each) |
| `src/modules/auth/pages/VerifyEmailPage.tsx` | Edited / checked | VerifyEmailPage (8 samples each) |
| `src/modules/billing/pages/CheckoutCancelPage.tsx` | Source audited / shared recipes | CheckoutCancelPage (8 samples each) |
| `src/modules/billing/pages/CheckoutSuccessPage.tsx` | Source audited / shared recipes | CheckoutSuccessPage (8 samples each) |
| `src/modules/dashboard/DashboardPage.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/error-groups/components/AskAICard.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/modules/error-groups/components/ErrorGroupFilters.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/error-groups/components/ErrorGroupHeader.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/error-groups/components/ErrorGroupStatusBadge.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/error-groups/components/ErrorOverviewCards.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/error-groups/components/HistoryTimeline.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/error-groups/components/LatestEventCard.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/error-groups/components/MergeDialog.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/error-groups/components/OccurrenceChart.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/error-groups/components/RegressionBanner.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/error-groups/components/RelatedEventsTable.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/error-groups/components/ResolveDialog.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/error-groups/pages/ErrorGroupDetailPage.tsx` | Source audited / shared recipes | ErrorGroupDetailPage (8 samples each) |
| `src/modules/error-groups/pages/ErrorGroupsListPage.tsx` | Source audited / shared recipes | ErrorGroupsListPage (8 samples each) |
| `src/modules/organizations/components/ConnectorPicker.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/organizations/components/OrgCreationDialog.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/modules/organizations/pages/AcceptInviteLandingPage.tsx` | Edited / checked | AcceptInviteLandingPage (8 samples each) |
| `src/modules/organizations/pages/CreateOrganizationPage.tsx` | Edited / checked | CreateOrganizationPage (8 samples each) |
| `src/modules/projects/ActivityStream.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/modules/projects/components/ActiveProjectNav.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/modules/projects/components/ApiKeyRevealModal.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/projects/components/CreateProjectDialog.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/projects/components/project-page.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/projects/components/project-ui.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/projects/components/ProjectHeaderBar.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/projects/components/ProjectSidebar.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/modules/projects/components/ProjectSwitcher.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/modules/projects/components/UsageTrendChart.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/modules/search/components/PulseCommandPalette.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/modules/settings/pages/SettingsGeneralPage.tsx` | Edited / checked | No independent mount recorded |
| `src/pages/act/AlertEventDetailPage.tsx` | Edited / checked | AlertEventDetailPage (8 samples each) |
| `src/pages/act/AlertEventsPage.tsx` | Edited / checked | AlertEventsPage (8 samples each) |
| `src/pages/act/AlertMetricsPage.tsx` | Edited / checked | AlertMetricsPage (8 samples each) |
| `src/pages/act/AlertOverviewPage.tsx` | Edited / checked | AlertOverviewPage (8 samples each) |
| `src/pages/act/AlertRulesPage.tsx` | Edited / checked | AlertRulesPage (8 samples each) |
| `src/pages/act/ChannelDetailPage.tsx` | Edited / checked | No independent mount recorded |
| `src/pages/act/ChannelsPage.tsx` | Edited / checked | AlertTemplatesPage (8 samples each) |
| `src/pages/act/DeadLettersPage.tsx` | Edited / checked | AlertDeadLettersPage (8 samples each) |
| `src/pages/act/EscalationDetailPage.tsx` | Edited / checked | EscalationDetailPage (8 samples each) |
| `src/pages/act/EscalationsPage.tsx` | Source audited / shared recipes | EscalationsPage (8 samples each) |
| `src/pages/act/IncidentDetailPage.tsx` | Edited / checked | IncidentDetailPage (8 samples each) |
| `src/pages/act/IncidentsPage.tsx` | Edited / checked | IncidentsPage (8 samples each) |
| `src/pages/act/RoutingRulesPage.tsx` | Edited / checked | RoutingRulesPage (8 samples each) |
| `src/pages/act/SilencesPage.tsx` | Edited / checked | SilencesPage (8 samples each) |
| `src/pages/admin/BillingPlansPage.tsx` | Edited / checked | BillingPlansPage (8 samples each) |
| `src/pages/ai/AiAssistantPage.tsx` | Edited / checked | AiAssistantPage (8 samples each) |
| `src/pages/ai/AiInvestigationsPage.tsx` | Edited / checked | AiInvestigationsPage (8 samples each) |
| `src/pages/ai/AiKnowledgePage.tsx` | Edited / checked | AiKnowledgePage (8 samples each) |
| `src/pages/ai/AiOverviewPage.tsx` | Edited / checked | AiOverviewPage (8 samples each) |
| `src/pages/ai/AiReportsPage.tsx` | Edited / checked | AiReportsPage (8 samples each) |
| `src/pages/ai/AiSettingsPage.tsx` | Edited / checked | AiSettingsPage (8 samples each) |
| `src/pages/ai/AiUsagePage.tsx` | Edited / checked | AiUsagePage (8 samples each) |
| `src/pages/billing/BillingUsagePage.tsx` | Edited / checked | BillingUsagePage (8 samples each) |
| `src/pages/billing/InvoiceDetailPage.tsx` | Edited / checked | InvoiceDetailPage (8 samples each) |
| `src/pages/billing/InvoicesPage.tsx` | Edited / checked | InvoicesPage (8 samples each) |
| `src/pages/billing/PaymentMethodsPage.tsx` | Edited / checked | PaymentMethodsPage (8 samples each) |
| `src/pages/billing/PlanPage.tsx` | Edited / checked | PlanPage (8 samples each) |
| `src/pages/connections/ApiEndpointsPage.tsx` | Edited / checked | ApiEndpointsPage (8 samples each) |
| `src/pages/connections/ConnectionHealthPage.tsx` | Edited / checked | ConnectionHealthPage (8 samples each) |
| `src/pages/connections/ConnectionsOverview.tsx` | Edited / checked | ConnectionsOverview (8 samples each) |
| `src/pages/connections/KeysTokensPage.tsx` | Edited / checked | KeysTokensPage (8 samples each) |
| `src/pages/connections/PipelinePage.tsx` | Edited / checked | PipelinePage (8 samples each) |
| `src/pages/connections/RateLimitsPage.tsx` | Edited / checked | RateLimitsPage (8 samples each) |
| `src/pages/dashboards/board/kit.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/dashboards/BusinessMetrics.tsx` | Edited / checked | BusinessMetrics (8 samples each) |
| `src/pages/dashboards/CreateReportPage.tsx` | Edited / checked | CreateReportPage (8 samples each) |
| `src/pages/dashboards/DashboardsOverview.tsx` | Edited / checked | DashboardsOverview (8 samples each) |
| `src/pages/dashboards/ErrorTriage.tsx` | Edited / checked | ErrorTriage (8 samples each) |
| `src/pages/dashboards/ExecutiveCommandCenter.tsx` | Edited / checked | ExecutiveCommandCenter (8 samples each) |
| `src/pages/dashboards/GeoAnalytics.tsx` | Edited / checked | GeoAnalytics (8 samples each) |
| `src/pages/dashboards/InfrastructureCost.tsx` | Edited / checked | InfrastructureCost (8 samples each) |
| `src/pages/dashboards/PerformanceDeepDive.tsx` | Edited / checked | PerformanceDeepDive (8 samples each) |
| `src/pages/dashboards/RealtimeTraffic.tsx` | Edited / checked | RealtimeTraffic (8 samples each) |
| `src/pages/dashboards/ReleaseQuality.tsx` | Edited / checked | ReleaseQuality (8 samples each) |
| `src/pages/dashboards/ScheduledReportsPage.tsx` | Edited / checked | ScheduledReportsPage (8 samples each) |
| `src/pages/dashboards/SecurityThreat.tsx` | Edited / checked | SecurityThreat (8 samples each) |
| `src/pages/dashboards/TracingDependencyMap.tsx` | Edited / checked | TracingDependencyMap (8 samples each) |
| `src/pages/dashboards/widgets.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/dashboards/WorldChoropleth.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/insights/AiOverviewPage.tsx` | Edited / checked | No independent mount recorded |
| `src/pages/insights/AnomaliesPage.tsx` | Edited / checked | No independent mount recorded |
| `src/pages/insights/CostUsagePage.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/pages/insights/PoliciesPage.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/pages/insights/ReleaseImpactPage.tsx` | Edited / checked | No independent mount recorded |
| `src/pages/insights/RootCausePage.tsx` | Edited / checked | No independent mount recorded |
| `src/pages/observe/components/detail-kit.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/components/perf.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/components/RelatedTab.tsx` | Edited / checked | No independent mount recorded |
| `src/pages/observe/components/TimeSeriesChart.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/CronDetailPage.tsx` | Source audited / shared recipes | CronDetailPage (8 samples each) |
| `src/pages/observe/CronsPage.tsx` | Edited / checked | CronsPage (8 samples each) |
| `src/pages/observe/detail/detail-config.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/pages/observe/detail/detail-panels.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/detail/ResourceDetailPage.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/error-detail/BreadcrumbsTimeline.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/error-detail/ErrorDetailView.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/error-detail/SectionNavigation.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/error-detail/sections.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/error-detail/StackTraceViewer.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/error-detail/StickyErrorHeader.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/error-detail/SummaryCards.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/error-detail/ui.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/ErrorDetailPage.tsx` | Source audited / shared recipes | ErrorDetailPage (8 samples each) |
| `src/pages/observe/ErrorGroupsPage.tsx` | Source audited / shared recipes | ErrorGroupsPage (8 samples each) |
| `src/pages/observe/EventDetailPage.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/pages/observe/EventLoopPage.tsx` | Edited / checked | EventLoopPage (8 samples each) |
| `src/pages/observe/EventsExplorer.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/pages/observe/ExecutiveDashboard.tsx` | Edited / checked | ExecutiveDashboard (8 samples each) |
| `src/pages/observe/GcMonitoringPage.tsx` | Edited / checked | GcMonitoringPage (8 samples each) |
| `src/pages/observe/LatencyPage.tsx` | Edited / checked | LatencyPage (8 samples each) |
| `src/pages/observe/LogDetailPage.tsx` | Source audited / shared recipes | LogDetailPage (8 samples each) |
| `src/pages/observe/LogsPage.tsx` | Source audited / shared recipes | LogsPage (8 samples each) |
| `src/pages/observe/MetricDetailPage.tsx` | Source audited / shared recipes | MetricDetailPage (8 samples each) |
| `src/pages/observe/MetricsPage.tsx` | Edited / checked | MetricsPage (8 samples each) |
| `src/pages/observe/ProfileDetailPage.tsx` | Source audited / shared recipes | ProfileDetailPage (8 samples each) |
| `src/pages/observe/ProfilingPage.tsx` | Source audited / shared recipes | ProfilingPage (8 samples each) |
| `src/pages/observe/request-detail/RequestDetailView.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/request-detail/SectionNavigation.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/request-detail/sections.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/request-detail/StickyRequestHeader.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/request-detail/SummaryCards.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/request-detail/ui.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/RequestDetailPage.tsx` | Source audited / shared recipes | RequestDetailPage (8 samples each) |
| `src/pages/observe/RequestsPage.tsx` | Source audited / shared recipes | RequestsPage (8 samples each) |
| `src/pages/observe/RuntimeMetricsPage.tsx` | Edited / checked | RuntimeMetricsPage (8 samples each) |
| `src/pages/observe/ServiceHealthPage.tsx` | Edited / checked | No independent mount recorded |
| `src/pages/observe/SpanDetailPage.tsx` | Source audited / shared recipes | SpanDetailPage (8 samples each) |
| `src/pages/observe/trace-detail/AIInvestigationSection.tsx` | Edited / checked | No independent mount recorded |
| `src/pages/observe/trace-detail/CorrelatedSignalsSection.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/trace-detail/SectionNavigation.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/trace-detail/SpanDetailDrawer.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/trace-detail/SpanTreeWaterfall.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/trace-detail/StickyTraceHeader.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/trace-detail/SummaryCards.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/trace-detail/TraceDetailView.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/trace-detail/ui.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/observe/TraceDetailPage.tsx` | Source audited / shared recipes | TraceDetailPage (8 samples each) |
| `src/pages/observe/TracesPage.tsx` | Source audited / shared recipes | TracesPage (8 samples each) |
| `src/pages/services/ServiceCatalogPage.tsx` | Edited / checked | ServiceCatalogPage (8 samples each) |
| `src/pages/services/ServiceDependenciesPage.tsx` | Edited / checked | ServiceDependenciesPage (8 samples each) |
| `src/pages/services/ServiceSlosPage.tsx` | Edited / checked | ServiceSlosPage (8 samples each) |
| `src/pages/settings/components/IntegrationAudit.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/settings/components/IntegrationDeliveries.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/settings/components/IntegrationRoutes.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/settings/DataRetentionPage.tsx` | Edited / checked | DataRetentionPage (8 samples each) |
| `src/pages/settings/IntegrationDetailPage.tsx` | Edited / checked | IntegrationDetailPage (8 samples each) |
| `src/pages/settings/IntegrationsAuditPage.tsx` | Edited / checked | IntegrationsAuditPage (8 samples each) |
| `src/pages/settings/IntegrationsPage.tsx` | Edited / checked | IntegrationsPage (8 samples each) |
| `src/pages/settings/SlackErrorPage.tsx` | Edited / checked | SlackErrorPage (8 samples each) |
| `src/pages/settings/SlackSuccessPage.tsx` | Edited / checked | SlackSuccessPage (8 samples each) |
| `src/pages/settings/WebhookDetailPage.tsx` | Source audited / shared recipes | WebhookDetailPage (8 samples each) |
| `src/pages/settings/WebhooksPage.tsx` | Source audited / shared recipes | WebhooksPage (8 samples each) |
| `src/pages/team/AuditLogsPage.tsx` | Source audited / shared recipes | AuditLogsPage (8 samples each) |
| `src/pages/team/CompliancePage.tsx` | Source audited / shared recipes | CompliancePage (8 samples each) |
| `src/pages/team/DomainsPage.tsx` | Edited / checked | DomainsPage (8 samples each) |
| `src/pages/team/InvitationsPage.tsx` | Edited / checked | No independent mount recorded |
| `src/pages/team/MemberDetailPage.tsx` | Source audited / shared recipes | MemberDetailPage (8 samples each) |
| `src/pages/team/MembersPage.tsx` | Edited / checked | No independent mount recorded |
| `src/pages/team/OrgOverviewPage.tsx` | Edited / checked | No independent mount recorded |
| `src/pages/team/OrgProfilePage.tsx` | Edited / checked | OrgProfilePage (8 samples each) |
| `src/pages/team/OrgSettingsPage.tsx` | Source audited / shared recipes | OrgSettingsPage (8 samples each) |
| `src/pages/team/RolesPermissionsPage.tsx` | Edited / checked | RolesPermissionsPage (8 samples each) |
| `src/pages/team/ScimPage.tsx` | Edited / checked | ScimPage (8 samples each) |
| `src/pages/team/SdkConfigPage.tsx` | Edited / checked | SdkConfigPage (8 samples each) |
| `src/pages/team/SecurityEventsPage.tsx` | Source audited / shared recipes | SecurityEventsPage (8 samples each) |
| `src/pages/team/SsoPage.tsx` | Edited / checked | SsoPage (8 samples each) |
| `src/pages/team/TeamPage.tsx` | Edited / checked | TeamPage (8 samples each) |
| `src/pages/workspaces/AlertDeliveryLogsPage.tsx` | Source audited / shared recipes | AlertDeliveryLogsPage (8 samples each) |
| `src/pages/workspaces/AlertRouteWizardPage.tsx` | Edited / checked | AlertRouteWizardPage (8 samples each) |
| `src/pages/workspaces/CreateProjectWizardPage.tsx` | Source audited / shared recipes | CreateProjectWizardPage (8 samples each) |
| `src/pages/workspaces/DeadLetterQueuePage.tsx` | Edited / checked | DeadLetterQueuePage (8 samples each) |
| `src/pages/workspaces/MemberAlertPreferencesPage.tsx` | Edited / checked | MemberAlertPreferencesPage (8 samples each) |
| `src/pages/workspaces/ProjectActivityPage.tsx` | Edited / checked | ProjectActivityPage (8 samples each) |
| `src/pages/workspaces/ProjectAlertChannelsPage.tsx` | Edited / checked | ProjectAlertChannelsPage (8 samples each) |
| `src/pages/workspaces/ProjectAlertRoutesPage.tsx` | Source audited / shared recipes | ProjectAlertRoutesPage (8 samples each) |
| `src/pages/workspaces/ProjectAlertsPage.tsx` | Source audited / shared recipes | ProjectAlertsPage (8 samples each) |
| `src/pages/workspaces/ProjectAnalyticsCharts.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/ProjectAnalyticsPage.tsx` | Edited / checked | ProjectAnalyticsPage (8 samples each) |
| `src/pages/workspaces/ProjectApiKeysPage.tsx` | Edited / checked | ProjectApiKeysPage (8 samples each) |
| `src/pages/workspaces/ProjectConnectorsPage.tsx` | Edited / checked | ProjectConnectorsPage (8 samples each) |
| `src/pages/workspaces/ProjectEnvironmentsPage.tsx` | Edited / checked | ProjectEnvironmentsPage (8 samples each) |
| `src/pages/workspaces/ProjectMembersPage.tsx` | Edited / checked | ProjectMembersPage (8 samples each) |
| `src/pages/workspaces/ProjectOverviewPage.tsx` | Edited / checked | ProjectOverviewPage (8 samples each) |
| `src/pages/workspaces/ProjectSettingsPage.tsx` | Edited / checked | ProjectSettingsPage (8 samples each) |
| `src/pages/workspaces/ProjectShellPage.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/ProjectsPage.tsx` | Source audited / shared recipes | ProjectsPage (8 samples each) |
| `src/pages/workspaces/ProjectThresholdsPage.tsx` | Edited / checked | ProjectThresholdsPage (8 samples each) |
| `src/pages/workspaces/ProjectUsagePage.tsx` | Edited / checked | ProjectUsagePage (8 samples each) |
| `src/pages/workspaces/ProjectUuidRedirect.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/pages/workspaces/RemoteConfig/components/AuditLogPanel.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/components/ConfigNav.tsx` | Edited / checked | No independent mount recorded |
| `src/pages/workspaces/RemoteConfig/components/DependencyGraphModal.tsx` | Edited / checked | No independent mount recorded |
| `src/pages/workspaces/RemoteConfig/components/DraftStateBanner.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/components/HelpSystem.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/components/InheritanceVisualizer.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/components/NumberField.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/components/PublishDrawer.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/components/RemoteConfigEmptyState.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/components/RemoteConfigErrorState.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/components/RemoteConfigHeader.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/components/RemoteConfigNav.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/components/RemoteConfigOverview.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/components/RemoteConfigSkeleton.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/components/RolloutStrategyPanel.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/components/SdkTelemetryPanel.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/RemoteConfigPanel.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/tabs/FeaturesTab.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/tabs/InstrumentationTab.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/tabs/KillswitchesTab.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/tabs/LimitsTab.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/tabs/PrivacyTab.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/tabs/SamplingTab.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfig/tabs/TransportTab.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/pages/workspaces/RemoteConfigPage.tsx` | Edited / checked | RemoteConfigPage (8 samples each) |
| `src/shared/components/animations/DomainVerificationAnimation.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/components/EmptyState.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/components/EmptyStateView.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/components/error-boundary/AppErrorBoundary.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/components/error-boundary/ErrorPreviewPage.tsx` | Source audited / shared recipes | ErrorPreviewPage (8 samples each) |
| `src/shared/components/error-boundary/RouteErrorBoundary.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/shared/components/LoadingScreen.tsx` | Source audited / shared recipes | LoadingScreen (8 samples each) |
| `src/shared/components/LynkTraceLogo.test.tsx` | Edited / checked | No independent mount recorded |
| `src/shared/components/LynkTraceLogo.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/components/NotFoundPage.tsx` | Edited / checked | No independent mount recorded |
| `src/shared/components/ParticleField.tsx` | Edited / checked | No independent mount recorded |
| `src/shared/components/PulsivLogo.tsx` | Source audited / shared recipes | No independent mount recorded |
| `src/shared/motion/ai.tsx` | Edited / checked | No independent mount recorded |
| `src/shared/motion/AnimatedEmptyState.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/motion/CreationTransition.tsx` | Edited / checked | No independent mount recorded |
| `src/shared/motion/data-motion.tsx` | Edited / checked | No independent mount recorded |
| `src/shared/motion/elements.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/motion/interactions.tsx` | Edited / checked | No independent mount recorded |
| `src/shared/motion/LoadingBoundary.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/motion/MotionPreferenceContext.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/motion/MotionProvider.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/motion/overlays.tsx` | Edited / checked | No independent mount recorded |
| `src/shared/motion/PageTransition.tsx` | Edited / checked | No independent mount recorded |
| `src/shared/motion/scroll.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/motion/WorkflowProgress.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/ask-ai/AskAiButton.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/ask-ai/AskAiModal.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/ask-ai.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/controls/controls.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/controls/TableToolbar.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/controls/TimeRangePicker.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/controls.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/form.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/infinite.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/InfiniteCards.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/InfiniteTable.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/JsonViewer.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/primitives.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/selection/SelectionContext.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/sheet.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/signal.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/Skeletons.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/Tabs.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/observe/VirtualList.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/skeletons/AuthCardSkeleton.tsx` | Edited / checked | No independent mount recorded |
| `src/shared/skeletons/pages.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/skeletons/primitives.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/skeletons/RouteSkeleton.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/skeletons/workspace.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/ui/connector-icon.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/ui/loading/AppBootstrapLoader.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/ui/loading/DelayedLoading.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/ui/loading/MetricLoader.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/ui/loading/ParticleLoadingCanvas.tsx` | Edited / checked | No independent mount recorded |
| `src/shared/ui/loading/RouteLoadingRegion.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/ui/loading/TableLoadingRows.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/ui/pulse/auth.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/ui/pulse/chart-tooltip.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/ui/pulse/chips.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/ui/pulse/controls.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/ui/pulse/metrics.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/ui/pulse/surfaces.tsx` | Edited / checked | Reachable from surveyed parent; conditional branches unproven |
| `src/shared/ui/sentinel/index.tsx` | Source audited / shared recipes | Reachable from surveyed parent; conditional branches unproven |
| `src/theme/ThemeProvider.tsx` | Edited / checked | No independent mount recorded |
| `src/theme/ThemeSwitcher.tsx` | Edited / checked | No independent mount recorded |
