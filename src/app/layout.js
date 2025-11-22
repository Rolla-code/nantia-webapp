import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
title: 'Nantia - Where Culture Connects',
description: 'Experience authentic Ghanaian culture through meaningful connections',
}

export default function RootLayout({ children }) {
return (
<html lang="en">
<body className={inter.className}>
<Navigation />
<main className="min-h-screen">
{children}
</main>
<Footer />
</body>
</html>
)
}
