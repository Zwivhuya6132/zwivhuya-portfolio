import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const RouterContext = createContext(null)
const baseUrl = import.meta.env.BASE_URL

function normalizePath(path) {
  const normalized = path.replace(/^#/, '').replace(/\/+$/, '')
  return normalized.startsWith('/') ? normalized || '/' : `/${normalized}`
}

function getHashPath() {
  return normalizePath(window.location.hash.slice(1) || '/')
}

export function RouterProvider({ children }) {
  const [path, setPath] = useState(getHashPath)

  useEffect(() => {
    const handleHashChange = () => setPath(getHashPath())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const value = useMemo(() => ({
    path,
    navigate(to) {
      const nextPath = normalizePath(to)
      if (nextPath === path) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      window.location.hash = nextPath
    },
  }), [path])

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  return useContext(RouterContext)
}

export function Link({ to, onClick, children, ...props }) {
  const { navigate } = useRouter()

  return (
    <a
      href={`${baseUrl}#${normalizePath(to)}`}
      onClick={(event) => {
        onClick?.(event)
        if (
          !event.defaultPrevented &&
          event.button === 0 &&
          !event.metaKey &&
          !event.ctrlKey &&
          !event.shiftKey &&
          !event.altKey
        ) {
          event.preventDefault()
          navigate(to)
        }
      }}
      {...props}
    >
      {children}
    </a>
  )
}
