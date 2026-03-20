import React from 'react';
import { Helmet } from 'react-helmet-async';

const SITE_URL = 'https://propertyujjain.com';
const PHONE = '+91-98266-44597';
const EMAIL = 'contact@propertyujjain.com';
const LAT = '23.1765';
const LNG = '75.7849';

export default function SchemaMarkup({ type, data = {} }) {

    const generateSchema = () => {
        switch (type) {

            /* ── Organization ── */
            case 'Organization':
                return {
                    '@context': 'https://schema.org',
                    '@type': 'Organization',
                    name: 'PropertyUjjain',
                    url: SITE_URL,
                    logo: {
                        '@type': 'ImageObject',
                        url: `${SITE_URL}/logo.png`,
                        width: 200,
                        height: 60,
                    },
                    contactPoint: {
                        '@type': 'ContactPoint',
                        telephone: PHONE,
                        contactType: 'customer service',
                        areaServed: 'IN',
                        availableLanguage: ['Hindi', 'English'],
                    },
                    sameAs: [
                        'https://www.facebook.com/propertyujjain',
                        'https://www.instagram.com/propertyujjain',
                        `https://wa.me/919826644597`,
                    ],
                };

            /* ── LocalBusiness / RealEstateAgent ── */
            case 'LocalBusiness':
                return {
                    '@context': 'https://schema.org',
                    '@type': ['RealEstateAgent', 'LocalBusiness'],
                    name: 'PropertyUjjain  -  Rajendra Kumawat',
                    alternateName: 'PropertyUjjain',
                    description:
                        'Trusted real estate consultant in Ujjain with 15+ years experience. Expert in buying, selling, and investing in property  -  plots, houses, flats, and commercial spaces across all Ujjain localities.',
                    url: SITE_URL,
                    logo: {
                        '@type': 'ImageObject',
                        url: `${SITE_URL}/logo.png`,
                        width: 200,
                        height: 60,
                    },
                    image: `${SITE_URL}/luxury_property_hero.webp`,
                    telephone: PHONE,
                    email: EMAIL,
                    priceRange: '₹₹–₹₹₹',
                    address: {
                        '@type': 'PostalAddress',
                        streetAddress: 'Freeganj',
                        addressLocality: 'Ujjain',
                        addressRegion: 'Madhya Pradesh',
                        postalCode: '456001',
                        addressCountry: 'IN',
                    },
                    geo: {
                        '@type': 'GeoCoordinates',
                        latitude: LAT,
                        longitude: LNG,
                    },
                    openingHoursSpecification: [
                        {
                            '@type': 'OpeningHoursSpecification',
                            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                            opens: '09:00',
                            closes: '20:00',
                        },
                    ],
                    areaServed: {
                        '@type': 'City',
                        name: 'Ujjain',
                        containedInPlace: {
                            '@type': 'State',
                            name: 'Madhya Pradesh',
                        },
                    },
                    hasMap: `https://www.google.com/maps/search/PropertyUjjain+Ujjain/@${LAT},${LNG},15z`,
                    sameAs: [
                        'https://www.facebook.com/propertyujjain',
                        'https://www.instagram.com/propertyujjain',
                        `https://wa.me/919826644597`,
                    ],
                    aggregateRating: {
                        '@type': 'AggregateRating',
                        ratingValue: '4.9',
                        reviewCount: '127',
                        bestRating: '5',
                        worstRating: '1',
                    },
                    founder: {
                        '@type': 'Person',
                        name: 'Rajendra Kumawat',
                        jobTitle: 'Senior Property Advisor',
                        telephone: PHONE,
                    },
                };

            /* ── BreadcrumbList ── */
            case 'BreadcrumbList':
                return {
                    '@context': 'https://schema.org',
                    '@type': 'BreadcrumbList',
                    itemListElement: (data.breadcrumbs || []).map((crumb, idx) => ({
                        '@type': 'ListItem',
                        position: idx + 1,
                        name: crumb.name,
                        item: `${SITE_URL}${crumb.url}`,
                    })),
                };

            /* ── FAQPage ── */
            case 'FAQPage':
                return {
                    '@context': 'https://schema.org',
                    '@type': 'FAQPage',
                    mainEntity: (data.faqs || []).map((faq) => ({
                        '@type': 'Question',
                        name: faq.question,
                        acceptedAnswer: {
                            '@type': 'Answer',
                            text: faq.answer,
                        },
                    })),
                };

            /* ── ItemList (for listing pages) ── */
            case 'ItemList':
                return {
                    '@context': 'https://schema.org',
                    '@type': 'ItemList',
                    name: data.name || 'Property Listings in Ujjain',
                    description: data.description || 'Verified property listings in Ujjain',
                    numberOfItems: (data.items || []).length,
                    itemListElement: (data.items || []).map((item, idx) => ({
                        '@type': 'ListItem',
                        position: idx + 1,
                        name: item.name,
                        url: `${SITE_URL}${item.url}`,
                    })),
                };

            /* ── RealEstateListing ── */
            case 'RealEstateListing':
                return {
                    '@context': 'https://schema.org',
                    '@type': 'RealEstateListing',
                    name: data.name,
                    description: data.description,
                    url: `${SITE_URL}${data.url}`,
                    address: {
                        '@type': 'PostalAddress',
                        addressLocality: data.locality || 'Ujjain',
                        addressRegion: 'Madhya Pradesh',
                        postalCode: '456001',
                        addressCountry: 'IN',
                    },
                    geo: {
                        '@type': 'GeoCoordinates',
                        latitude: data.latitude || LAT,
                        longitude: data.longitude || LNG,
                    },
                    offers: {
                        '@type': 'Offer',
                        price: data.price,
                        priceCurrency: 'INR',
                        availability: 'https://schema.org/InStock',
                    },
                };

            /* ── Place (area page) ── */
            case 'Place':
                return {
                    '@context': 'https://schema.org',
                    '@type': 'Place',
                    name: `${data.name}, Ujjain`,
                    description: data.description,
                    address: {
                        '@type': 'PostalAddress',
                        addressLocality: 'Ujjain',
                        addressRegion: 'Madhya Pradesh',
                        postalCode: '456001',
                        addressCountry: 'IN',
                    },
                    geo: {
                        '@type': 'GeoCoordinates',
                        latitude: data.latitude || LAT,
                        longitude: data.longitude || LNG,
                    },
                    containedInPlace: {
                        '@type': 'City',
                        name: 'Ujjain',
                        containedInPlace: {
                            '@type': 'State',
                            name: 'Madhya Pradesh',
                        },
                    },
                };

            /* ── Article (blog posts) ── */
            case 'Article':
                return {
                    '@context': 'https://schema.org',
                    '@type': 'Article',
                    headline: data.title,
                    description: data.description || data.excerpt,
                    url: `${SITE_URL}${data.url}`,
                    datePublished: data.datePublished,
                    dateModified: data.dateModified || data.datePublished,
                    author: {
                        '@type': 'Person',
                        name: data.author || 'Rajendra Kumawat',
                        url: SITE_URL,
                    },
                    publisher: {
                        '@type': 'Organization',
                        name: 'PropertyUjjain',
                        url: SITE_URL,
                        logo: {
                            '@type': 'ImageObject',
                            url: `${SITE_URL}/logo.png`,
                            width: 200,
                            height: 60,
                        },
                    },
                    image: data.image ? `${SITE_URL}${data.image}` : `${SITE_URL}/luxury_property_hero.webp`,
                    mainEntityOfPage: {
                        '@type': 'WebPage',
                        '@id': `${SITE_URL}${data.url}`,
                    },
                    inLanguage: 'en-IN',
                    about: {
                        '@type': 'Thing',
                        name: 'Ujjain Real Estate',
                    },
                };

            /* ── HowTo (checklists, guides) ── */
            case 'HowTo':
                return {
                    '@context': 'https://schema.org',
                    '@type': 'HowTo',
                    name: data.name,
                    description: data.description,
                    step: (data.steps || []).map((step, idx) => ({
                        '@type': 'HowToStep',
                        position: idx + 1,
                        name: step.name,
                        text: step.text,
                    })),
                };

            /* ── WebSite (Sitelinks Search Box + authority signal) ── */
            case 'WebSite':
                return {
                    '@context': 'https://schema.org',
                    '@type': 'WebSite',
                    name: 'PropertyUjjain',
                    url: SITE_URL,
                    description: 'Ujjain\'s #1 real estate portal for buying, selling, and investing in property. Expert advisory by Rajendra Kumawat.',
                    potentialAction: {
                        '@type': 'SearchAction',
                        target: {
                            '@type': 'EntryPoint',
                            urlTemplate: `${SITE_URL}/property-for-sale-ujjain?q={search_term_string}`,
                        },
                        'query-input': 'required name=search_term_string',
                    },
                    inLanguage: 'en-IN',
                    publisher: {
                        '@type': 'Organization',
                        name: 'PropertyUjjain',
                        url: SITE_URL,
                        logo: {
                            '@type': 'ImageObject',
                            url: `${SITE_URL}/logo.png`,
                            width: 200,
                            height: 60,
                        },
                    },
                };

            default:
                return null;
        }
    };

    const schema = generateSchema();
    if (!schema) return null;

    return (
        <Helmet>
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
}

