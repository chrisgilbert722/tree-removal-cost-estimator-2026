export interface TreeRemovalInput {
    treeHeight: 'small' | 'medium' | 'large' | 'very-large';
    treeLocation: 'open-yard' | 'near-structures' | 'over-power-lines';
    treeCondition: 'healthy' | 'dead-diseased' | 'storm-damaged';
    accessibility: 'easy' | 'limited';
    stumpRemoval: boolean;
    emergencyService: boolean;
}

export interface TreeRemovalResult {
    totalLow: number;
    totalHigh: number;
    baseCostLow: number;
    baseCostHigh: number;
    locationCostLow: number;
    locationCostHigh: number;
    conditionCostLow: number;
    conditionCostHigh: number;
    accessCostLow: number;
    accessCostHigh: number;
    stumpCostLow: number;
    stumpCostHigh: number;
    emergencyCostLow: number;
    emergencyCostHigh: number;
    removalTime: string;
    safetyNote: string;
    permitNote: string;
    insuranceNote: string;
}

const BASE_COSTS: Record<string, { low: number; high: number }> = {
    'small': { low: 150, high: 400 },
    'medium': { low: 400, high: 900 },
    'large': { low: 900, high: 2000 },
    'very-large': { low: 2000, high: 5000 }
};

const LOCATION_COSTS: Record<string, { low: number; high: number }> = {
    'open-yard': { low: 0, high: 0 },
    'near-structures': { low: 500, high: 1500 },
    'over-power-lines': { low: 1000, high: 3000 }
};

const CONDITION_COSTS: Record<string, { low: number; high: number }> = {
    'healthy': { low: 0, high: 0 },
    'dead-diseased': { low: 300, high: 800 },
    'storm-damaged': { low: 500, high: 2000 }
};

const REMOVAL_TIMES: Record<string, string> = {
    'small': '1-3 hours',
    'medium': '3-5 hours',
    'large': '5-8 hours or full day',
    'very-large': '1-2 days'
};

const SAFETY_NOTES: Record<string, string> = {
    'open-yard': 'Standard safety protocols apply. Clear area before work begins.',
    'near-structures': 'Precision felling or sectional removal required. Risk of property damage if improperly executed.',
    'over-power-lines': 'Utility company coordination required. Extreme hazard—only certified arborists should attempt.'
};

export function calculateTreeRemovalCost(input: TreeRemovalInput): TreeRemovalResult {
    // Base cost by height
    const baseCost = BASE_COSTS[input.treeHeight];
    const baseCostLow = baseCost.low;
    const baseCostHigh = baseCost.high;

    // Location modifier
    const locationCost = LOCATION_COSTS[input.treeLocation];
    const locationCostLow = locationCost.low;
    const locationCostHigh = locationCost.high;

    // Condition modifier
    const conditionCost = CONDITION_COSTS[input.treeCondition];
    const conditionCostLow = conditionCost.low;
    const conditionCostHigh = conditionCost.high;

    // Accessibility modifier
    const accessCostLow = input.accessibility === 'limited' ? 300 : 0;
    const accessCostHigh = input.accessibility === 'limited' ? 1200 : 0;

    // Stump removal
    const stumpCostLow = input.stumpRemoval ? 150 : 0;
    const stumpCostHigh = input.stumpRemoval ? 500 : 0;

    // Emergency service
    const emergencyCostLow = input.emergencyService ? 500 : 0;
    const emergencyCostHigh = input.emergencyService ? 2500 : 0;

    // Calculate totals
    const totalLow = baseCostLow + locationCostLow + conditionCostLow + accessCostLow + stumpCostLow + emergencyCostLow;
    const totalHigh = baseCostHigh + locationCostHigh + conditionCostHigh + accessCostHigh + stumpCostHigh + emergencyCostHigh;

    // Determine removal time (emergency may be faster due to priority)
    let removalTime = REMOVAL_TIMES[input.treeHeight];
    if (input.emergencyService) {
        removalTime = 'Same-day or next-day service (priority scheduling)';
    }

    // Permit note
    let permitNote = 'Many cities require permits for tree removal, especially for trees over 6" diameter. Check local regulations before removing.';
    if (input.treeLocation === 'over-power-lines') {
        permitNote = 'Permit likely required. Utility company must be notified. Some utilities remove hazardous trees at no cost.';
    }

    // Insurance note
    let insuranceNote = 'Homeowners insurance may cover removal if tree damages structures. Preventive removal is typically not covered.';
    if (input.treeCondition === 'storm-damaged') {
        insuranceNote = 'Storm damage removal may be covered if tree hit structures. Document damage with photos before cleanup. Removal of fallen trees not on structures is often not covered.';
    }

    return {
        totalLow,
        totalHigh,
        baseCostLow,
        baseCostHigh,
        locationCostLow,
        locationCostHigh,
        conditionCostLow,
        conditionCostHigh,
        accessCostLow,
        accessCostHigh,
        stumpCostLow,
        stumpCostHigh,
        emergencyCostLow,
        emergencyCostHigh,
        removalTime,
        safetyNote: SAFETY_NOTES[input.treeLocation],
        permitNote,
        insuranceNote
    };
}
