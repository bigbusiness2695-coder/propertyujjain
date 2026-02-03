import React from 'react';
import { Helmet } from 'react-helmet-async';

export default function SEOHead({
    title,
    description,
    canonicalUrl,
    ogImage = '/luxury_property_hero.webp',
    ogType = 'website',
    keywords = ''
}) {
    const fullUrl = `https://propertyujjain.com${canonicalUrl}`;
    const fullImageUrl = `https://propertyujjain.com${ogImage}`;

    // Default keywords if not provided
    const defaultKeywords = 'property ujjain, house for sale ujjain, plot for sale ujjain, real estate ujjain, property dealer ujjain';
    const metaKeywords = keywords || defaultKeywords;

    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{title}</title>
            <meta name="title" content={title} />
            <meta name="description" content={description} />
            <meta name="keywords" content={metaKeywords} />
            <link rel="canonical" href={fullUrl} />

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={ogType} />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={fullImageUrl} />
            <meta property="og:site_name" content="PropertyUjjain" />
            <meta property="og:locale" content="en_IN" />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={fullUrl} />
            <meta property="twitter:title" content={title} />
            <meta property="twitter:description" content={description} />
            <meta property="twitter:image" content={fullImageUrl} />

            {/* Additional SEO */}
            <meta name="robots" content="index, follow" />
            <meta name="language" content="English" />
            <meta name="revisit-after" content="7 days" />
            <meta name="author" content="PropertyUjjain" />

            {/* Geo Tags for Local SEO */}
            <meta name="geo.region" content="IN-MP" />
            <meta name="geo.placename" content="Ujjain" />
            <meta name="geo.position" content="23.1765;75.7849" />
            <meta name="ICBM" content="23.1765, 75.7849" />
        </Helmet>
    );
}
