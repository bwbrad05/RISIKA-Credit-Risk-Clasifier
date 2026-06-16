import { useMemo, useState } from 'react';
import type { ClientPayload } from '@/types';
import { assess } from '@/engine';
import { PRESETS } from '@/data/presets';
import { Nav } from '@/components/layout/Nav';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { TrustStrip } from '@/components/sections/TrustStrip';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Factors } from '@/components/sections/Factors';
import { Simulator } from '@/components/sections/Simulator';
import { Learn } from '@/components/sections/Learn';

export default function App() {
  const [payload, setPayload] = useState<ClientPayload>(PRESETS.low);
  const result = useMemo(() => assess(payload), [payload]);

  return (
    <>
      <Nav />
      <Hero result={result} />
      <TrustStrip />
      <HowItWorks />
      <Factors />
      <Simulator payload={payload} result={result} onChange={setPayload} />
      <Learn />
      <Footer />
    </>
  );
}
