'use client'

import { type JSX, useMemo } from 'react'

import { clsx } from 'clsx'
import { useTimer } from 'react-timer-hook'

import { useMounted } from '@/shared/lib'

import s from './Timer.module.scss'

/**
 * Unit labels shown next to the timer values.
 */
export interface TimerLabels {
  day: string
  hour: string
  minute: string
  second: string
}

type UseTimerOptions = Parameters<typeof useTimer>[0]

const DEFAULT_LABELS: TimerLabels = {
  day: 'd',
  hour: 'h',
  minute: 'm',
  second: 's'
}

/**
 * Props for `Timer`. Accepts all `useTimer` options, and omitted labels use the
 * default ones.
 */
export type TimerProps = UseTimerOptions & {
  className?: string
  labels?: Partial<TimerLabels>
}

export const Timer = ({
  className,
  labels: labelsProp,
  ...timerProps
}: TimerProps): JSX.Element => {
  /**
   * `react-timer-hook` output differs between SSR and CSR; gating avoids a hydration mismatch.
   */
  const isMounted = useMounted()
  const labels = useMemo(
    () => ({ ...DEFAULT_LABELS, ...labelsProp }),
    [labelsProp]
  )

  const { days, hours, minutes, seconds } = useTimer({ ...timerProps })

  return (
    <div className={clsx(className, s.timer)}>
      <div className={s.timer__body}>
        {isMounted && (
          <>
            <div className={s.timer__count}>
              <p className={s.timer__value}>{days}</p>

              <p className={s.timer__label}>{labels.day}</p>
            </div>

            <div className={s.timer__count}>
              <p className={s.timer__value}>{hours}</p>

              <p className={s.timer__label}>{labels.hour}</p>
            </div>

            <div className={s.timer__count}>
              <p className={s.timer__value}>{minutes}</p>

              <p className={s.timer__label}>{labels.minute}</p>
            </div>

            <div className={s.timer__count}>
              <p className={s.timer__value}>{seconds}</p>

              <p className={s.timer__label}>{labels.second}</p>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
