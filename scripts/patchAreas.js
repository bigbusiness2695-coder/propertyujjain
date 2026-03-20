import fs from 'fs';

const areasFile = 'src/data/areas.js';
let content = fs.readFileSync(areasFile, 'utf-8');

// Mapping categories to the new archetypes
const mapping = {
    'premium': ['geeta-colony', 'ved-nagar', 'mahananda-nagar', 'mahesh-vihar', 'pragati-nagar', 'arjun-nagar', 'muni-nagar', 'indira-nagar', 'alaknanda-nagar'],
    'vip': ['tirupati-vista-park', 'tirupati-silicon-city', 'tirupati-crystal'],
    'commercial': ['c21-mall-area'],
    'highway': ['adarsh-nagar', 'maksi-road'], // Adarsh Nagar is 'adarsh-nagar-dewas-road' ? Wait need to check exact slug.
    'affordable': ['lalpur', 'kanipura'],
    'outskirts': ['ujjain-outer-ring', 'shipra-vihar', 'badnagar-road', 'makdon-road']
};

const slugs = {
    'geeta-colony': '/images/archetype-premium.webp',
    'ved-nagar': '/images/archetype-premium.webp',
    'mahananda-nagar': '/images/archetype-premium.webp',
    'mahesh-vihar': '/images/archetype-premium.webp',
    'pragati-nagar': '/images/archetype-premium.webp',
    'arjun-nagar': '/images/archetype-premium.webp',
    'muni-nagar': '/images/archetype-premium.webp',
    'indira-nagar': '/images/archetype-premium.webp',
    'alaknanda-nagar': '/images/archetype-premium.webp',

    'tirupati-vista-park': '/images/archetype-vip.webp',
    'tirupati-silicon-city': '/images/archetype-vip.webp',
    'tirupati-crystal': '/images/archetype-vip.webp',

    'c21-mall-area': '/images/archetype-commercial.webp',

    'adarsh-nagar-dewas-road': '/images/archetype-highway.webp',
    'maksi-road': '/images/archetype-highway.webp',

    'lalpur': '/images/archetype-affordable.webp',
    'kanipura': '/images/archetype-affordable.webp',

    'ujjain-outer-ring': '/images/archetype-outskirts.webp',
    'shipra-vihar': '/images/archetype-outskirts.webp',
    'badnagar-road': '/images/archetype-outskirts.webp',
    'makdon-road': '/images/archetype-outskirts.webp'
};

// Simple Regex to inject img: '/images/X' if not present
for (const [slug, imgPath] of Object.entries(slugs)) {
    const rx = new RegExp(`(id:\\s*'${slug}'.*?\\n\\s*title:.*?\\n\\s*description:.*?\\n\\s*avgRate:.*?\\s*type:.*?,\\s*guidelineRate:.*?,\\n)`);
    // only if it doesn't already have img:
    if (content.match(rx) && !content.includes(imgPath)) {
        content = content.replace(rx, `$1    img: '${imgPath}',\n`);
    } else {
        // another attempt if property order differs
        const rx2 = new RegExp(`(id:\\s*'${slug}'.*?\\n(?:.*\\n){1,3}\\s*avgRate:.*?,)`);
        if (content.match(rx2) && !content.includes(imgPath)) {
            content = content.replace(rx2, `$1\n    img: '${imgPath}',`);
        }
    }
}

fs.writeFileSync(areasFile, content);
console.log('patched areas.js with new archetypes');
