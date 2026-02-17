'use client'

import { useState, useRef, useEffect } from 'react'

interface CustomSelectProps {
  id: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLSelectElement> | { target: { name: string; value: string } }) => void
  options: { value: string; label: string }[]
  placeholder?: string
  className?: string
}

export default function CustomSelect({
  id,
  name,
  value,
  onChange,
  options,
  placeholder = 'Sélectionnez une option',
  className = '',
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [focusedIndex, setFocusedIndex] = useState(-1)
  const selectRef = useRef<HTMLDivElement>(null)
  const listboxRef = useRef<HTMLUListElement>(null)

  const selectedOption = options.find((opt) => opt.value === value)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (selectRef.current && !selectRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setFocusedIndex(-1)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  const handleSelect = (optionValue: string) => {
    onChange({ target: { name, value: optionValue } })
    setIsOpen(false)
    setFocusedIndex(-1)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      setIsOpen(!isOpen)
    } else if (e.key === 'Escape') {
      setIsOpen(false)
      setFocusedIndex(-1)
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (!isOpen) {
        setIsOpen(true)
      } else {
        setFocusedIndex((prev) => (prev < options.length - 1 ? prev + 1 : prev))
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (isOpen) {
        setFocusedIndex((prev) => (prev > 0 ? prev - 1 : 0))
      }
    }
  }

  useEffect(() => {
    if (focusedIndex >= 0 && listboxRef.current) {
      const focusedElement = listboxRef.current.children[focusedIndex] as HTMLElement
      if (focusedElement) {
        focusedElement.scrollIntoView({ block: 'nearest' })
      }
    }
  }, [focusedIndex])

  useEffect(() => {
    if (isOpen && focusedIndex >= 0) {
      const handleEnter = (e: KeyboardEvent) => {
        if (e.key === 'Enter' && focusedIndex >= 0) {
          handleSelect(options[focusedIndex].value)
        }
      }
      document.addEventListener('keydown', handleEnter)
      return () => document.removeEventListener('keydown', handleEnter)
    }
  }, [isOpen, focusedIndex])

  return (
    <div ref={selectRef} className={`relative ${className}`}>
      {/* Select trigger */}
      <button
        type="button"
        id={id}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        onKeyDown={handleKeyDown}
        className="w-full rounded-xl border border-black/10 px-4 py-4 text-sm outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/30 transition-all bg-white text-left flex items-center justify-between"
      >
        <span className={value ? 'text-neutral-900' : 'text-neutral-500'}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <svg
          className={`w-5 h-5 text-neutral-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Hidden input for form submission */}
      <input type="hidden" name={name} value={value} />

      {/* Dropdown menu */}
      {isOpen && (
        <ul
          ref={listboxRef}
          role="listbox"
          className="absolute z-50 w-full mt-1 bg-white border border-black/10 rounded-xl shadow-lg max-h-60 overflow-auto py-1 focus:outline-none"
        >
          {options.map((option, index) => (
            <li
              key={option.value}
              role="option"
              aria-selected={value === option.value}
              onClick={() => handleSelect(option.value)}
              onMouseEnter={() => setFocusedIndex(index)}
              className={`px-4 py-3 text-sm cursor-pointer transition-colors duration-150 ${
                value === option.value
                  ? 'bg-accent/10 text-accent font-medium'
                  : 'text-neutral-900'
              } ${
                focusedIndex === index
                  ? 'bg-accent text-white'
                  : 'hover:bg-accent hover:text-white'
              }`}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
