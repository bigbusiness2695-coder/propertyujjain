/**
 * Ujjain Attractions & Places of Interest
 * Used across area pages, market report, investment guide, and homepage
 * for Local Authority / Topical Authority SEO signals.
 */
export const places = [
    {
        id: 'mahakaleshwar-temple',
        name: 'Mahakaleshwar Temple',
        type: 'Jyotirlinga / Temple',
        zone: 'mahakal-area',
        desc: 'One of the 12 Jyotirlingas of Lord Shiva and the spiritual heart of Ujjain. The ₹856 crore Mahakal Lok Corridor transformed this zone into a world-class pilgrim destination with 35–50% property appreciation.',
        impact: 'Highest commercial property demand zone in Ujjain',
    },
    {
        id: 'mahakal-lok-corridor',
        name: 'Mahakal Lok Corridor',
        type: 'Government Infrastructure',
        zone: 'mahakal-area',
        desc: '₹856 crore first-of-its-kind temple precinct development. Phase 1 complete  -  900m grand corridor with 108 pillars, murals, and pilgrim facilities. Phase 2 underway. Directly responsible for the 2023 price surge (28.9%).',
        impact: 'Phase 1: 35–50% appreciation. Phase 2 ongoing.',
    },
    {
        id: 'kal-bhairav-temple',
        name: 'Kal Bhairav Temple',
        type: 'Temple',
        zone: 'mahakal-area',
        desc: 'Ancient temple of Kal Bhairav, the guardian deity of Ujjain. Major draw for devotees and tourists throughout the year. Located near the central city zone.',
        impact: 'Tourism anchor for central city commercial demand',
    },
    {
        id: 'harsiddhi-temple',
        name: 'Harsiddhi Temple',
        type: 'Shakti Peeth / Temple',
        zone: 'mahakal-area',
        desc: 'One of the 51 Shakti Peethas and a major pilgrimage site. Located near Ram Ghat. Contributes to Ujjain\'s identity as a Panch Kroshi pilgrimage destination.',
        impact: 'Reinforces pilgrim economy and commercial land value near temple zone',
    },
    {
        id: 'ram-ghat',
        name: 'Ram Ghat (Shipra Ghat)',
        type: 'Sacred Riverfront',
        zone: 'shipra-vihar',
        desc: 'The primary confluence ghat on the Shipra River. The famous Simhastha Kumbh bathing takes place here. Evening Shipra Aarti is a major tourist draw. Shipra Vihar and nearby properties benefit from ghat proximity.',
        impact: 'Simhastha 2028 epicenter  -  ghat infrastructure spending raises nearby land values',
    },
    {
        id: 'mangalnath-temple',
        name: 'Mangalnath Temple',
        type: 'Temple / Astronomical Significance',
        zone: 'mahakal-area',
        desc: 'Believed to be the birthplace of Mars according to Vedic cosmology. Situated on the banks of Shipra. Important for Mangal Dosh remedies, drawing regular pilgrim traffic.',
        impact: 'Year-round pilgrimage traffic contributing to dharamshala/hotel demand',
    },
    {
        id: 'ved-shala',
        name: 'Vedh Shala (Observatory)',
        type: 'Historical / Astronomical',
        zone: 'freeganj',
        desc: 'One of the oldest astronomical observatories in India, built in the 18th century. Ujjain sits on the Tropic of Cancer and historically served as the Prime Meridian of India.',
        impact: 'Academic tourism and heritage tourism demand near Freeganj',
    },
    {
        id: 'gopal-mandir',
        name: 'Gopal Mandir',
        type: 'Temple / Heritage',
        zone: 'freeganj',
        desc: 'A magnificent 19th-century temple in the heart of Ujjain\'s market area, known for its silver-plated doors. Located in the commercial center of Freeganj.',
        impact: 'Footfall driver for Freeganj commercial properties',
    },
    {
        id: 'kaliadeh-palace',
        name: 'Kaliadeh Palace',
        type: 'Heritage Palace',
        zone: 'shipra-vihar',
        desc: 'A 15th-century palace situated on a river island in the Shipra. Built by the Sultan of Mandu, it is one of the most important heritage structures of Ujjain  -  a growing tourism attraction.',
        impact: 'Heritage tourism expansion near Shipra Vihar corridor',
    },
    {
        id: 'sandipani-ashram',
        name: 'Sandipani Ashram',
        type: 'Spiritual Heritage',
        zone: 'dewas-road',
        desc: 'The ancient ashram where Lord Krishna, Balrama, and Sudama are believed to have received their education. A major spiritual landmark that adds to Ujjain\'s identity as a city of divine significance.',
        impact: 'Reinforces Ujjain\'s spiritual brand, boosting overall city demand',
    },
    {
        id: 'chintaman-ganesh',
        name: 'Chintaman Ganesh Temple',
        type: 'Temple',
        zone: 'agar-road',
        desc: 'One of the most revered Ganesh temples in India. Located on Agar Road, it draws millions of devotees, especially on Ganesh Chaturthi. The temple\'s presence supports commercial and residential demand on Agar Road.',
        impact: 'Year-round pilgrimage traffic on Agar Road corridor',
    },
    {
        id: 'gadkalika-temple',
        name: 'Gadkalika Temple',
        type: 'Temple / Shakti Shrine',
        zone: 'mahakal-area',
        desc: 'An ancient temple dedicated to Goddess Gadkalika, the patron deity of the poet Kalidasa. One of the lesser-known but deeply revered shrines in Ujjain.',
        impact: 'Part of Ujjain\'s pilgrimage circuit  -  reinforces Mahakal area commercial demand',
    },
    {
        id: 'bhartrihari-caves',
        name: 'Bhartrihari Caves',
        type: 'Heritage / Spiritual',
        zone: 'nagziri',
        desc: 'Ancient cave meditation complex associated with the philosopher-poet Bhartrihari. A serene spiritual site attracting heritage and spiritual tourists to Ujjain\'s periphery.',
        impact: 'Heritage trail expands tourism beyond the primary temple zone',
    },
];

