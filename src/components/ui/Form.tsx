import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

interface Base { label: string; hint?: string; error?: string; wrapperClassName?: string }

function Shell({ label, hint, error, id, wrapperClassName, children }: Base & { id: string; children: ReactNode }) {
  const msg = error ?? hint
  return (
    <div className={cn('flex flex-col', wrapperClassName)}>
      <label htmlFor={id} className="text-[11px] font-medium uppercase tracking-[0.16em] text-brown/70">{label}</label>
      {children}
      {msg && (
        <p id={`${id}-msg`} role={error ? 'alert' : undefined} className={cn('mt-1.5 text-xs', error ? 'text-red-800' : 'text-brown/60')}>
          {msg}
        </p>
      )}
    </div>
  )
}

const aria = (id: string, base: Base) => ({
  id,
  'aria-invalid': base.error ? true : undefined,
  'aria-describedby': base.error ?? base.hint ? `${id}-msg` : undefined,
})

export function Input({ label, hint, error, wrapperClassName, className, ...rest }: Base & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <Shell id={id} label={label} hint={hint} error={error} wrapperClassName={wrapperClassName}>
      <input {...aria(id, { label, hint, error })} className={cn('field', className)} {...rest} />
    </Shell>
  )
}

export function Textarea({ label, hint, error, wrapperClassName, className, ...rest }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId()
  return (
    <Shell id={id} label={label} hint={hint} error={error} wrapperClassName={wrapperClassName}>
      <textarea rows={4} {...aria(id, { label, hint, error })} className={cn('field resize-none', className)} {...rest} />
    </Shell>
  )
}

export function Select({ label, hint, error, wrapperClassName, className, children, ...rest }: Base & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId()
  return (
    <Shell id={id} label={label} hint={hint} error={error} wrapperClassName={wrapperClassName}>
      <div className="relative">
        <select {...aria(id, { label, hint, error })} className={cn('field appearance-none pr-8', className)} {...rest}>{children}</select>
        <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-rosegold-deep" />
      </div>
    </Shell>
  )
}
