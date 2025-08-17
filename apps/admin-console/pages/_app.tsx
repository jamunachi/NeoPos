import type { AppProps } from 'next/app'
import '../theme/theme.css'
import { ThemeProvider } from '../theme/ThemeProvider'

export default function App({ Component, pageProps }:AppProps){
  return <ThemeProvider><Component {...pageProps} /></ThemeProvider>
}