/**
 * Corridor analysis  -  for investment and area pages
 */
export const corridors = [
    {
        name: 'Dewas Road Corridor',
        areas: ['Dewas Road', 'Adarsh Nagar', 'Nagziri', 'Daudkhedi'],
        projects: ['Tirupati Silicon City', 'RA Classic', 'Shivalik Garden'],
        rationale: 'Fastest-growing corridor: education belt, township launches, Simhastha infra push, city expansion direction. Rates rose from ₹2,000/sqft (2020) to ₹4,500/sqft (2026). Projected ₹7,000–8,000 by 2028.',
        entry: '₹2,500–₹4,500/sqft',
        upside: '★★★★★  -  High',
    },
    {
        name: 'Indore Road Corridor',
        areas: ['Indore Road', 'Tirupati Silicon City ext.', 'Tapobhoomi'],
        projects: ['Tirupati Silicon City Extension', 'RA Premium Villas', 'Tirupati Infinity'],
        rationale: 'Pre-Metro play. Developer sites explicitly position Indore Road as "prime investment". Metro reduces Indore-Ujjain travel to 30 minutes. Regional integration with Indore\'s economy pulls capital and professional buyers.',
        entry: '₹3,000–₹5,000/sqft',
        upside: '★★★★★  -  Very High (Metro Catalyst)',
    },
    {
        name: 'Mahakal / Central Tourist Zone',
        areas: ['Mahakal Area', 'Freeganj', 'Begambagh'],
        projects: ['Commercial shops near Mahakal Lok'],
        rationale: 'Mahakal Lok Phase 1 created the highest single-year appreciation (28.9% in 2023). Phase 2 continues. Pilgrim economy: dharamshalas, hotels, cafes, restaurants near temple zone are in permanent scarcity.',
        entry: '₹5,000–₹9,000/sqft',
        upside: '★★★★  -  Premium (Limited Supply)',
    },
    {
        name: 'Premium Residential Cluster',
        areas: ['Nanakheda', 'Vasant Vihar', 'Sethi Nagar', 'Rishi Nagar'],
        projects: ['Tirupati Crystal Premium', 'Tirupati Vista Park'],
        rationale: 'MagicBricks and 99acres consistently list these as top buyer-preference localities. Stable 10–15% annual appreciation. Strong livability scores (schools, malls, hospitals). Family end-user demand.',
        entry: '₹3,200–₹5,500/sqft',
        upside: '★★★★  -  Stable Premium Growth',
    },
];

