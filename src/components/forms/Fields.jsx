import { CheckCircle2, AlertCircle, Paperclip } from 'lucide-react';

export const inputClass =
  'w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-spectra-blue/70 focus:bg-white/[0.05] focus:ring-4 focus:ring-spectra-blue/15';

export function Field({ label, required, className = '', children }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/55">
        {label}
        {required && <span className="text-spectra-cyan"> *</span>}
      </span>
      {children}
    </label>
  );
}

export function FileField({ label, name = 'file', accept, hint }) {
  return (
    <Field label={label}>
      <span className={`${inputClass} flex min-w-0 cursor-pointer items-center gap-3 overflow-hidden border-dashed`}>
        <Paperclip className="h-4 w-4 shrink-0 text-white/50" />
        <input
          type="file"
          name={name}
          accept={accept}
          className="min-w-0 w-full max-w-full text-sm text-white/60 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-white/10 file:px-3 file:py-1 file:text-xs file:text-white"
        />
      </span>
      {hint && <span className="mt-1.5 block text-xs text-white/35">{hint}</span>}
    </Field>
  );
}

export function FormStatus({ status }) {
  if (status.state !== 'success' && status.state !== 'error') return null;
  const ok = status.state === 'success';
  const Icon = ok ? CheckCircle2 : AlertCircle;
  return (
    <p
      role="status"
      className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${
        ok ? 'border-spectra-green/30 bg-spectra-green/10 text-spectra-green' : 'border-spectra-red/30 bg-spectra-red/10 text-spectra-red'
      }`}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      {status.message}
    </p>
  );
}
