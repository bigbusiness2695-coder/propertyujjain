import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SchemaMarkup({ type, data }) {
    const generateSchema = () => {
        switch (type) {
            case 'LocalBusiness':
                return {
                    "@context": "https://schema.org",
                    "@type": "RealEstateAgent",
                    "name": "PropertyUjjain",
                    "description": "Trusted real estate services for buying, selling, and investing in Ujjain properties. Verified listings, transparent pricing, and expert local guidance.",
                    "url": "https://propertyujjain.com",
                    "logo": "https://propertyujjain.com/logo.png",
                    "image": "https://propertyujjain.com/luxury_property_hero.webp",
                    "address": {
                        "@type": "PostalAddress",
                        "streetAddress": "Freeganj",
                        "addressLocality": "Ujjain",
                        "addressRegion": "Madhya Pradesh",
                        "postalCode": "456010",
                        "addressCountry": "IN"
                    },
                    "geo": {
                        "@type": "GeoCoordinates",
                        "latitude": "23.1765",
                        "longitude": "75.7849"
                    },
                    "telephone": "+91-98765-43210",
                    "email": "hello@propertyujjain.com",
                    "priceRange": "₹₹-₹₹₹",
                    "areaServed": [
                        {
                            "@type": "City",
                            "name": "Ujjain",
                            "containedIn": {
                                "@type": "State",
                                "name": "Madhya Pradesh"
                            }
                        }
                    ],
                    "openingHoursSpecification": [
                        {
                            "@type": "OpeningHoursSpecification",
                            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                            "opens": "10:00",
                            "closes": "19:00"
                        }
                    ],
                    "sameAs": [
                        "https://www.facebook.com/propertyujjain",
                        "https://www.instagram.com/propertyujjain"
                    ]
                };

            case 'BreadcrumbList':
                return {
                    "@context": "https://schema.org",
                    "@type": "BreadcrumbList",
                    "itemListElement": data.breadcrumbs.map((crumb, index) => ({
                        "@type": "ListItem",
                        "position": index + 1,
                        "name": crumb.name,
                        "item": `https://propertyujjain.com${crumb.url}`
                    }))
                };

            case 'FAQPage':
                return {
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    "mainEntity": data.faqs.map(faq => ({
                        "@type": "Question",
                        "name": faq.question,
                        "acceptedAnswer": {
                            "@type": "Answer",
                            "text": faq.answer
                        }
                    }))
                };

            case 'RealEstateListing':
                return {
                    "@context": "https://schema.org",
                    "@type": "RealEstateListing",
                    "name": data.name,
                    "description": data.description,
                    "url": `https://propertyujjain.com${data.url}`,
                    "address": {
                        "@type": "PostalAddress",
                        "addressLocality": data.locality,
                        "addressRegion": "Madhya Pradesh",
                        "addressCountry": "IN"
                    },
                    "geo": {
                        "@type": "GeoCoordinates",
                        "latitude": data.latitude || "23.1765",
                        "longitude": data.longitude || "75.7849"
                    },
                    "offers": {
                        "@type": "Offer",
                        "price": data.price,
                        "priceCurrency": "INR",
                        "availability": "https://schema.org/InStock"
                    }
                };

            case 'Place':
                return {
                    "@context": "https://schema.org",
                    "@type": "Place",
                    "name": data.name,
                    "description": data.description,
                    "address": {
                        "@type": "PostalAddress",
                        "addressLocality": "Ujjain",
                        "addressRegion": "Madhya Pradesh",
                        "addressCountry": "IN"
                    },
                    "geo": {
                        "@type": "GeoCoordinates",
                        "latitude": "23.1765",
                        "longitude": "75.7849"
                    },
                    "containedInPlace": {
                        "@type": "City",
                        "name": "Ujjain"
                    }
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
