"use client";

import CtaButton from "@/components/CtaButton";
import { useWizard } from "@/components/WizardContext";

interface WizardCtaProps {
  text?: string;
  className?: string;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  /** Paket butonuysa paketin kimliği: form bildiği soruları atlar. */
  paketId?: string;
}

export default function WizardCta({
  text = "Görüşme Ayarlayalım →",
  className,
  variant,
  size,
  paketId,
}: WizardCtaProps) {
  const { openWizard } = useWizard();
  return (
    <CtaButton
      variant={variant}
      size={size}
      onClick={() => openWizard("funnel", paketId)}
      className={className}
    >
      {text}
    </CtaButton>
  );
}
