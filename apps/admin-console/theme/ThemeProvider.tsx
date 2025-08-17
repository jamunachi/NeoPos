import React from 'react'
type ThemeState = { mode:'light'|'dark'|'auto', contrast:'normal'|'high', preset:'ocean'|'grape'|'amber'|'forest' }
const defaultState:ThemeState = { mode:'dark', contrast:'normal', preset:'grape' }
export const ThemeContext = React.createContext<{state:ThemeState, setState:(s:ThemeState)=>void}>({state:defaultState, setState:()=>{}})
export function ThemeProvider({children}:{children:React.ReactNode}){
  const [state,setState] = React.useState<ThemeState>(defaultState)
  const apply = (t:ThemeState)=>{
    const root = document.documentElement
    root.setAttribute('data-theme', t.mode)
    root.setAttribute('data-preset', t.preset)
    if (t.contrast==='high') root.setAttribute('data-contrast','high'); else root.removeAttribute('data-contrast')
    localStorage.setItem('neopos-theme', JSON.stringify(t))
  }
  React.useEffect(()=>{
    const saved = localStorage.getItem('neopos-theme')
    if (saved) { const v = JSON.parse(saved); setState(v); apply(v) } else { apply(defaultState) }
  },[])
  React.useEffect(()=>{ apply(state) },[state])
  return <ThemeContext.Provider value={{state,setState}}>{children}</ThemeContext.Provider>
}
