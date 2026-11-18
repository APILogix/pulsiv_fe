import { useRef, useState } from 'react';
import { Smartphone, Key, Mail, ChevronRight, Loader2, Copy, Download, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import { authApi } from '../../api/auth.api';
import { enrollPasskey, WebAuthnCeremonyError, webauthnSupported } from '../../services/webauthn.client';
import type { MFASetupDto, TOTPSetupDto } from '../../types/auth.types';
import { getErrorMessage } from '@/infrastructure/api-client/error.interceptor';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

type Method = 'totp' | 'email' | 'hardware_key';
type Step = 'choose' | 'configure' | 'totp-verify' | 'email-verify' | 'backup';

const METHOD_META: Record<Method, { icon: typeof Smartphone; title: string; desc: string; defaultName: string }> = {
  totp: { icon: Smartphone, title: 'Authenticator app', desc: 'Google Authenticator, Authy, 1Password, etc.', defaultName: 'Authenticator App' },
  hardware_key: { icon: Key, title: 'Security key or passkey', desc: 'YubiKey, Touch ID, Windows Hello, passkeys.', defaultName: 'Security Key' },
  email: { icon: Mail, title: 'Email code', desc: 'Receive a one-time code by email.', defaultName: 'Email Code' },
};

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onComplete: () => void;
}

