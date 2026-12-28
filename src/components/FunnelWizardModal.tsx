"use client";
import WizardShell from "@/components/WizardShell";
import { funnelConfig, PAKET_SECIMI } from "@/components/wizard/funnelConfig";

type FunnelWizardModalProps = {
  isOpen: boolean;
  onClose: () => void;
  /** data/pricing.ts paket kimliği */
  paketId?: string;
};

export default function FunnelWizardModal({ isOpen, onClose, paketId }: FunnelWizardModalProps) {
  return (
    <WizardShell
      config={funnelConfig}
      preset={paketId ? PAKET_SECIMI[paketId] : undefined}
      open={isOpen}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
    />
  );
}
