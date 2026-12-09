import { useState } from 'react';
import { useMutation , useQueryClient} from '@tanstack/react-query';
import { HelpCircle, Loader2, ShieldAlert } from 'lucide-react';
import { toast } from 'sonner';
import { authApi } from '../../api/auth.api';
import { getErrorMessage } from '@/infrastructure/api-client/error.interceptor';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export function MfaRecoveryPanel() {
  const queryClient = useQueryClient();
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const requestRecovery = useMutation({
    mutationFn: () => authApi.requestMfaRecovery({ reason: reason.trim() }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['auth'] });
      setSubmitted(true);
      toast.success('MFA recovery request submitted');
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  return (
    <div className="min-w-0 flex w-full max-w-[800px] flex-col gap-6 animate-in fade-in duration-300">
      <div>
        <h1 className="mb-2 text-[length:var(--type-title)] font-semibold text-foreground tracking-normal">MFA recovery</h1>
        <p className="text-[14px] leading-relaxed text-muted-foreground">
          Request recovery review if you cannot use your configured MFA methods or backup codes.
        </p>
      </div>

      <section className="rounded-lg border border-border bg-card">
        <div className="border-b border-border px-6 py-5">
          <div className="min-w-0 flex items-start gap-4">
            <div className="min-w-0 flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[var(--amber)]/30 bg-[var(--amber-bg)] text-[var(--amber)]">
              <ShieldAlert size={18} />
            </div>
            <div>
              <h2 className="text-[length:var(--type-section)] font-semibold text-foreground">Recovery review</h2>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                This is for account recovery, not a shortcut around MFA. Provide enough context for support review.
              </p>
            </div>
          </div>
        </div>

        {submitted ? (
          <div className="p-6">
            <div className="min-w-0 flex items-start gap-3 rounded-lg border border-[var(--green)]/30 bg-[var(--green-bg)] p-4 text-primary">
              <HelpCircle size={18} className="mt-0.5 shrink-0" />
              <p className="text-[14px] leading-relaxed">
                Recovery request submitted. Watch your verified email for next steps.
              </p>
            </div>
          </div>
        ) : (
          <form
            className="space-y-4 p-6"
            onSubmit={(event) => {
              event.preventDefault();
              requestRecovery.mutate();
            }}
          >
            <div className="space-y-2">
              <Label htmlFor="mfa-recovery-reason" className="text-muted-foreground">Recovery details</Label>
              <Textarea
                id="mfa-recovery-reason"
                value={reason}
                onChange={(event) => setReason(event.target.value.slice(0, 1000))}
                minLength={20}
                maxLength={1000}
                placeholder="Explain what happened and which MFA methods you can no longer access"
                className="min-h-[160px] resize-none bg-background border-input text-foreground"
              />
              <div className="min-w-0 flex justify-between text-xs text-muted-foreground">
                <span>Minimum 20 characters</span>
                <span>{reason.length}/1000</span>
              </div>
            </div>
            <div className="min-w-0 flex justify-end">
              <Button
                type="submit"
                disabled={requestRecovery.isPending || reason.trim().length < 20}
                className="bg-[var(--brand)] text-[var(--brand-fg)] hover:bg-[var(--brand-d)]"
              >
                {requestRecovery.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Request recovery
              </Button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
