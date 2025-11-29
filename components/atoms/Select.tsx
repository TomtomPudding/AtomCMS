import { SelectHTMLAttributes } from 'react'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean
  children: React.ReactNode
}

export default function Select({ error = false, className = '', children, ...props }: SelectProps) {
  const baseStyles = 'w-full p-2 border rounded-md focus:outline-none focus:ring-2'
  const errorStyles = error 
    ? 'border-red-500 focus:ring-red-500' 
    : 'border-gray-300 focus:ring-blue-500'

  return (
    <select 
      className={`${baseStyles} ${errorStyles} ${className}`}
      {...props}
    >
      {children}
    </select>
  )
}
