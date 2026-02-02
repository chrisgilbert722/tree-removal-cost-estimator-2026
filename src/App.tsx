import { useState } from 'react';
import { Header } from './components/Header';
import { InputCard } from './components/InputCard';
import { ResultsPanel } from './components/ResultsPanel';
import { AdContainer } from './components/AdContainer';
import { BreakdownTable } from './components/BreakdownTable';
import { SEOText } from './components/SEOText';
import { Footer } from './components/Footer';
import { calculateTreeRemovalCost } from './logic/treeRemovalCalculations';
import type { TreeRemovalInput } from './logic/treeRemovalCalculations';

function App() {
  const [values, setValues] = useState<TreeRemovalInput>({
    treeHeight: 'medium',
    treeLocation: 'open-yard',
    treeCondition: 'healthy',
    accessibility: 'easy',
    stumpRemoval: false,
    emergencyService: false
  });

  const handleChange = (field: keyof TreeRemovalInput, value: string | boolean) => {
    setValues(prev => ({ ...prev, [field]: value }));
  };

  const result = calculateTreeRemovalCost(values);

  return (
    <>
      <main style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
        <Header />
        <InputCard values={values} onChange={handleChange} />
        <ResultsPanel result={result} treeHeight={values.treeHeight} />
        <AdContainer slotId="native-slot-placeholder" sticky={false} />
        <BreakdownTable result={result} />
        <SEOText />
        <Footer />
        <AdContainer slotId="sticky-footer-placeholder" sticky={true} />
      </main>
    </>
  );
}

export default App;
