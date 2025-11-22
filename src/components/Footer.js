import { Footprints } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
return (
<footer className="bg-gray-900 text-white py-12">
<div className="max-w-7xl mx-auto px-4">
<div className="grid md:grid-cols-4 gap-8 mb-8">
<div>
<div className="flex items-center gap-2 mb-4">
<Footprints size={32} className="text-amber-400" />
<div>
<h3 className="text-xl font-bold">Nantia</h3>
<p className="text-xs text-amber-400">WHERE CULTURE CONNECTS</p>
</div>
</div>
<p className="text-gray-400">
Your gateway to authentic Ghanaian culture and coastal beauty.
</p>
</div>

<div>
<h4 className="font-bold mb-4 text-amber-400">Quick Links</h4>
<div className="space-y-2">
<Link href="/" className="block text-gray-400 hover:text-amber-400 transition-colors">Home</Link>
<Link href="/packages" className="block text-gray-400 hover:text-amber-400 transition-colors">Packages</Link>
<Link href="/programs" className="block text-gray-400 hover:text-amber-400 transition-colors">Programs</Link>
<Link href="/about" className="block text-gray-400 hover:text-amber-400 transition-colors">About</Link>
</div>
</div>

<div>
<h4 className="font-bold mb-4 text-amber-400">Support</h4>
<div className="space-y-2">
<p className="text-gray-400 hover:text-amber-400 cursor-pointer transition-colors">FAQ</p>
<p className="text-gray-400 hover:text-amber-400 cursor-pointer transition-colors">Terms & Conditions</p>
<p className="text-gray-400 hover:text-amber-400 cursor-pointer transition-colors">Privacy Policy</p>
</div>
</div>

<div>
<h4 className="font-bold mb-4 text-amber-400">Connect</h4>
<div className="space-y-2">
<p className="text-gray-400">📱 +233 XX XXX XXXX</p>
<p className="text-gray-400">📧 info@nantia.com</p>
<p className="text-gray-400">📍 Saltpond, Ghana</p>
</div>
</div>
</div>

<div className="border-t border-gray-800 pt-8 text-center text-gray-400">
<p>&copy; 2025 Nantia - Where Culture Connects. All rights reserved.</p>
</div>
</div>
</footer>
)
}