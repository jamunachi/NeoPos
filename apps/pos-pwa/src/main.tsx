import React from 'react'
import { createRoot } from 'react-dom/client'
function App(){
  return <div style={{fontFamily:'Inter,system-ui,Arial',padding:24}}><h1>NeoPoS — POS</h1></div>
}
createRoot(document.getElementById('root')!).render(<App/>)
if ('serviceWorker' in navigator) { navigator.serviceWorker.register('/sw.js') }
