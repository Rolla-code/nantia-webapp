'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Footprints } from 'lucide-react'

export default function Navigation() {
const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
const pathname = usePathname()

const navItems = [
{ name: 'Home', path: '/' },
{ name: 'About Us', path: '/about' },
{ name: 'Programs', path: '/programs' },
{ name: 'Stay With Us', path: '/stay' },
{ name: 'Packages', path: '/packages' },
{ name: 'Stories', path: '/stories' },
{ name: 'Contact', path: '/contact' },
]

return (
<nav className="bg-gradient-to-r from-amber-500 via-orange-400 to-amber-400 text-gray-900 sticky top-0 z-50 shadow-xl">
<div className="max-w-7xl mx-auto px-4">
<div className="flex items-center justify-between h-20">
<Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
<Footprints size={40} className="text-orange-600" />
<div>
<h1 className="text-2xl font-bold text-gray-900">NANTIA</h1>
<p className="text-xs text-gray-800 tracking-wider">WHERE CULTURE CONNECTS</p>
</div>
</Link>

{/* Desktop Navigation */}
<div className="hidden lg:flex items-center gap-1">
{navItems.map((item) => (
<Link
key={item.path}
href={item.path}
className={`px-4 py-2 rounded-lg transition-all font-medium text-sm ${
pathname === item.path
? 'bg-gray-900 text-amber-400 shadow-lg'
: 'text-gray-900 hover:bg-orange-500 hover:text-white'
}`}
>
{item.name}
</Link>
))}
</div>

{/* Mobile Menu Button */}
<button
onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
className="lg:hidden p-2 hover:bg-orange-500 rounded-lg transition-colors"
>
{mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
</button>
</div>

{/* Mobile Menu */}
{mobileMenuOpen && (
<div className="lg:hidden pb-4 space-y-2">
{navItems.map((item) => (
<Link
key={item.path}
href={item.path}
onClick={() => setMobileMenuOpen(false)}
className={`block px-4 py-3 rounded-lg transition-all font-medium ${
pathname === item.path
? 'bg-gray-900 text-amber-400'
: 'text-gray-900 hover:bg-orange-500 hover:text-white'
}`}
>
{item.name}
</Link>
))}
</div>
)}
</div>
</nav>
)
}