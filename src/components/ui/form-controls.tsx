import type { ReactNode } from "react";

export const inputClass =
  "min-h-12 w-full rounded-md border border-input bg-background/70 px-4 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none";

export function Field({
  id,
  label,
  children,
  hint,
}: {
  id: string;
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block font-display text-[0.65rem] font-medium tracking-[0.1em] text-foreground uppercase">
        {label}
      </label>
      {children}
      {hint && <p className="text-xs leading-5 text-muted-foreground">{hint}</p>}
    </div>
  );
}

export function ConsentField({ id = "consentimento" }: { id?: string }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-muted-foreground">
      <input
        id={id}
        name="consentimento"
        type="checkbox"
        required
        className="mt-0.5 size-4 shrink-0 accent-primary"
      />
      <span>
        Autorizo a M Motors a usar os dados informados para responder a esta solicitação, conforme a Política de Privacidade. <span className="text-primary">*</span>
      </span>
    </label>
  );
}
