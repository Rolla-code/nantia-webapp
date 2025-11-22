import Link from 'next/link'

export default function StayPage() {
return (
<div className="max-w-6xl mx-auto px-4 py-16">
<div className="text-center mb-12">
<h1 className="text-5xl font-bold text-gray-800 mb-4">Stay With Us</h1>
<p className="text-xl text-gray-600 max-w-3xl mx-auto">
Whether you prefer a family homestay or a cozy guesthouse, Nantia ensures comfort, safety,
and a real connection to Ghanaian daily life.
</p>
</div>

<div className="grid md:grid-cols-2 gap-8 mb-12">
<div className="bg-white rounded-2xl shadow-xl overflow-hidden">
<div className="h-64 bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
<span className="text-8xl">🏠</span>
</div>
<div className="p-8" >
<h3 className="text-3xl font-bold text-gray-800 mb-4">Host Family Stay</h3>
<p className="text-gray-700 mb-4 leading-relaxed">
Live with a welcoming Ghanaian family, share 2 meals daily, and experience authentic community life.
This is where connections are deepest.
</p>
<ul className="space-y-2 text-gray-700">
<li className="flex items-center gap-2"><span className="text-orange-500">✓</span> 2 meals per day</li>
<li className="flex items-center gap-2"><span className="text-orange-500">✓</span> Private or shared room</li>
<li className="flex items-center gap-2"><span className="text-orange-500">✓</span> Full community integration</li>
<li className="flex items-center gap-2"><span className="text-orange-500">✓</span> Cultural exchange</li>
</ul>
</div>
</div>

<div className="bg-white rounded-2xl shadow-xl overflow-hidden">
<div className="h-64 bg-gradient-to-br from-blue-400 to-teal-500 flex items-center justify-center">
<span className="text-8xl">🏡</span>
</div>
<div className="p-8">
<h3 className="text-3xl font-bold text-gray-800 mb-4">Guesthouse Stay</h3>
<p className="text-gray-700 mb-4 leading-relaxed">
Enjoy private comfort with optional meals in a peaceful setting. Perfect for those who want
more independence while staying connected.
</p>
<ul className="space-y-2 text-gray-700">
<li className="flex items-center gap-2"><span className="text-orange-500">✓</span> Private accommodation</li>
<li className="flex items-center gap-2"><span className="text-orange-500">✓</span> Optional meal plans</li>
<li className="flex items-center gap-2"><span className="text-orange-500">✓</span> Peaceful environment</li>
<li className="flex items-center gap-2"><span className="text-orange-500">✓</span> Local support available</li>
</ul>
</div>
</div>
</div>

<div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-12 rounded-2xl text-center shadow-xl">
<h3 className="text-3xl font-bold mb-4">Why Our Stays Are Different</h3>
<p className="text-2xl mb-6">&quot; It&apos; s not just accommodation — it&apos; s family.&quot; </p>
<Link
href="/packages"
className="inline-block bg-white text-orange-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-100 transition-all shadow-lg"
>
See how your stay fits into a full experience → View Packages
</Link>
</div>
</div>
)
}