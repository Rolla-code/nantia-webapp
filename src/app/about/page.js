import { Footprints } from 'lucide-react'

export default function AboutPage() {
return (
<div className="max-w-5xl mx-auto px-4 py-16 space-y-12">
<div className="text-center">
<h1 className="text-5xl font-bold text-gray-800 mb-4">About Nantia</h1>
<p className="text-xl text-amber-600 font-semibold">Where Culture Connects</p>
</div>

<section>
<h2 className="text-3xl font-bold text-gray-800 mb-4">Our Story</h2>
<p className="text-gray-700 leading-relaxed mb-4">
At Nantia, we believe that the most powerful journeys are those that connect people, not just places.
Rooted in the heart of Ghana's warmth and hospitality, Nantia creates meaningful cross-cultural experiences
that allow visitors, volunteers, and locals to learn from one another, share stories, and grow together.
</p>
<p className="text-gray-700 leading-relaxed mb-4">
We go beyond travel—we build relationships. Whether you're joining us as a volunteer eager to give back
or as a traveller seeking to immerse yourself in authentic Ghanaian life, Nantia offers a space where
every meal shared, every conversation exchanged, and every cultural encounter becomes a bridge between worlds.
</p>
<p className="text-gray-700 leading-relaxed mb-4">
Our programs combine warm family hospitality, community engagement, and rich cultural exploration.
From homestays and guesthouse accommodations to hands-on volunteer placements and guided cultural tours,
every Nantia experience is designed to celebrate the beauty of connection between people, traditions, and purpose.
</p>
<p className="text-gray-700 leading-relaxed">
Through our commitment to authenticity, respect, and collaboration, we aim to cultivate global understanding
while empowering local communities. With Nantia, you don't just visit Ghana—you become part of it.
</p>
</section>

<section className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-2xl">
<h2 className="text-3xl font-bold text-gray-800 mb-6">Mission & Vision</h2>
<p className="text-gray-700 leading-relaxed">
Our mission is to connect global travelers and volunteers with authentic Ghanaian communities through
meaningful cultural experiences, safe and welcoming accommodation, and impactful community partnerships.
We create enriching journeys that support local development, deepen cultural understanding, and allow
every visitor to experience Ghana in a way that is real, respectful, and transformative.
</p>
</section>

<section>
<h2 className="text-3xl font-bold text-gray-800 mb-4">Our Roots</h2>
<p className="text-gray-700 leading-relaxed mb-4">
Our story began long before Nantia officially existed.
</p>
<p className="text-gray-700 leading-relaxed mb-4">
Since 2013, our family has opened its home to visitors, volunteers, and travellers from around the world—
sharing meals, stories, and everyday Ghanaian life. Visitor after visitor, year after year, we watched
strangers become family and stories turn into memories. We saw how deeply people connect when they are
welcomed not as tourists, but as part of a community.
</p>
<p className="text-gray-700 leading-relaxed mb-4">
What started as a simple act of hospitality evolved into a meaningful tradition of connection.
Every visitor brought a new story, a new friendship, a new piece of the world into our home.
</p>
<p className="text-gray-700 leading-relaxed font-semibold">
Nantia was born from that spirit—a way to extend our family's warmth and Ghana's rich culture
to even more people across the world.
</p>
</section>

<div className="text-center pt-8">
<Footprints size={60} className="mx-auto text-amber-500 mb-4" />
<p className="text-2xl font-bold text-gray-800">Nantia — Where Culture Connects</p>
</div>
</div>
)
}