export function AddDeviceDialog({ open, onOpenChange, onComplete }: Props) {
  const [step, setStep] = useState<Step>('choose');
  const [method, setMethod] = useState<Method>('totp');
  const [deviceName, setDeviceName] = useState('');
  const [busy, setBusy] = useState(false);
  const [setupData, setSetupData] = useState<MFASetupDto | null>(null);
  const deviceIdRef = useRef('');
  const [code, setCode] = useState('');
  const [backupCodes, setBackupCodes] = useState<string[]>([]);

  function reset() {
    setStep('choose');
    setMethod('totp');
    setDeviceName('');
    setBusy(false);
    setSetupData(null);
    deviceIdRef.current = '';
    setCode('');
    setBackupCodes([]);
  }

  function close() {
    onOpenChange(false);
    // Defer reset so the closing animation isn't janky.
    setTimeout(reset, 200);
  }

  function pick(m: Method) {
    if (m === 'hardware_key' && !webauthnSupported()) {
      toast.error('This browser does not support security keys or passkeys.');
      return;
    }
    setMethod(m);
    setDeviceName(METHOD_META[m].defaultName);
    setStep('configure');
  }

  async function startEnrollment() {
    const name = deviceName.trim() || METHOD_META[method].defaultName;
    setBusy(true);
    try {
      if (method === 'hardware_key') {
        const res = await enrollPasskey(name);
        onComplete();
        if (res.backup_codes?.length) {
          setBackupCodes(res.backup_codes);
          setStep('backup');
        } else {
          close();
        }
        setBusy(false);
        return;
      }
      const data = await authApi.setupMFA({ type: method, device_name: name });
      setSetupData(data);
      deviceIdRef.current = data.device_id;
      setStep(method === 'totp' ? 'totp-verify' : 'email-verify');
      setBusy(false);
    } catch (err) {
      const msg = err instanceof WebAuthnCeremonyError ? err.message : getErrorMessage(err);
      toast.error(msg);
      setBusy(false);
    }
  }

  async function verifyCode() {
    setBusy(true);
    try {
      await authApi.verifyMFASetup({ device_id: deviceIdRef.current, code });
      onComplete();
      const codes = setupData?.backup_codes ?? [];
      if (codes.length) {
        setBackupCodes(codes);
        setStep('backup');
      } else {
        close();
      }
      setBusy(false);
    } catch (err) {
      toast.error(getErrorMessage(err));
      setBusy(false);
    }
  }

  async function resendEmail() {
    if (!deviceIdRef.current) return;
    try {
      await authApi.resendEmailMfaOtp(deviceIdRef.current);
      toast.success('Verification code resent');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  }

  function copyCodes() {
    navigator.clipboard.writeText(backupCodes.join('\n'));
    toast.success('Backup codes copied');
  }

  function downloadCodes() {
    const blob = new Blob([backupCodes.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lynktrace-backup-codes.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  const totpSetup = setupData?.device_type === 'totp' ? (setupData as TOTPSetupDto) : null;
  const totpQrCodeUrl = totpSetup?.qr_code_url ?? totpSetup?.qrCodeUrl ?? '';

  return (
    <Dialog open={open} onOpenChange={(o) => (o ? onOpenChange(true) : close())}>
      <DialogContent className="sm:max-w-md max-h-[85vh] overflow-y-auto bg-card border-border text-foreground">
        {step === 'choose' && (
          <>
            <DialogHeader>
              <DialogTitle>Add a verification method</DialogTitle>
              <DialogDescription className="text-muted-foreground">Choose how you want to verify your identity.</DialogDescription>
            </DialogHeader>
            <div className="space-y-2 pt-2">
              {(Object.keys(METHOD_META) as Method[]).map((m) => {
                const meta = METHOD_META[m];
                const Icon = meta.icon;
                return (
                  <button
                    key={m}
                    type="button"
                    onClick={() => pick(m)}
                    className="w-full flex items-center gap-4 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg2)] px-4 py-3.5 text-left hover:border-[var(--brand)]/40 hover:bg-[var(--bg3)] transition-colors"
                  >
                    <div className="min-w-0 size-10 rounded-[var(--radius)] bg-[var(--bg1)] border border-[var(--border2)] flex items-center justify-center text-[var(--text)] shrink-0">
                      <Icon size={18} className="stroke-[1.5]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[14px] font-medium text-[var(--text)]">{meta.title}</p>
                      <p className="text-[12px] text-[var(--text3)] truncate">{meta.desc}</p>
                    </div>
                    <ChevronRight size={16} className="text-[var(--text3)] shrink-0" />
                  </button>
                );
              })}
            </div>
          </>
        )}

        {step === 'configure' && (
          <>
            <DialogHeader>
              <DialogTitle>{METHOD_META[method].title}</DialogTitle>
              <DialogDescription className="text-[var(--text3)]">Name this device so you can recognize it later.</DialogDescription>
            </DialogHeader>
            <div className="space-y-2 pt-2">
              <Label htmlFor="device-name" className="text-[13px] text-[var(--text2)]">Device name</Label>
              <Input
                id="device-name"
                value={deviceName}
                onChange={(e) => setDeviceName(e.target.value)}
                maxLength={255}
                autoFocus
                className="border-[var(--border2)] bg-[var(--bg2)] text-[var(--text)] focus-visible:ring-1 focus-visible:ring-[var(--brand)]"
              />
            </div>
            <div className="min-w-0 flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setStep('choose')} className="border-[var(--border2)] bg-[var(--bg2)] text-[var(--text)] hover:bg-[var(--bg3)]">Back</Button>
              <Button onClick={startEnrollment} disabled={busy} className="bg-[var(--brand)] text-[var(--brand-fg)] font-semibold hover:opacity-90">
                {busy && <Loader2 className="mr-2 size-3.5 animate-spin" />}
                Continue
              </Button>
            </div>
          </>
        )}

        {step === 'totp-verify' && totpSetup && (
          <>
            <DialogHeader>
              <DialogTitle>Scan the QR code</DialogTitle>
              <DialogDescription className="text-[var(--text3)]">Scan with your authenticator app, then enter the 6-digit code.</DialogDescription>
            </DialogHeader>
            <div className="min-w-0 flex flex-col items-center gap-4 pt-2">
              {totpQrCodeUrl ? (
                <div className="bg-white p-3.5 rounded-[var(--radius-lg)] shadow-sm">
                  <img
                    src={totpQrCodeUrl}
                    alt="TOTP QR code"
                    width={176}
                    height={176}
                    loading="eager"
                    decoding="async"
                    className="size-44 object-contain aspect-square"
                  />
                </div>
              ) : (
                <div className="w-full rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg2)] px-4 py-6 text-center text-[13px] text-[var(--text3)]">
                  QR code unavailable. Use the manual setup key below in your authenticator app.
                </div>
              )}
              <div className="w-full text-center">
                <p className="text-[12px] text-[var(--text3)] mb-1">Can't scan? Enter this key manually:</p>
                <code className="text-[12px] font-mono text-[var(--text)] break-all bg-[var(--bg2)] border border-[var(--border2)] rounded px-2.5 py-1 inline-block select-all">{totpSetup.secret}</code>
              </div>
              <div className="w-full space-y-2">
                <Label htmlFor="totp-code" className="text-[13px] text-[var(--text2)]">Verification code</Label>
                <Input
                  id="totp-code"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="000000"
                  inputMode="numeric"
                  autoFocus
                  className="h-12 font-mono text-center tracking-[0.3em] text-lg border-[var(--border2)] bg-[var(--bg2)] text-[var(--text)] focus-visible:ring-1 focus-visible:ring-[var(--brand)]"
                />
              </div>
            </div>
            <div className="min-w-0 flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setStep('configure')} className="border-[var(--border2)] bg-[var(--bg2)] text-[var(--text)] hover:bg-[var(--bg3)]">
                Back
              </Button>
              <Button onClick={verifyCode} disabled={busy || code.length !== 6} className="bg-[var(--brand)] text-[var(--brand-fg)] font-semibold hover:opacity-90">
                {busy && <Loader2 className="mr-2 size-3.5 animate-spin" />} Verify
              </Button>
            </div>
          </>
        )}

        {step === 'email-verify' && (
          <>
            <DialogHeader>
              <DialogTitle>Check your email</DialogTitle>
              <DialogDescription className="text-[var(--text3)]">We sent a 6-digit code to your email. Enter it below.</DialogDescription>
            </DialogHeader>
            <div className="space-y-3 pt-2">
              <Label htmlFor="email-code" className="text-[13px] text-[var(--text2)]">Verification code</Label>
              <Input
                id="email-code"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="000000"
                inputMode="numeric"
                autoFocus
                className="h-12 font-mono text-center tracking-[0.3em] text-lg border-[var(--border2)] bg-[var(--bg2)] text-[var(--text)] focus-visible:ring-1 focus-visible:ring-[var(--brand)]"
              />
              <button type="button" onClick={resendEmail} className="text-[12px] text-[var(--text)] hover:underline transition-colors">Resend code</button>
            </div>
            <div className="min-w-0 flex justify-end gap-2 pt-4">
              <Button onClick={verifyCode} disabled={busy || code.length !== 6} className="bg-[var(--brand)] text-[var(--brand-fg)] font-semibold hover:opacity-90">
                {busy && <Loader2 className="mr-2 size-3.5 animate-spin" />} Verify
              </Button>
            </div>
          </>
        )}

        {step === 'backup' && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2"><ShieldCheck size={18} className="text-[var(--green)]" /> Save your backup codes</DialogTitle>
              <DialogDescription className="text-[var(--text3)]">
                Store these in a safe place. Each code works once and they won't be shown again.
              </DialogDescription>
            </DialogHeader>
            <div className="min-w-0 grid grid-cols-2 gap-2 pt-2">
              {backupCodes.map((c) => (
                <code key={c} className="text-[13px] font-mono text-[var(--text)] bg-[var(--bg2)] border border-[var(--border2)] rounded px-2 py-1.5 text-center">{c}</code>
              ))}
            </div>
            <div className="min-w-0 flex gap-2 pt-3">
              <Button variant="outline" onClick={copyCodes} className="flex-1 border-[var(--border2)] bg-[var(--bg2)] text-[var(--text)] hover:bg-[var(--bg3)]"><Copy size={14} className="mr-1.5" /> Copy</Button>
              <Button variant="outline" onClick={downloadCodes} className="flex-1 border-[var(--border2)] bg-[var(--bg2)] text-[var(--text)] hover:bg-[var(--bg3)]"><Download size={14} className="mr-1.5" /> Download</Button>
            </div>
            <div className="min-w-0 flex justify-end pt-3">
              <Button onClick={close} className="bg-[var(--brand)] text-[var(--brand-fg)] font-semibold hover:opacity-90">Done</Button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
