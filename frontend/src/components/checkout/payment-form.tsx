"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { toast } from "@/components/ui/toast";

interface PaymentFormProps {
  onSuccess: () => void;
}

export function PaymentForm({ onSuccess }: PaymentFormProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setIsLoading(true);
    setErrorMessage("");

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/checkout/success`,
        },
      });

      if (error) {
        setErrorMessage(error.message || "Une erreur est survenue lors du paiement");
        toast.add({
          type: "error",
          title: "Erreur de paiement",
          description: error.message || "Impossible de traiter le paiement",
        });
      }
    } catch (error) {
      setErrorMessage("Une erreur inattendue est survenue");
      toast.add({
        type: "error",
        title: "Erreur",
        description: "Une erreur inattendue est survenue",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentElement />
      {errorMessage && (
        <div className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">
          {errorMessage}
        </div>
      )}
      <Button 
        type="submit" 
        className="w-full" 
        disabled={!stripe || isLoading}
        size="lg"
      >
        {isLoading ? "Traitement en cours..." : "Payer maintenant"}
      </Button>
    </form>
  );
}