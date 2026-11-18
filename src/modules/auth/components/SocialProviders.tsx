/**
 * SocialProviders — the single source of truth for passwordless provider UI.
 *
 * ## Which providers exist
 *
 * Exactly two: Google and GitHub. This mirrors the backend, where
 * `identity-link.config.ts` declares:
 *
 *     export type LinkableProvider = 'google' | 'github';
 *     const LINKABLE: LinkableProvider[] = ['google', 'github'];
 *
 * Microsoft is deliberately absent. `POST /auth/login/social/microsoft` is
 * rejected by `isLinkableProvider()` with a 400, and no Microsoft passport
 * strategy is ever registered — only Google and GitHub are wired in
 * `passport-social.service.ts`. The backend's validation *message* mentions
 * Microsoft, but that string is stale and does not reflect the accepted set.
 * Rendering a Microsoft button would ship a guaranteed dead end, so we don't.
 *
 * ## Runtime availability vs. compile-time support
 *
 * A provider being *supported* is not the same as being *configured*: the
 * backend only registers a strategy when its client id and secret are present in
 * the environment. `GET /auth/sso/discovery` reports the live set as
 * `configured_link_providers`, which is why callers pass `available` here rather
 * than assuming both work.
 */
import { Github } from 'lucide-react';
import { cn } from '@/lib/utils';
import { OAuthButton } from '@/shared/ui/pulse/auth';

/** Providers the platform can actually authenticate. Matches the backend union. */
export const SOCIAL_PROVIDERS = ['google', 'github'] as const;
export type SocialProvider = (typeof SOCIAL_PROVIDERS)[number];

/**
 * Google's mark keeps its own brand palette. These are third-party asset
 * colours mandated by Google's brand guidelines, not theme tokens — the one
 * sanctioned exception to the mono palette.
 */
function GoogleIcon() {
  return (
    <img src="/brands/google-signin.svg" alt="" width={18} height={18} className="size-[18px]" />
  );
}

/** GitHub's mark is monochrome, so it inherits the current text colour. */
function GithubIcon() {
  return <Github className="size-[18px]" aria-hidden="true" />;
}

const PROVIDER_META: Record<SocialProvider, { label: string; icon: React.ReactNode }> = {
  google: { label: 'Google', icon: <GoogleIcon /> },
  github: { label: 'GitHub', icon: <GithubIcon /> },
};

export function socialProviderLabel(provider: SocialProvider): string {
  return PROVIDER_META[provider].label;
}

export function SocialProviderButtons({
  onSelect,
  pendingProvider,
  disabled,
  available = SOCIAL_PROVIDERS,
  linked,
  verb = 'Continue with',
  className,
}: {
  onSelect: (provider: SocialProvider) => void;
  /** Leading copy on each button — "Continue with" on sign-in, "Sign up with" on register. */
  verb?: string;
  /** Provider currently redirecting, if any. */
  pendingProvider?: SocialProvider | null;
  disabled?: boolean;
  /**
   * Providers the deployment has credentials for
   * (`configured_link_providers` from SSO discovery). Defaults to all supported
   * providers for the pre-discovery state, where the live set is not yet known.
   */
  available?: readonly SocialProvider[];
  /**
   * Providers this account has already used (`linked_social_providers`). Shown
   * as a hint so a returning user picks the same one instead of creating a
   * second identity for the same address.
   */
  linked?: readonly SocialProvider[];
  className?: string;
}) {
  const visible = SOCIAL_PROVIDERS.filter((provider) => available.includes(provider));
  if (visible.length === 0) return null;

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      {visible.map((provider) => {
        const isLinked = linked?.includes(provider) ?? false;
        const isPending = pendingProvider === provider;

        return (
          <div key={provider} className="relative">
            <OAuthButton
              icon={PROVIDER_META[provider].icon}
              onClick={() => onSelect(provider)}
              disabled={disabled || (pendingProvider != null && pendingProvider !== provider)}
              pending={isPending}
              pendingText={`Connecting to ${PROVIDER_META[provider].label}…`}
            >
              {verb} {PROVIDER_META[provider].label}
            </OAuthButton>
            {isLinked && pendingProvider !== provider && (
              <span
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-[4px] border border-[var(--border2)] px-1.5 py-px text-[11px] text-[var(--text2)]"
                aria-label={`You have signed in with ${PROVIDER_META[provider].label} before`}
              >
                Used before
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
