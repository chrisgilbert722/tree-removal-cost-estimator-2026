import React from 'react';
import type { TreeRemovalResult } from '../logic/treeRemovalCalculations';

interface BreakdownTableProps {
    result: TreeRemovalResult;
}

const formatCurrency = (value: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(value);
};

export const BreakdownTable: React.FC<BreakdownTableProps> = ({ result }) => {
    const rows = [
        { label: 'Base Removal (by height)', low: result.baseCostLow, high: result.baseCostHigh }
    ];

    if (result.locationCostLow > 0) {
        rows.push({ label: 'Location Risk Premium', low: result.locationCostLow, high: result.locationCostHigh });
    }

    if (result.conditionCostLow > 0) {
        rows.push({ label: 'Tree Condition Premium', low: result.conditionCostLow, high: result.conditionCostHigh });
    }

    if (result.accessCostLow > 0) {
        rows.push({ label: 'Limited Access Fee', low: result.accessCostLow, high: result.accessCostHigh });
    }

    if (result.stumpCostLow > 0) {
        rows.push({ label: 'Stump Removal', low: result.stumpCostLow, high: result.stumpCostHigh });
    }

    if (result.emergencyCostLow > 0) {
        rows.push({ label: 'Emergency Service Fee', low: result.emergencyCostLow, high: result.emergencyCostHigh });
    }

    return (
        <div className="card">
            <h2 style={{ fontSize: '1.125rem', fontWeight: 600, marginBottom: 'var(--space-4)', color: 'var(--color-text-primary)' }}>
                Cost Breakdown
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                        <th style={{ textAlign: 'left', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Category</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>Low</th>
                        <th style={{ textAlign: 'right', padding: 'var(--space-3)', color: 'var(--color-text-secondary)', fontWeight: 500 }}>High</th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, index) => (
                        <tr key={index} style={{ borderBottom: '1px solid var(--color-border)' }}>
                            <td style={{ padding: 'var(--space-3)', color: 'var(--color-text-primary)' }}>{row.label}</td>
                            <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{formatCurrency(row.low)}</td>
                            <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-text-secondary)' }}>{formatCurrency(row.high)}</td>
                        </tr>
                    ))}
                    <tr style={{ fontWeight: 600 }}>
                        <td style={{ padding: 'var(--space-3)', color: 'var(--color-text-primary)' }}>Total Estimated Cost</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-accent)' }}>{formatCurrency(result.totalLow)}</td>
                        <td style={{ padding: 'var(--space-3)', textAlign: 'right', color: 'var(--color-accent)' }}>{formatCurrency(result.totalHigh)}</td>
                    </tr>
                </tbody>
            </table>

            <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', backgroundColor: 'var(--color-bg-app)', borderRadius: 'var(--radius-md)', fontSize: '0.875rem' }}>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-2)' }}>
                    <strong>Safety:</strong> {result.safetyNote}
                </p>
                <p style={{ color: 'var(--color-text-secondary)' }}>
                    <strong>Permits:</strong> {result.permitNote}
                </p>
            </div>

            <div style={{ marginTop: 'var(--space-4)', padding: 'var(--space-3)', backgroundColor: 'var(--color-warning)', color: 'white', borderRadius: 'var(--radius-md)', fontSize: '0.8125rem' }}>
                <strong>Insurance:</strong> {result.insuranceNote}
            </div>
        </div>
    );
};
