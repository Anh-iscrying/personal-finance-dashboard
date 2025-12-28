import { AssetType, ASSETS } from './constants';

export interface ProjectionPoint {
    year: number;
    invested: number;
    interest: number;
    value: number;
}

export const DEFAULT_INITIAL_INVESTMENT = 10000;
export const DEFAULT_MONTHLY_CONTRIBUTION = 500;

/**
 * Calculates investment growth with monthly contributions.
 */
export function calculateProjection(
    assetType: AssetType,
    years: number,
    initialInvestment: number,
    monthlyContribution: number
): ProjectionPoint[] {
    const asset = ASSETS[assetType];
    const { minReturnRate, maxReturnRate } = asset;
    const avgRate = (minReturnRate + maxReturnRate) / 2;
    const monthlyRate = avgRate / 12;

    const data: ProjectionPoint[] = [];

    let currentValue = initialInvestment;
    let totalInvested = initialInvestment;

    // Year 0
    data.push({
        year: 0,
        invested: totalInvested,
        interest: 0,
        value: currentValue,
    });

    for (let i = 1; i <= years; i++) {
        // Compound monthly for the year
        for (let m = 0; m < 12; m++) {
            currentValue = (currentValue + monthlyContribution) * (1 + monthlyRate);
            totalInvested += monthlyContribution;
        }

        data.push({
            year: i,
            invested: Math.round(totalInvested),
            interest: Math.round(currentValue - totalInvested),
            value: Math.round(currentValue),
        });
    }

    return data;
}

export function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits: 0,
    }).format(amount);
}
