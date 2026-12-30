import React, { createContext, useCallback, useContext, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, Info, Sparkles, X, XCircle } from 'lucide-react';

export type ToastType = 'success' | 'warning' | 'error' | 'info' | 'custom';

export interface ToastInput {
  type?: ToastType;
  success?: boolean;
  warning?: boolean;
  error?: boolean;
  info?: boolean;
  title?: string;
  message: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface ToastItem {
  id: string;
  type: ToastType;
  title?: string;
  message: string;
  duration: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

const TOAST_STYLES: Record<
  ToastType,
  {
    title: string;
    icon: React.ComponentType<{ size?: number; className?: string }>;
    iconColor: string;
    iconBg: string;
    progressColor: string;
    borderColor: string;
  }
> = {
  success: {
    title: 'Success',
    icon: CheckCircle2,
    iconColor: 'text-emerald-600',
    iconBg: 'bg-emerald-50',
    progressColor: 'bg-emerald-500',
    borderColor: 'border-emerald-100',
  },
  warning: {
    title: 'Warning',
    icon: AlertTriangle,
    iconColor: 'text-amber-600',
    iconBg: 'bg-amber-50',
    progressColor: 'bg-amber-500',
    borderColor: 'border-amber-100',
  },
  error: {
    title: 'Something went wrong',
    icon: XCircle,
    iconColor: 'text-rose-600',
    iconBg: 'bg-rose-50',
    progressColor: 'bg-rose-500',
    borderColor: 'border-rose-100',
  },
  info: {
    title: 'Note',
    icon: Info,
    iconColor: 'text-ink',
    iconBg: 'bg-cloud',
    progressColor: 'bg-ink',
    borderColor: 'border-mist',
  },
  custom: {
    title: 'Update',
    icon: Sparkles,
    iconColor: 'text-coral',
    iconBg: 'bg-red-50',
    progressColor: 'bg-coral',
    borderColor: 'border-mist',
  },
};

function resolveToastType(input: ToastInput): ToastType {
  if (input.type && TOAST_STYLES[input.type]) return input.type;
  if (input.success) return 'success';
  if (input.warning) return 'warning';
  if (input.error) return 'error';
  if (input.info) return 'info';
  return 'custom';
}

interface ToastContextValue {
  showToast: (input: ToastInput) => string;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside ToastProvider');
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (input: ToastInput) => {
      const type = resolveToastType(input);
      const duration = input.duration ?? 3600;
      const id =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random()}`;
      const item: ToastItem = {
        id,
        type,
        title: input.title,
        message: input.message || '',
        duration,
        action: input.action,
      };
      setToasts((prev) => [...prev.slice(-3), item]);
      if (duration > 0) {
        window.setTimeout(() => {
          dismissToast(id);
        }, duration);
      }
      return id;
    },
    [dismissToast]
  );

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      <div
        aria-label="Notifications"
        className="pointer-events-none fixed right-0 top-0 z-[2000] flex w-full flex-col items-end gap-3 px-4 pb-4 pt-4 sm:right-5 sm:top-5 sm:w-[410px] sm:px-0 sm:pt-0"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => {
            const style = TOAST_STYLES[toast.type];
            const Icon = style.icon;
            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8, transition: { duration: 0.18 } }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                role={toast.type === 'error' ? 'alert' : 'status'}
                aria-live={toast.type === 'error' ? 'assertive' : 'polite'}
                className={`pointer-events-auto relative w-full max-w-[390px] overflow-hidden rounded-2xl border ${style.borderColor} bg-pure-cloud shadow-float`}
              >
                <div className="flex items-start gap-3.5 p-4 sm:p-5">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${style.iconBg}`}
                  >
                    <Icon size={21} className={style.iconColor} />
                  </div>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <h3 className="font-heading text-sm font-bold leading-5 text-ink">
                      {toast.title || style.title}
                    </h3>
                    <p className="mt-1 break-words font-body text-[13px] leading-5 text-muted">
                      {toast.message}
                    </p>
                    {toast.action && (
                      <button
                        type="button"
                        onClick={() => {
                          toast.action?.onClick();
                          dismissToast(toast.id);
                        }}
                        className="mt-3 text-xs font-semibold text-ink underline decoration-coral underline-offset-4 transition-colors hover:text-coral"
                      >
                        {toast.action.label}
                      </button>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => dismissToast(toast.id)}
                    aria-label="Dismiss notification"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-cloud hover:text-ink"
                  >
                    <X size={17} />
                  </button>
                </div>
                {toast.duration > 0 && (
                  <motion.div
                    className={`absolute bottom-0 left-0 h-[3px] ${style.progressColor}`}
                    initial={{ scaleX: 1 }}
                    animate={{ scaleX: 0 }}
                    transition={{ duration: toast.duration / 1000, ease: 'linear' }}
                    style={{ transformOrigin: 'left' }}
                  />
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
