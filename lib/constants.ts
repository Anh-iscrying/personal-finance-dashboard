export type AssetType = 'savings' | 'bonds' | 'index-funds' | 'crypto';

export interface AssetData {
    id: AssetType;
    name: string;
    riskLevel: 'Low' | 'Medium' | 'High' | 'Extreme';
    volatility: string;
    minReturnRate: number; // Percentage
    maxReturnRate: number; // Percentage
    color: string;
    description: string;
}

export const ASSETS: Record<AssetType, AssetData> = {
    savings: {
        id: 'savings',
        name: 'High Yield Savings',
        riskLevel: 'Low',
        volatility: 'Very Low',
        minReturnRate: 0.04,
        maxReturnRate: 0.05,
        color: '#10b981', // emerald-500
        description: 'Safe and liquid. Best for short-term goals and emergency funds.',
    },
    bonds: {
        id: 'bonds',
        name: 'Government Bonds',
        riskLevel: 'Low',
        volatility: 'Low',
        minReturnRate: 0.04,
        maxReturnRate: 0.06,
        color: '#3b82f6', // blue-500
        description: 'Fixed income securities. Good for capital preservation with moderate growth.',
    },
    'index-funds': {
        id: 'index-funds',
        name: 'S&P 500 Index Fund',
        riskLevel: 'Medium',
        volatility: 'Moderate',
        minReturnRate: 0.08,
        maxReturnRate: 0.10,
        color: '#f59e0b', // amber-500
        description: 'Diversified equity exposure. Ideal for long-term growth.',
    },
    crypto: {
        id: 'crypto',
        name: 'Cryptocurrency Portfolio',
        riskLevel: 'Extreme',
        volatility: 'High',
        minReturnRate: -0.20,
        maxReturnRate: 0.50, // High upside, high risk
        color: '#8b5cf6', // violet-500
        description: 'Digital assets with high volatility. profound potential valid for risk-tolerant investors.',
    },
};
