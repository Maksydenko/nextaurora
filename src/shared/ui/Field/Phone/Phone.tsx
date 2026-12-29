'use client'

import { type ReactNode, useState } from 'react'

import { clsx } from 'clsx'
import type {
  FieldValues,
  Path,
  PathValue,
  RegisterOptions,
  UseFormReturn
} from 'react-hook-form'
import PhoneInputWithCountrySelect, {
  type Country,
  getCountries,
  getCountryCallingCode
} from 'react-phone-number-input'

import s from './Phone.module.scss'

import 'react-phone-number-input/style.css'

const findCountryByPhone = (phone?: string): Country | undefined => {
  if (!phone) {
    return
  }

  const countryCode = phone.slice(1).split(' ')[0]

  return getCountries().find(
    country => getCountryCallingCode(country) === countryCode
  )
}

interface PhoneProps<T extends FieldValues> {
  'aria-describedby'?: string
  className?: string
  formReturn: UseFormReturn<T>
  maxLength?: number
  name: Path<T>
  options?: RegisterOptions<T>
  placeholder?: string
  required?: boolean
}

export const Phone = <T extends FieldValues>({
  'aria-describedby': ariaDescribedBy,
  className,
  formReturn,
  maxLength,
  name,
  options,
  placeholder,
  required,
  ...rest
}: PhoneProps<T>): ReactNode => {
  const {
    formState: { errors },
    register,
    setValue,
    trigger,
    watch
  } = formReturn

  const {
    // eslint-disable-next-line unused-imports/no-unused-vars
    onChange,
    ...restRegister
  } = register(name, options)
  const phoneValue = watch(name) as string | undefined
  const [currentCountry, setCurrentCountry] = useState(() =>
    findCountryByPhone(phoneValue)
  )
  const [prevPhoneValue, setPrevPhoneValue] = useState(phoneValue)

  /**
   * Keeps the flag selector in sync with the dial code during render, not in an effect.
   * The last matched country stays when the value is empty or its code is unknown.
   */
  if (phoneValue !== prevPhoneValue) {
    setPrevPhoneValue(phoneValue)

    const matchedCountry = findCountryByPhone(phoneValue)

    if (matchedCountry) {
      setCurrentCountry(matchedCountry)
    }
  }

  const control = (
    <PhoneInputWithCountrySelect
      aria-describedby={ariaDescribedBy}
      aria-invalid={!!errors[name]}
      aria-required={Boolean(required ?? options?.required)}
      className={clsx(s.phone, className)}
      defaultCountry={currentCountry}
      disabled={options?.disabled}
      id={name}
      maxLength={maxLength}
      placeholder={placeholder}
      value={phoneValue}
      international
      onChange={value => {
        setValue(name, value as PathValue<T, Path<T>>)
        void trigger(name)
      }}
      {...rest}
      {...restRegister}
    />
  )

  return control
}
