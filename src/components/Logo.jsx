import { assetUrl } from '../utils/assetUrl'

const heights = {
  sm: 'h-7',
  md: 'h-9',
  lg: 'h-11',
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
