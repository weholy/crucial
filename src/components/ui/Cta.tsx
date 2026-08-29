import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  href: string;
  external?: boolean;
  tone?: 'solid' | 'line';
  className?: string;
};

export function Cta({ children, href, external = false, tone = 'solid', className = '' }: Props) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={`group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-7 py-3.5 text-sm font-semibold ${
        tone === 'solid' ? 'text-void' : 'border border-hair text-chalk'
      } ${className}`}
    >
      <span
        className={`absolute inset-0 -z-0 origin-left scale-x-100 rounded-full transition-transform duration-[600ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-[1.02] ${
          tone === 'solid' ? 'bg-volt' : ''
        }`}
      />
      <span
        className={`absolute inset-0 -z-0 origin-right scale-x-0 rounded-full bg-volt transition-transform duration-[600ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:origin-left group-hover:scale-x-100 ${
          tone === 'solid' ? 'hidden' : ''
        }`}
      />
      <span className="relative z-10 transition-colors duration-300 group-hover:text-void">{children}</span>
      <span className="relative z-10 grid h-5 w-5 place-items-center overflow-hidden">
        <span className="transition-transform duration-[520ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-6 group-hover:text-void">
          →
        </span>
        <span className="absolute -translate-x-6 transition-transform duration-[520ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-0 group-hover:text-void">
          →
        </span>
      </span>
    </a>
  );
}
