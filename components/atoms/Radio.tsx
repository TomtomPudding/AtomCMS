import { InputHTMLAttributes } from 'react'

interface RadioProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
}

export default function Radio({ label, className = '', ...props }: RadioProps) {
  return (
    <label className="flex items-center cursor-pointer">
      <input 
        type="radio"
        className={`mr-2 ${className}`}
        {...props}
      />
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  )
}
