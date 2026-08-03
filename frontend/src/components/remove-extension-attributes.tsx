"use client";

import { useEffect } from "react";

export function RemoveExtensionAttributes() {
  useEffect(() => {
    // Remove attributes added by browser extensions before React hydrates
    const removeAttributes = () => {
      const elements = document.querySelectorAll("[bis_skin_checked]");
      elements.forEach((element) => {
        element.removeAttribute("bis_skin_checked");
      });
    };

    // Run immediately and also after a short delay to catch late additions
    removeAttributes();
    setTimeout(removeAttributes, 100);
    setTimeout(removeAttributes, 500);
  }, []);

  return null;
}