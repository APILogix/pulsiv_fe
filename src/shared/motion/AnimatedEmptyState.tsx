import type { ReactNode } from 'react';
import { Folder, Bell, Terminal, Users, LayoutDashboard, Sparkles, Search, ChartNoAxesCombined, KeyRound, Cable, Workflow, Inbox } from 'lucide-react';
import { EmptyStateView } from '@/shared/components/EmptyStateView';
export type EmptyIllustration = 'folder'|'bell'|'terminal'|'team'|'members'|'dashboard'|'ai'|'search'|'chart'|'key'|'connector'|'workflow'|'inbox';
const ICONS = {folder:Folder,bell:Bell,terminal:Terminal,team:Users,members:Users,dashboard:LayoutDashboard,ai:Sparkles,search:Search,chart:ChartNoAxesCombined,key:KeyRound,connector:Cable,workflow:Workflow,inbox:Inbox};
/** Compatibility entry point. Empty illustrations are static and theme-aware. */
export function AnimatedEmptyState({illustration='folder',...props}:{illustration?:EmptyIllustration;title:string;description?:string;action?:ReactNode;secondaryAction?:ReactNode;hint?:ReactNode;className?:string;compact?:boolean}) {
 return <EmptyStateView icon={ICONS[illustration]} {...props} />;
}
