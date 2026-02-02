import React from 'react';
import type { TreeRemovalResult } from '../logic/treeRemovalCalculations';

interface ResultsPanelProps {
    result: TreeRemovalResult;
    treeHeight: string;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

const getHeightLabel = (height: string): string => {
    const labels: Record<string, string> = {
        'small': 'Small Tree',
        'medium': 'Medium Tree',
        'large': 'Large Tree',
        'very-large': 'Very Large Tree'
    };
    return labels[height] || height;
};

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result, treeHeight }) => {
    return (
        <div className="card" style={{ background: 'linear-gradient(135deg, #475569 0%, #334155 100%)', color: 'white' }}>
            <div style={{ textAlign: 'center' }}>
                <p style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: 'var(--space-2)' }}>
                    Estimated Tree Removal Cost ({getHeightLabel(treeHeight)})
                </p>
                <p style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: 'var(--space-1)' }}>
                    {formatCurrency(result.totalLow)} – {formatCurrency(result.totalHigh)}
                </p>
                <p style={{ fontSize: '0.875rem', opacity: 0.85 }}>
                    Typical removal time: {result.removalTime}
                </p>
            </div>
        </div>
    );
};
