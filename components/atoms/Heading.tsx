interface HeadingProps {
  level?: 1 | 2 | 3 | 4 | 5 | 6
  children: React.ReactNode
  className?: string
}

export default function Heading({ level = 1, children, className = '' }: HeadingProps) {
  const sizeStyles = {
    1: 'text-4xl font-bold',
    2: 'text-3xl font-bold',
    3: 'text-2xl font-semibold',
    4: 'text-xl font-semibold',
    5: 'text-lg font-medium',
    6: 'text-base font-medium'
  }

  const baseClass = `text-gray-900 ${sizeStyles[level]} ${className}`

  switch (level) {
    case 1:
      return <h1 className={baseClass}>{children}</h1>
    case 2:
      return <h2 className={baseClass}>{children}</h2>
    case 3:
      return <h3 className={baseClass}>{children}</h3>
    case 4:
      return <h4 className={baseClass}>{children}</h4>
    case 5:
      return <h5 className={baseClass}>{children}</h5>
    case 6:
      return <h6 className={baseClass}>{children}</h6>
    default:
      return <h1 className={baseClass}>{children}</h1>
  }
}
