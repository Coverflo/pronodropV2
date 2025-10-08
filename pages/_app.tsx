import '../app/globals.css?v=2'
import Layout from '@/components/layout'
import type { AppProps } from 'next/app'
 
export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <Layout>
        <Component {...pageProps} />
    </Layout>
  )
}

import { Bricolage_Grotesque, Poppins } from "next/font/google";

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--bricolage-grotesque",
  subsets: ["latin"],
  weight: "500",
  adjustFontFallback: false,        // ✅ évite l'erreur
  fallback: ["system-ui", "Arial"], // ✅ police de secours
});
