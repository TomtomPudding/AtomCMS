import { ButtonHTMLAttributes } from 'react'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode
  children: React.ReactNode
  variant?: 'indigo' | 'cyan' | 'purple' | 'pink'
}

export default function IconButton({ 
  icon, 
  children, 
  variant = 'indigo',
  className = '',
  ...props 
}: IconButtonProps) {
  const variantStyles = {
    indigo: 'bg-white text-indigo-700 hover:bg-indigo-100 border-indigo-200',
    cyan: 'bg-white text-cyan-700 hover:bg-cyan-100 border-cyan-200',
    purple: 'bg-white text-purple-700 hover:bg-purple-100 border-purple-200',
    pink: 'bg-white text-pink-700 hover:bg-pink-100 border-pink-200'
  }

  return (
    <button
      type="button"
      className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium border shadow-sm ${variantStyles[variant]} ${className}`}
      {...props}
    >
      <span className="inline-flex items-center">
        {icon}
        <span className="ml-1">{children}</span>
      </span>
    </button>
  )
}
