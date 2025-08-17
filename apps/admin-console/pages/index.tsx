import React from 'react'
import ThemeToggle from '../theme/ThemeToggle'

export default function Home(){
  return (
    <main style={{fontFamily:'Inter,system-ui,Arial',padding:24}}>
      <h1>NeoPoS Admin</h1>
      <ThemeToggle/>
      <ul>
        <li>Catalog (items, categories, images)</li>
        <li>Printers & Routing</li>
        <li>KDS stations</li>
        <li>Promotions & Recipes</li>
      </ul>
    </main>
  )
}
