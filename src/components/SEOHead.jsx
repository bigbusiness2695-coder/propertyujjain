import React from 'react';
import { Helmet } from 'react-helmet-async';

const SITE_URL = 'https://propertyujjain.com';
const DEFAULT_IMAGE = '/luxury_property_hero.webp';
const SITE_NAME = 'PropertyUjjain';
const TWITTER_HANDLE = '@propertyujjain';

export default function SEOHead({
    title,
    description,
    canonicalUrl = '/',
    ogImage = DEFAULT_IMAGE,
    ogType = 'website',
    keywords = '',
    breadcrumbs = null,   // array of { name, url } for BreadcrumbList schema
    noIndex = false,
    lastModified = null,  // ISO date e.g. '2026-03-14'
    publishedTime = null, // ISO date for articles e.g. '2026-03-14'
    author = 'Rajendra Kumawat  -  PropertyUjjain',
}) {
    const fullUrl = `${SITE_URL}${canonicalUrl}`;
    const fullImageUrl = ogImage.startsWith('http') ? ogImage : `${SITE_URL}${ogImage}`;

    const defaultKeywords = 'property ujjain, house for sale ujjain, plot for sale ujjain, real estate ujjain, property dealer ujjain, rajendra kumawat ujjain, ujjain property rates, buy property in ujjain';
    const metaKeywords = keywords || defaultKeywords;

    // Enforce SEO title/description length limits
    const safeTitle = title.length > 70 ? title.slice(0, 67) + '...' : title;
    const safeDesc = description.length > 160 ? description.slice(0, 157) + '...' : description;

    // BreadcrumbList schema for richer search results
    const breadcrumbSchema = breadcrumbs && breadcrumbs.length > 0
        ? JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
                ...breadcrumbs.map((crumb, idx) => ({
                    '@type': 'ListItem',
                    position: idx + 2,
                    name: crumb.name,
                    item: `${SITE_URL}${crumb.url}`,
                })),
            ],
        })
        : null;

    const robotsContent = noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{safeTitle}</title>
            <meta name="title" content={safeTitle} />
            <meta name="description" content={safeDesc} />
            <meta name="keywords" content={metaKeywords} />
            <link rel="canonical" href={fullUrl} />
            <meta name="robots" content={robotsContent} />

            {/* Hreflang  -  English India (primary) + Hindi alternate */}
            <link rel="alternate" hreflang="en-IN" href={fullUrl} />
            <link rel="alternate" hreflang="hi-IN" href={fullUrl} />
            <link rel="alternate" hreflang="x-default" href={fullUrl} />

            {/* Open Graph / Social */}
            <meta property="og:type" content={ogType} />
            <meta property="og:url" content={fullUrl} />
            <meta property="og:title" content={safeTitle} />
            <meta property="og:description" content={safeDesc} />
            <meta property="og:image" content={fullImageUrl} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />
            <meta property="og:image:type" content="image/webp" />
            <meta property="og:image:alt" content={safeTitle} />
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:locale" content="en_IN" />
            <meta property="og:locale:alternate" content="hi_IN" />

            {/* Twitter Card */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content={TWITTER_HANDLE} />
            <meta name="twitter:creator" content={TWITTER_HANDLE} />
            <meta name="twitter:url" content={fullUrl} />
            <meta name="twitter:title" content={safeTitle} />
            <meta name="twitter:description" content={safeDesc} />
            <meta name="twitter:image" content={fullImageUrl} />
            <meta name="twitter:image:alt" content={safeTitle} />

            {/* Article / Page dates for freshness signals */}
            {publishedTime && <meta property="article:published_time" content={publishedTime} />}
            {lastModified && <meta property="article:modified_time" content={lastModified} />}
            {(publishedTime || lastModified) && (
                <meta property="article:author" content={author} />
            )}

            {/* Regional & Author SEO */}
            <meta name="language" content="en-IN" />
            <meta name="author" content={author} />
            <meta name="revisit-after" content="7 days" />
            <meta name="rating" content="general" />

            {/* Breadcrumb schema */}
            {breadcrumbSchema && (
                <script type="application/ld+json">{breadcrumbSchema}</script>
            )}
        </Helmet>
    );
}

