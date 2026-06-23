import { assetUrl } from '../utils/assetUrl'

const heights = {
  sm: 'h-7',
  md: 'h-9',
  lg: 'h-11',
  xl: 'h-14',
  hero: 'h-[3.5rem]',
}

export default function Logo({ size = 'md', className = '' }) {
  return (
    <img
      src={assetUrl('/images/logo.png')}
      alt="Kia-n-bir"
      className={`${heights[size]} w-auto max-w-none shrink-0 object-contain transition-opacity group-hover:opacity-85 ${className}`}
    />
  )
}

export function LogoFrame({ children, className = '', padding = 'px-6 py-2.5' }) {
  return (
    <div className={`relative ${className}`}>
      <div
        className="absolute -inset-2 bg-gradient-to-r from-rose-300/30 via-peach-200/25 to-rose-200/30 rounded-2xl blur-xl"
        aria-hidden="true"
      />
      <div className={`relative glass-card rounded-2xl ${padding} shimmer-border shadow-lg shadow-rose-200/25`}>
        {children}
      </div>
    </div>
  )
}
