import Link from 'next/link'
import { Heart } from 'lucide-react'

export default function ProgramsPage() {
const programs = [
{
icon: '🤝',
title: 'Volunteer Programs',
description: 'Placements in schools, orphanages, health centers, and community projects where you can make a real difference.',
},
{
icon: '🎨',
title: 'Cultural Immersion Experiences',
description: 'Cooking, drumming, bead-making, shea butter workshops, language mini-lessons, and authentic cultural exchanges.',
},
{
icon: '🗺️',
title: 'Guided Tours & Excursions',
description: 'Cape Coast, Kakum National Park, Mole, Accra, Volta Region, Northern Ghana, and more destinations across the country.',
},
]

return (
<div className="max-w-6xl mx-auto px-4 py-16">
<div className="text-center mb-12">
<h1 className="text-5xl font-bold text-gray-800 mb-4">Programs & Experiences</h1>
<p className="text-xl text-gray-600">Discover the kinds of experiences Nantia offers</p>
</div>

<div className="grid md:grid-cols-3 gap-8 mb-16">
{programs.map((program, idx) => (
<div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border-t-4 border-amber-400">
<div className="text-6xl mb-4">{program.icon}</div>
<h3 className="text-2xl font-bold text-gray-800 mb-4">{program.title}</h3>
<p className="text-gray-700 leading-relaxed">{program.description}</p>
</div>
))}
</div>

<div className="bg-gradient-to-br from-orange-50 to-amber-50 p-12 rounded-2xl text-center">
<Heart size={48} className="mx-auto text-orange-500 mb-4" />
<h3 className="text-3xl font-bold text-gray-800 mb-4">Community Impact</h3>
<p className="text-xl text-gray-700 mb-6">
Every experience supports local communities and cultural preservation.
</p>
<Link
href="/packages"
className="inline-block bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition-all shadow-lg"
>
See how it all comes together → Explore Our Packages
</Link>
</div>
</div>
)
}