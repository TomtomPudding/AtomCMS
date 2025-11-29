import { TextareaHTMLAttributes } from 'react'

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean
}

export default function TextArea({ error = false, className = '', ...props }: TextAreaProps) {
  const baseStyles = 'w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 bg-white resize-y'
  const errorStyles = error 
    ? 'border-red-300 focus:border-red-500 focus:ring-red-200' 
    : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-200 hover:border-gray-400'

  return (
    <textarea 
      className={`${baseStyles} ${errorStyles} ${className}`}
      {...props}
    />
  )
}
