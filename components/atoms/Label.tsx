interface LabelProps {
  htmlFor?: string
  required?: boolean
  children: React.ReactNode
  className?: string
}

export default function Label({ htmlFor, required = false, children, className = '' }: LabelProps) {
  return (
    <label 
      htmlFor={htmlFor}
      className={`block text-sm font-semibold text-gray-700 mb-2 ${className}`}
    >
      {children}
      {required && <span className="text-red-500 ml-1 font-bold">*</span>}
    </label>
  )
}
