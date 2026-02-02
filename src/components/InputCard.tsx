import React from 'react';
import type { TreeRemovalInput } from '../logic/treeRemovalCalculations';

interface InputCardProps {
    values: TreeRemovalInput;
    onChange: (field: keyof TreeRemovalInput, value: string | boolean) => void;
}

export const InputCard: React.FC<InputCardProps> = ({ values, onChange }) => {
    return (
        <div className="card">
            <div className="input-grid">
                <div>
                    <label htmlFor="treeHeight">Tree Height</label>
                    <select
                        id="treeHeight"
                        value={values.treeHeight}
                        onChange={(e) => onChange('treeHeight', e.target.value)}
                    >
                        <option value="small">Small (under 30 ft)</option>
                        <option value="medium">Medium (30-60 ft)</option>
                        <option value="large">Large (60-80 ft)</option>
                        <option value="very-large">Very Large (80+ ft)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="treeLocation">Tree Location</label>
                    <select
                        id="treeLocation"
                        value={values.treeLocation}
                        onChange={(e) => onChange('treeLocation', e.target.value)}
                    >
                        <option value="open-yard">Open Yard</option>
                        <option value="near-structures">Near Structures</option>
                        <option value="over-power-lines">Over Power Lines</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="treeCondition">Tree Condition</label>
                    <select
                        id="treeCondition"
                        value={values.treeCondition}
                        onChange={(e) => onChange('treeCondition', e.target.value)}
                    >
                        <option value="healthy">Healthy</option>
                        <option value="dead-diseased">Dead / Diseased</option>
                        <option value="storm-damaged">Storm-Damaged</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="accessibility">Accessibility</label>
                    <select
                        id="accessibility"
                        value={values.accessibility}
                        onChange={(e) => onChange('accessibility', e.target.value)}
                    >
                        <option value="easy">Easy Access</option>
                        <option value="limited">Limited Access</option>
                    </select>
                </div>
            </div>

            <div style={{ marginTop: 'var(--space-4)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-4)' }}>
                <div className="checkbox-group" style={{ marginBottom: 'var(--space-3)' }}>
                    <input
                        type="checkbox"
                        id="stumpRemoval"
                        checked={values.stumpRemoval}
                        onChange={(e) => onChange('stumpRemoval', e.target.checked)}
                    />
                    <label htmlFor="stumpRemoval">Include Stump Removal</label>
                </div>
                <div className="checkbox-group">
                    <input
                        type="checkbox"
                        id="emergencyService"
                        checked={values.emergencyService}
                        onChange={(e) => onChange('emergencyService', e.target.checked)}
                    />
                    <label htmlFor="emergencyService">Emergency Service Required</label>
                </div>
            </div>
        </div>
    );
};
