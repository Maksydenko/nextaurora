'use client'

import {
  type JSX,
  type ReactNode,
  useCallback,
  useEffect,
  useState
} from 'react'

import { Header } from '@/widgets/header'
import { Sidebar } from '@/widgets/sidebar'

import { Breakpoint } from '@/shared/config'

import { usePathname } from '@/i18n/navigation'

import s from './AppShell.module.scss'

interface AppShellProps {
  children: ReactNode
}

export const AppShell = ({ children }: AppShellProps): JSX.Element => {
  const pathname = usePathname()
  /**
   * Pathname the sidebar was opened on; navigating away collapses it in the same render.
   */
  const [sidebarPathname, setSidebarPathname] = useState<null | string>(null)
  const isSidebarOpen = sidebarPathname === pathname

  const closeSidebar = useCallback(() => {
    setSidebarPathname(null)
  }, [])

  const changeSidebarOpen = useCallback(
    (isOpen: boolean) => {
      setSidebarPathname(isOpen ? pathname : null)
    },
    [pathname]
  )

  /**
   * Collapses the sidebar when the viewport crosses the desktop breakpoint.
   *
   * @remarks The mobile drawer is not used at `lg` and up; closing avoids a stale open state after resize.
   */
  useEffect(() => {
    const mq = window.matchMedia(
      `(min-width: ${String(Math.ceil(Breakpoint.LG))}px)`
    )

    const onChange = (): void => {
      if (mq.matches) {
        closeSidebar()
      }
    }

    mq.addEventListener('change', onChange)

    return () => mq.removeEventListener('change', onChange)
  }, [closeSidebar])

  return (
    <div className={s.appShell}>
      <Header />

      <div className={s.appShell__body}>
        <Sidebar
          isSidebarOpen={isSidebarOpen}
          onSidebarOpenChange={changeSidebarOpen}
        />

        <main className={s.appShell__main}>{children}</main>
      </div>
    </div>
  )
}
