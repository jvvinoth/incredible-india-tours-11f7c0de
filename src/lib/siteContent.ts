export interface Itinerary {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  priceFrom: string;
  bestTime: string;
  image: string;
  tag: string;
  cities: string[];
  highlights: string[];
  accommodationType: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  avatarText: string;
  itineraryName: string;
  rating: number;
  date: string;
  quote: string;
  fullReview: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string; // Map to Lucide icon string
}

export interface FAQ {
  question: string;
  answer: string;
}

export const siteContent = {
  meta: {
    title: "Incredible India Tours | Curated Private Journeys & Local Expertise",
    description: "Bespoke, end-to-end travel planners for international and NRI families, couples, and groups. Premium vehicles, English-speaking local guides, and carefully vetted high-quality heritage stays.",
  },
  general: {
    phonePlaceholder: "+91 98765 43210",
    phoneDisplay: "+91-98765-43210",
    emailPlaceholder: "expert@incredibleindiatours.co",
    address: "204, Devika Tower, Nehru Place, New Delhi, India 110019",
    whatsappLink: "https://wa.me/919876543210?text=Hi%20Incredible%20India%20Tours%2C%20I%27d%20like%20to%20plan%20a%20private%20trip%20to%20India.",
  },
  hero: {
    eyebrow: "Curated India journeys, planned by locals",
    title: "Discover your India — we handle every single detail.",
    subtext: "Incredible India Tours designs bespoke, stress-free, end-to-end trips for international and NRI travellers. From original concept to airport drop, every hotel stay, private premium vehicle transfer, and custom experiences is overseen by our on-the-ground expert team.",
    ctaPrimary: "Get a free custom quote",
    ctaSecondary: "Chat on WhatsApp",
    reassuranceText: "Tell us what you like — a local travel specialist will design a curated custom itinerary within 24 hours.",
    trustStrip: {
      headline: "Trusted by couples, families, and solo travellers from 25+ countries",
      badges: [
        { label: "4.8/5 Rated on TripAdvisor", text: "Verified reviews" },
        { label: "24/7 Dedicated WhatsApp Support", text: "Real-time assistance" },
        { label: "Vetted Heritage & 5-Star Stays", text: "Zero compromises" },
        { label: "English-Speaking Local Guides", text: "Expert storytellers" },
      ]
    },
    sampleCard: {
      label: "Most Requested Highlights",
      title: "Delhi, Agra & Rajasthan Heritage",
      route: "7 Nights • Delhi · Taj Mahal (Agra) · Jaipur · Udaipur Oasis",
      inclusions: [
        "Private executive car with your own trusted driver",
        "Handpicked palatial boutique heritage stays",
        "Expert guided visits & sunrise monument access"
      ],
      price: "From USD $1,350 per person"
    }
  },
  itineraries: [
    {
      id: "golden-triangle-lakes",
      title: "Classic Golden Triangle & Lake Palaces",
      subtitle: "The definitive route covering royal palaces, modern capitals, and the monument of eternal love.",
      duration: "8 Days / 7 Nights",
      priceFrom: "$1,350",
      bestTime: "October — April",
      tag: "Cultural Classic",
      image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
      cities: ["Delhi", "Agra", "Jaipur", "Udaipur"],
      highlights: [
        "Behold the Taj Mahal at sunrise with our private expert historian guide",
        "Wander through Jaipur’s pink-tinted Amber Fort and astronomical observatory",
        "Private boat cruise on the tranquil waters of Lake Pichola in Udaipur",
        "Savor home-style Rajasthani cuisine at a private nobleman estate"
      ],
      accommodationType: "Regal Heritage Havelis & Curated 4/5-star Properties"
    },
    {
      id: "kerala-tropical-slow-travel",
      title: "Kerala Backwaters & Tropical Spice Hills",
      subtitle: "A soothing nature-focused journey through wild spice forests, mist-veiled tea gardens, and pristine lagoons.",
      duration: "10 Days / 9 Nights",
      priceFrom: "$1,480",
      bestTime: "September — May",
      tag: "Wellness & Nature",
      image: "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1200&q=80",
      cities: ["Cochin", "Munnar Tea Hills", "Thekkady", "Alleppey Backwaters"],
      highlights: [
        "Sleep on a private, beautifully-restored luxury backwater Kettuvallam (houseboat)",
        "Stroll through endless emerald hills of Organic Cardamom and Tea in Munnar",
        "Watch ancient Martial Arts ('Kalaripayattu') and Kathakali classical dance",
        "Deeply restorative traditional Ayurvedic massage session by trained professionals"
      ],
      accommodationType: "Luxury Jungle Resorts & Deluxe Eco-Lodges"
    },
    {
      id: "rajasthan-royal-citadels",
      title: "Royal Rajasthan Private Citadel Expedition",
      subtitle: "Journey deep into the Thar Desert, exploring mighty sand-toned fortresses, ancient stepwells, and artisan villages.",
      duration: "12 Days / 11 Nights",
      priceFrom: "$1,990",
      bestTime: "October — March",
      tag: "Grand Heritage",
      image: "https://images.unsplash.com/photo-1477587458883-47135fb6404d?auto=format&fit=crop&w=1200&q=80",
      cities: ["Jaipur", "Jodhpur Blue City", "Jaisalmer Desert", "Udaipur"],
      highlights: [
        "Camp in style beneath sparkling desert stars in a bespoke luxury tent",
        "Explore Jodhpur's towering Mehrangarh Fort rising 400 feet above the blue streets",
        "Take a scenic private jeep safari to traditional Bishnoi weaver hamlets",
        "Stay at former royal residences restored into breathtaking boutique stays"
      ],
      accommodationType: "Authentic Palace Stays & Desert Glamping Camps"
    },
    {
      id: "sacred-ganges-spiritual",
      title: "Sacred Ganges & Ancient Temples",
      subtitle: "A profoundly spiritual tour taking you into the soul of India via eternal rituals and ancient architectural marvels.",
      duration: "9 Days / 8 Nights",
      priceFrom: "$1,250",
      bestTime: "September — April",
      tag: "Spiritual & Soulful",
      image: "https://images.unsplash.com/photo-1561361531-99e224e7202c?auto=format&fit=crop&w=1200&q=80",
      cities: ["Delhi", "Varanasi Ganges", "Khajuraho", "Orchha"],
      highlights: [
        "Observe the hypnotic sunset Ganga Aarti oil lamp prayer ceremony from a private boat",
        "Witness Varanasi wake up at sunrise as millions of devotees greet the morning sun",
        "Trace the intricately carved historic stone temples of Khajuraho",
        "Explore the forgotten multi-tiered stone cenotaphs of medieval Orchha"
      ],
      accommodationType: "Quiet Boutique Havens alongside sacred views"
    }
  ] as Itinerary[],
  whyUs: {
    eyebrow: "The Boutique Difference",
    title: "Why demanding global travellers choose Incredible India Tours.",
    subtitle: "We don't sell pre-packaged bus tours with hundreds of strangers. We build custom, highly protective, privately driven memories with true local soul.",
    features: [
      {
        id: "vetted-stays",
        title: "100% Vetted Stays Only",
        description: "We inspect every single hotel, boutique haveli, and resort personally. No false online reviews, no surprises — only high safety, stellar hygiene, and heritage hospitality.",
        iconName: "Home"
      },
      {
        id: "private-transport",
        title: "Premium Air-Conditioned Fleets",
        description: "Get a dedicated, modern SUV or sedan for your entire journey. Our drivers are trained in clean road safety, English speaking, defensive driving, and helpful insights.",
        iconName: "Car"
      },
      {
        id: "obsessive-support",
        title: "24/7 Live WhatsApp Concierge",
        description: "Need a spontaneous dinner reservation, a translation fix, or a sudden schedule shift? Our Delhi-based head office chat support is live for you mid-trip.",
        iconName: "MessageSquare"
      },
      {
        id: "no-shopping-traps",
        title: "Zero Commission Shopping Stops",
        description: "Most agencies waste hours at high-pressure tourist sweatshops to get kickbacks. We actively ban this. Shop only where you ask, at real local artisan co-ops.",
        iconName: "ShoppingBag"
      },
      {
        id: "nri-friendly",
        title: "NRI & Multi-Gen Specialist",
        description: "Specializing in senior-citizen comfortable pacing, child-friendly dining choices, stroller-accessible landmarks, and root-finding journeys to homeland roots.",
        iconName: "Users"
      },
      {
        id: "artisan-guides",
        title: "Government-Licensed Historians",
        description: "Our guides do not read scripts. They are licensed historical scholars, local to each city, bringing the grand myths, kings, and architectural wonders to life.",
        iconName: "BookOpen"
      }
    ] as Feature[]
  },
  planner: {
    eyebrow: "Bespoke Journey Designer",
    title: "Plan your tailored dream itinerary.",
    subtitle: "Select your preferences. Our local route designers will customize a detailed proposal with stays, transit, and exact pricing for you within 24 hours.",
    steps: {
      travelers: {
        title: "Who is travelling with you?",
        options: [
          { value: "couple", label: "Couple / Partners", icon: "Heart" },
          { value: "family", label: "Family with Kids", icon: "Baby" },
          { value: "solo", label: "Solo Traveller", icon: "User" },
          { value: "group", label: "Small Group (4+)", icon: "Users" }
        ]
      },
      duration: {
        title: "What is your target trip duration?",
        options: [
          { value: "short", label: "1 to 7 Days", sub: "Quick Highlights" },
          { value: "medium", label: "8 to 14 Days", sub: "Classic Explorations" },
          { value: "long", label: "15+ Days", sub: "Immersive Discovery" }
        ]
      },
      interests: {
        title: "Select your key interests (Pick multiple)",
        options: [
          { value: "heritage", label: "Palaces, Forts & History" },
          { value: "wildlife", label: "Tiger Safaris & Wildlife" },
          { value: "wellness", label: "Ayurveda, Yoga & Wellness" },
          { value: "spiritual", label: "Eternal Temples & Rituals" },
          { value: "culinary", label: "Local Food, Spices & Tea" },
          { value: "offbeat", label: "Rural Art & Artisan Villages" }
        ]
      },
      budget: {
        title: "Estimated land budget per person (excluding international flights)",
        options: [
          { value: "classic", label: "$1,200 — $2,000", sub: "Premium Heritage Havelis, private car" },
          { value: "luxury", label: "$2,000 — $4,000", sub: "Historic Real Palaces, expert services" },
          { value: "ultra", label: "$4,000+", sub: "World-class properties (Oberoi, Taj Hotels)" }
        ]
      }
    }
  },
  stories: {
    eyebrow: "Traveller Stories",
    title: "Experiences of a lifetime.",
    subtitle: "We have had the honor of welcoming couples, multi-generational families, and single explorers from Chicago, London, Sydney, and beyond.",
    reviews: [
      {
        id: "rev-1",
        name: "Clara & Arthur Vance",
        location: "London, United Kingdom",
        avatarText: "CV",
        itineraryName: "Classic Golden Triangle & Lake Palaces (8 Days)",
        rating: 5,
        date: "March 2024",
        quote: "An absolute dream. Having our own private SUV and driver (Vikram) made us feel secure and pampered throughout India.",
        fullReview: "We were highly apprehensive about visiting India in our late 60s, but Incredible India Tours created a flawless cocoon. Vikram, our driver, was a gentleman who kept cold bottled water, fresh fruit, and helpful advice at every turn. Our guide in Agra got us into the Taj Mahal before the massive crowds arrived, capturing photos we'll treasure forever. The heritage havelis selected were absolute boutique gems!"
      },
      {
        id: "rev-2",
        name: "The Khanna Family (3 Generations)",
        location: "Toronto, Canada",
        avatarText: "KF",
        itineraryName: "Custom Rajasthan Multi-Gen Journey (14 Days)",
        rating: 5,
        date: "December 2023",
        quote: "Unbelievable patience with our elders and extremely fun activities planned for the teenagers. Absolutely exceptional!",
        fullReview: "Traveling with 3 children and grandparents is tough, but this team adjusted the pace brilliantly. They ensured all hotels had low-step rooms and non-spicy dining recommendations. When my father left his camera in a Jaipur palace, the 24/7 WhatsApp concierge had it recovered and delivered to our hotel in Udaipur by dinner time. Outstanding service!"
      },
      {
        id: "rev-3",
        name: "Liam & Sarah Montgomery",
        location: "Sydney, Australia",
        avatarText: "LM",
        itineraryName: "Kerala Backwaters & Tropical Hills (10 Days)",
        rating: 5,
        date: "January 2024",
        quote: "The private houseboat in Alleppey was the highlight of our entire travel lives. Perfect hospitality, zero tourist-traps.",
        fullReview: "Every hotel on our Munnar and Kerala leg was hand-vetted and perfect. We loved that Incredible India Tours actively bans commission shopping stops. There was no pressure to purchase rugs or jewelry at inflated prices, leaving us to explore authentic village potters and local spice gardens in tranquility. Booking our next spiritual Varanasi tour with them is a no-brainer."
      }
    ] as Review[]
  },
  faq: {
    eyebrow: "Common Doubts Addressed",
    title: "Answers to your concerns",
    list: [
      {
        question: "How does the planning process actually work?",
        answer: "It is simple and collaborative. First, you fill out our custom planner form or drop us a WhatsApp text. Within 24 hours, one of our Delhi-based route experts will email you a complete day-by-day customized proposal. You review it, request changes (as many times as you want for free), and once you are thrilled, we lock it in with a secure deposit."
      },
      {
        question: "Is it safe to travel in India with your service?",
        answer: "Your safety is our absolute non-negotiable metric. Travelling with us means you never step into high-risk transit situations or un-vetted hotels. You have a dedicated private vehicle and a driver with you from morning until you check in at night. They act as your on-the-ground anchor. On top of that, our 24/7 live operations office tracks your vehicle coordinates in real-time."
      },
      {
        question: "How do you ensure food safety (avoiding 'Delhi Belly')?",
        answer: "We understand this is a major worry for first-time international visitors. We carefully curate a dynamic list of hygiene-tested restaurants in each city. Our drivers and guides will guide you exclusively to places with purified RO water filtration, freshly cooked high-turnover ingredients, and impeccable sanitation standards. We can accommodate vegan, gluten-free, and nut-allergy diets perfectly."
      },
      {
        question: "What is inclusive in the quoted land package rate?",
        answer: "Our pricing structure is completely transparent: it includes all high-end accommodations with breakfast (and lunch/dinner where mentioned), your private modern air-conditioned vehicle with all toll charges, interstate taxes, driver accommodation, state-licensed English guides, boat rides, and monument entry tickets. The only exclusions are international flights, visa fee, and personal discretionary tips."
      },
      {
        question: "How do changes/cancellations work once booked?",
        answer: "We provide highly flexible terms. Up to 30 days before departure, we allow full date-rescheduling for free (subject to seasonal hotel rate variations). Standard deposit fees apply for cancellations, which we keep as credits towards future trips valid for 2 full years."
      }
    ] as FAQ[]
  }
};
