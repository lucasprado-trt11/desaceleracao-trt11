import type { Metadata } from 'next';
import { AccessibilityMenu } from '@/components/layout/AccessibilityMenu';
import { PrivacyDataControls } from '@/components/account/PrivacyDataControls';

export const metadata: Metadata = { title: 'Preferências' };

export default function Preferencias() {
  return (
    <div className="pg-grid2" style={{ alignItems: 'start' }}>
      <div>
        <p className="dz-label" style={{ marginBottom: 12 }}>Acessibilidade e conforto</p>
        <AccessibilityMenu />
      </div>
      <PrivacyDataControls />
    </div>
  );
}
