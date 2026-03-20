export const rates = [
    // Original core + VIP additions (Updated Feb 2026)
    { area: 'Freeganj', slug: 'freeganj', priceRange: '₹22,485–₹30,000', perSqFt: '22485-30000', trend: 'VIP Commercial', trendDir: 'up', description: 'Zero inventory. Highest commercial rates in Ujjain over ₹669 guideline.' },
    { area: 'Nanakheda', slug: 'nanakheda', priceRange: '₹12,871–₹23,148', perSqFt: '12871-23148', trend: 'VIP Demand', trendDir: 'up', description: 'Massive premium over the ₹650 guideline rate.' },
    { area: 'Mahakal Area', slug: 'mahakal-area', priceRange: '₹7,000–₹15,000', perSqFt: '7000-15000', trend: 'Heritage Premium', trendDir: 'up', description: 'Mahakal Lok impacts hospitality demand.' },
    { area: 'Dewas Road', slug: 'dewas-road', priceRange: '₹5,500–₹10,000', perSqFt: '5500-10000', trend: 'Simhastha Infra', trendDir: 'up', description: 'Fastest growing township corridor.' },
    { area: 'Indore Road', slug: 'indore-road', priceRange: '₹5,500–₹9,000', perSqFt: '5500-9000', trend: 'Commuter Play', trendDir: 'up', description: 'Pre-Metro corridor seeing massive appreciation.' },
    { area: 'Rishi Nagar', slug: 'rishi-nagar', priceRange: '₹4,496–₹13,500', perSqFt: '4496-13500', trend: 'VIP Expansion', trendDir: 'up', description: 'Intense rental demand and elite expansion.' },
    { area: 'Mahananda Nagar', slug: 'mahananda-nagar', priceRange: '₹6,000–₹8,000', perSqFt: '6000-8000', trend: 'Stable Growth', trendDir: 'up', description: 'Secure residential area for steady returns vs ₹743 guideline.' },
    { area: 'Sethi Nagar', slug: 'sethi-nagar', priceRange: '₹3,500–₹5,500', perSqFt: '3500-5500', trend: 'Stable Premium', trendDir: 'up', description: 'Mature family-preferred established market.' },
    { area: 'Daudkhedi', slug: 'daudkhedi', priceRange: '₹2,608–₹5,948', perSqFt: '2608-5948', trend: 'Emerging', trendDir: 'up', description: 'Bypass growth outstripping ₹301 guidelines.' },
    { area: 'Lalpur', slug: 'lalpur', priceRange: '₹2,400–₹3,750', perSqFt: '2400-3750', trend: 'Suburban Scale', trendDir: 'up', description: 'Bypass connectivity overperforming ₹348 guidelines.' },
    { area: 'Nagziri', slug: 'nagziri', priceRange: '₹2,142–₹10,000', perSqFt: '2142-10000', trend: 'Industrial Shift', trendDir: 'up', description: 'DMIC proximity creates severe value gap vs ₹199 guideline.' },
    { area: 'Agar Road', slug: 'agar-road', priceRange: '₹1,500–₹2,000', perSqFt: '1500-2000', trend: 'High Volume', trendDir: 'up', description: 'Lowest entry point on major highway.' },
];

export const rateHistory = {
    'nanakheda': [{ period: 'Jan 2023', rate: 5200 }, { period: 'Jun 2023', rate: 6800 }, { period: 'Jan 2024', rate: 8200 }, { period: 'Jun 2024', rate: 10600 }, { period: 'Feb 2026', rate: 12871 }],
    'dewas-road': [{ period: 'Jan 2023', rate: 2500 }, { period: 'Jun 2023', rate: 3200 }, { period: 'Jan 2024', rate: 4100 }, { period: 'Jun 2024', rate: 4800 }, { period: 'Feb 2026', rate: 5500 }],
    'mahakal-area': [{ period: 'Jan 2023', rate: 4800 }, { period: 'Jun 2023', rate: 6000 }, { period: 'Jan 2024', rate: 6500 }, { period: 'Jun 2024', rate: 7000 }, { period: 'Feb 2026', rate: 7000 }],
    'freeganj': [{ period: 'Jan 2023', rate: 9200 }, { period: 'Jun 2023', rate: 12800 }, { period: 'Jan 2024', rate: 15200 }, { period: 'Jun 2024', rate: 18500 }, { period: 'Feb 2026', rate: 22485 }],
    'indore-road': [{ period: 'Jan 2023', rate: 2600 }, { period: 'Jun 2023', rate: 3000 }, { period: 'Jan 2024', rate: 3500 }, { period: 'Jun 2024', rate: 4200 }, { period: 'Feb 2026', rate: 5500 }],
    'agar-road': [{ period: 'Jan 2023', rate: 1100 }, { period: 'Jun 2023', rate: 1200 }, { period: 'Jan 2024', rate: 1350 }, { period: 'Jun 2024', rate: 1450 }, { period: 'Feb 2026', rate: 1500 }],
    'sethi-nagar': [{ period: 'Jan 2023', rate: 2900 }, { period: 'Jun 2023', rate: 3200 }, { period: 'Jan 2024', rate: 3500 }, { period: 'Jun 2024', rate: 3700 }, { period: 'Feb 2026', rate: 3500 }],
    'nagziri': [{ period: 'Jan 2023', rate: 1400 }, { period: 'Jun 2023', rate: 1700 }, { period: 'Jan 2024', rate: 2000 }, { period: 'Jun 2024', rate: 2100 }, { period: 'Feb 2026', rate: 2142 }],
    'lalpur': [{ period: 'Jan 2023', rate: 1600 }, { period: 'Jun 2023', rate: 1800 }, { period: 'Jan 2024', rate: 2100 }, { period: 'Jun 2024', rate: 2250 }, { period: 'Feb 2026', rate: 2400 }],
    'daudkhedi': [{ period: 'Jan 2023', rate: 1600 }, { period: 'Jun 2023', rate: 1800 }, { period: 'Jan 2024', rate: 2100 }, { period: 'Jun 2024', rate: 2350 }, { period: 'Feb 2026', rate: 2608 }],
    'rishi-nagar': [{ period: 'Jan 2023', rate: 2100 }, { period: 'Jun 2023', rate: 2400 }, { period: 'Jan 2024', rate: 3100 }, { period: 'Jun 2024', rate: 3800 }, { period: 'Feb 2026', rate: 4496 }],
    'mahananda-nagar': [{ period: 'Jan 2023', rate: 4800 }, { period: 'Jun 2023', rate: 5200 }, { period: 'Jan 2024', rate: 5600 }, { period: 'Jun 2024', rate: 5800 }, { period: 'Feb 2026', rate: 6000 }],
};
