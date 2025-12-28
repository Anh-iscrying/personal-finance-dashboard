import { calculateProjection, ASSETS } from '../lib/calculations';

describe('calculateProjection', () => {
    const INITIAL = 10000;
    const MONTHLY = 0;

    it('should return correct number of data points', () => {
        const years = 10;
        const data = calculateProjection('savings', years, INITIAL, MONTHLY);
        // Year 0 + 10 years = 11 points
        expect(data).toHaveLength(years + 1);
    });

    it('should start with initial investment', () => {
        const data = calculateProjection('savings', 5, INITIAL, MONTHLY);
        expect(data[0].value).toBe(10000);
        expect(data[0].year).toBe(0);
    });

    it('should calculate growth with monthly contributions', () => {
        // 0% return asset to test contributions only? No 0% asset.
        // Use low return asset and verify > sum of contributions
        const years = 1;
        const monthly = 100;
        const data = calculateProjection('savings', years, 0, monthly);

        // Invested should be 1200
        expect(data[1].invested).toBe(1200);
        // Value should be > 1200 due to interest
        expect(data[1].value).toBeGreaterThan(1200);
    });

    it('should calculate growth for savings', () => {
        const data = calculateProjection('savings', 1, 10000, 0);
        // Savings avg rate is 4.5% (0.045)
        // 10000 * 1.045 = 10450
        // Math.round(10459) due to monthly compounding
        expect(data[1].value).toBe(10459);
    });

    it('should show higher returns for higher risk assets (averages)', () => {
        const years = 5;
        const savingsData = calculateProjection('savings', years, INITIAL, MONTHLY);
        const cryptoData = calculateProjection('crypto', years, INITIAL, MONTHLY);

        // Crypto avg (15%) should be higher than Savings avg (4.5%)
        expect(cryptoData[years].value).toBeGreaterThan(savingsData[years].value);
    });

});
