// The SV monogram.
export default function Logo({ className }) {
  return (
    <svg viewBox="8 2 52 42" className={className} fill="none" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path stroke="var(--logo-a)" d="M34 11C30 6.5 17 6.5 14.5 13 12 19.5 18.5 22 24 24M39 9l7.5 30" />
      <path stroke="var(--logo-b)" d="M24 24c5.5 2 12 4.5 9.5 11C31 41.5 18 41.5 14 37M46.5 39 54 9" />
    </svg>
  )
}
