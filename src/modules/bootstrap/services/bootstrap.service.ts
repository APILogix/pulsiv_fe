import { queryClient } from '@/lib/query-client';
import { apiClient } from '@/infrastructure/api-client/axios';
import { errorStatus, isNetworkFailure } from '@/infrastructure/api-client/api-error';
import { tokenService } from '@/modules/auth/services/token.service';
import { useOrgStore } from '@/modules/organizations/store/org.store';
import { orgApi } from '@/modules/organizations/api/org.api';
import { useBootstrapStore, STALE_THRESHOLD_MS } from '../store/bootstrap.store';
import type { BootstrapData } from '../types/bootstrap.types';

let inFlightPromise: Promise<BootstrapData> | null = null;

export class BootstrapService {
  /**
   * Primary application bootstrap fetcher.
   * Single in-flight promise guard prevents duplicate network requests.
   * Stale-while-revalidate pattern updates Zustand store atomically.
   */
  async fetchBootstrap(options?: { force?: boolean; orgId?: string }): Promise<BootstrapData> {
    const store = useBootstrapStore.getState();

    // If an in-flight request is already running and not forcing a new org ID, collapse into existing promise
    if (inFlightPromise && !options?.force && !options?.orgId) {
      return inFlightPromise;
    }

    // Check if current cache is fresh (< 5 min) and force is false
    if (
      !options?.force &&
      !options?.orgId &&
      store.bootstrap &&
      store.lastSuccessfulFetchAt &&
      Date.now() - store.lastSuccessfulFetchAt < STALE_THRESHOLD_MS
    ) {
      return store.bootstrap;
    }

    // Set loading / refreshing status
    if (store.bootstrap) {
      store.setStatus('refreshing');
    } else {
      store.setStatus('loading');
    }

    const headers: Record<string, string> = {};
    const targetOrgId = options?.orgId ?? tokenService.getCurrentOrgId();
    if (targetOrgId) {
      headers['x-org-id'] = targetOrgId;
      headers['x-organization-id'] = targetOrgId;
    }

    inFlightPromise = (async () => {
      try {
        let response: { data: BootstrapData | { success: boolean; data: BootstrapData } };
        try {
          response = await apiClient.get('/me/bootstrap', { headers });
        } catch (err) {
          // If /me/bootstrap is not deployed, synthesize bootstrap state from organizations
          if (errorStatus(err) === 404) {
            const orgsRes = await orgApi.listOrganizations({ limit: 100 }).catch(() => ({ data: [] }));
            const orgs = Array.isArray(orgsRes.data) ? orgsRes.data : [];
            const activeOrg = orgs.find((o) => o.id === targetOrgId) ?? orgs[0] ?? null;

            const synthesized: BootstrapData = {
              currentOrganizationId: activeOrg?.id ?? null,
              organizations: orgs.map((o) => ({
                id: o.id,
                name: o.name,
                slug: o.slug,
                role: o.role ?? 'member',
                isCurrent: o.id === (activeOrg?.id ?? null),
              })),
              projects: [],
              billing: null,
              features: {},
              integrations: {},
              quotas: {},
              usage: {
                monthlyEvents: { limit: 1000000, used: 0, remaining: 1000000, percentage: 0 },
                aiCredits: { limit: 500, used: 0, remaining: 500, percentage: 0 },
              },
            };
            response = { data: { success: true, data: synthesized } };
          } else {
            throw err;
          }
        }

        const data = ((response.data as { data?: BootstrapData })?.data ?? response.data) as BootstrapData;
        if (!data || typeof data !== 'object') {
          throw new Error('Invalid bootstrap response received from backend');
        }

        // Atomically replace Zustand bootstrap store
        useBootstrapStore.getState().setBootstrap(data);
        if (Array.isArray(data.organizations) && data.organizations.length > 0) {
          queryClient.setQueryData(['organizations', 'list'], { data: data.organizations });
        }

        // Sync tokenService & useOrgStore with authoritative backend state
        if (data.currentOrganizationId) {
          const currentOrg = data.organizations.find((o) => o.id === data.currentOrganizationId) ?? data.organizations[0];
          const orgId = data.currentOrganizationId;
          const orgSlug = currentOrg?.slug ?? null;

          tokenService.setCurrentOrgId(orgId);
          if (orgSlug) tokenService.setCurrentOrgSlug(orgSlug);

          // Sync useOrgStore
          const orgStore = useOrgStore.getState();
          if (orgStore.activeOrgId !== orgId) {
            orgStore.setActiveOrgId(orgId);
          }
          if (orgSlug && orgStore.activeOrgSlug !== orgSlug) {
            orgStore.setActiveOrgSlug(orgSlug);
          }

          // Validate current project against returned organization projects
          const activeProjId = tokenService.getCurrentProjectId();
          const validProject = data.projects.find((p) => p.id === activeProjId) ?? data.projects[0] ?? null;

          if (validProject) {
            tokenService.setCurrentProjectId(validProject.id);
            tokenService.setCurrentProjectSlug(validProject.slug);
            orgStore.setActiveProjectId(validProject.id);
            orgStore.setActiveProjectSlug(validProject.slug);
          } else {
            tokenService.setCurrentProjectId(null);
            tokenService.setCurrentProjectSlug(null);
            orgStore.setActiveProjectId(null);
            orgStore.setActiveProjectSlug(null);
          }
        }

        return data;
      } catch (error) {
        // ApiError-aware: the old `!error.response` check was true for every
        // failure, so 401/403/500 were all treated as "offline".
        const isNetworkError = isNetworkFailure(error);
        const errorMessage = (error as Error | undefined)?.message || 'Failed to fetch application bootstrap';

        if (isNetworkError && store.bootstrap) {
          // Retain cached UI snapshot during transient network loss
          store.setStatus('offline');
        } else {
          store.setError(errorMessage);
        }

        throw error;
      } finally {
        inFlightPromise = null;
      }
    })();

    return inFlightPromise;
  }

  /**
   * Centralized Organization Switching Workflow.
   * Updates backend session context, clears old project selections, and replaces bootstrap state atomically.
   */
  async switchOrganization(orgId: string): Promise<BootstrapData> {
    try {
      // Call backend organization switch endpoint
      await orgApi.switchOrganization(orgId).catch(() => undefined);
    } catch {
      // Continue even if backend switch route returns non-fatal warning
    }

    // Force-fetch fresh bootstrap for new organization context
    return this.fetchBootstrap({ force: true, orgId });
  }

  /**
   * Manually invalidate bootstrap cache (e.g. after adding project or changing plan).
   */
  async refreshBootstrap(): Promise<BootstrapData> {
    return this.fetchBootstrap({ force: true });
  }
}

export const bootstrapService = new BootstrapService();
