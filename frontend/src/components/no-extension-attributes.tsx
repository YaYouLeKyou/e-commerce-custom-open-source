"use client";

import { ReactNode } from "react";

interface NoExtensionAttributesProps {
  children: ReactNode;
}

export function NoExtensionAttributes({ children }: NoExtensionAttributesProps) {
  return <div suppressHydrationWarning>{children}</div>;
}