import React from 'react'
import { ThemeContext } from './ThemeProvider'
export default function ThemeToggle(){
  const {state,setState} = React.useContext(ThemeContext)
  return (
    <div style={{display:'flex',gap:8,alignItems:'center'}}>
      <select value={state.mode} onChange={e=>setState({...state, mode:e.target.value as any})}>
        <option value="light">Light</option><option value="dark">Dark</option><option value="auto">Auto</option>
      </select>
      <select value={state.contrast} onChange={e=>setState({...state, contrast:e.target.value as any})}>
        <option value="normal">Normal</option><option value="high">High contrast</option>
      </select>
      <select value={state.preset} onChange={e=>setState({...state, preset:e.target.value as any})}>
        <option value="ocean">Ocean</option><option value="grape">Grape</option><option value="amber">Amber</option><option value="forest">Forest</option>
      </select>
    </div>
  )
}
