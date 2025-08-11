export default function Logo({ className = 'h-8 w-auto' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 512 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flicking">
      <defs>
        <linearGradient id="g" x1="0%" x2="100%">
          <stop offset="0%" stopColor="#ff2dac"/>
          <stop offset="50%" stopColor="#7a2cff"/>
          <stop offset="100%" stopColor="#2dbbff"/>
        </linearGradient>
      </defs>
      <text x="10" y="90" fontFamily="Inter, system-ui, -apple-system" fontWeight="800" fontSize="84" fill="url(#g)">Flicking</text>
    </svg>
  )
}