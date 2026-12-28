"use client";

import CtaButton from "@/components/CtaButton";
import { useWizard } from "@/components/WizardContext";

interface WizardCtaProps {
  text?: string;
  className?: string;
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
}

export default function WizardCta({
  text = "Görüşme Ayarlayalım →",
  className,
  variant,
  size,
}: WizardCtaProps) {
  const { openWizard } = useWizard();
  return (
    <CtaButton
      variant={variant}
      size={size}
      onClick={() => openWizard("funnel")}
      className={className}
    >
      {text}
    </CtaButton>
  );
}
