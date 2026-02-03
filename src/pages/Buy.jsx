import React from 'react';
import SEOHead from '../components/SEOHead';
import { useParams } from 'react-router-dom';

export default function Buy() {
    const params = useParams();
    const typeKey = params['type-for-sale-ujjain']; // house-for-sale-ujjain or plot-for-sale-ujjain

    const isPlot = typeKey?.includes('plot');
    const title = isPlot ? 'Plots for Sale in Ujjain' : 'Houses for Sale in Ujjain';

    return (
        <>
            <SEOHead
                title={title}
                description={`Find the best ${isPlot ? 'plots' : 'houses'} for sale in Ujjain. verified listings.`}
            />
            <div className="section container">
                <h1>{title}</h1>
                <p>Listings coming here...</p>
            </div>
        </>
    );
}
