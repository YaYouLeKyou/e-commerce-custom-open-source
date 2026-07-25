"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { Check, CreditCard, Truck, User } from "lucide-react";
import { PaymentForm } from "./payment-form";
import { toast } from "@/components/ui/toast";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_KEY || "");

interface Cart {
  id: string;
  items: any[];
  shipping_address?: any;
  shipping_methods?: any[];
  total: number;
  currency_code: string;
}

interface CheckoutFormProps {
  cart: Cart;
}

type Step = "shipping" | "delivery" | "payment";

export function CheckoutForm({ cart }: CheckoutFormProps) {
  const [currentStep, setCurrentStep] = useState<Step>("shipping");
  const [shippingInfo, setShippingInfo] = useState({
    first_name: "",
    last_name: "",
    email: "",
    address: "",
    city: "",
    postal_code: "",
    country_code: "FR",
  });
  const [selectedShippingMethod, setSelectedShippingMethod] = useState<string>("");
  const [shippingMethods, setShippingMethods] = useState<any[]>([]);
  const [clientSecret, setClientSecret] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);

  const steps = [
    { id: "shipping", label: "Livraison", icon: User },
    { id: "delivery", label: "Livraison", icon: Truck },
    { id: "payment", label: "Paiement", icon: CreditCard },
  ];

  useEffect(() => {
    if (currentStep === "delivery") {
      loadShippingMethods();
    }
  }, [currentStep]);

  const loadShippingMethods = async () => {
    try {
      const response = await fetch("/api/checkout/shipping-methods");
      const data = await response.json();
      if (data.shippingMethods) {
        setShippingMethods(data.shippingMethods);
      }
    } catch (error) {
      console.error("Error loading shipping methods:", error);
    }
  };

  const handleShippingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("/api/checkout/update-address", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(shippingInfo),
      });

      const data = await response.json();
      if (data.error) {
        toast.add({
          type: "error",
          title: "Erreur",
          description: data.error,
        });
      } else {
        toast.add({
          type: "success",
          title: "Adresse enregistrée",
          description: "Votre adresse de livraison a été enregistrée",
        });
        setCurrentStep("delivery");
      }
    } catch (error) {
      toast.add({
        type: "error",
        title: "Erreur",
        description: "Impossible d'enregistrer l'adresse",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleShippingMethodSelect = async () => {
    if (!selectedShippingMethod) {
      toast.add({
        type: "error",
        title: "Erreur",
        description: "Veuillez sélectionner un mode de livraison",
      });
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/checkout/set-shipping-method", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ shippingMethodId: selectedShippingMethod }),
      });

      const data = await response.json();
      if (data.error) {
        toast.add({
          type: "error",
          title: "Erreur",
          description: data.error,
        });
      } else {
        setCurrentStep("payment");
        await initPayment();
      }
    } catch (error) {
      toast.add({
        type: "error",
        title: "Erreur",
        description: "Impossible de sélectionner le mode de livraison",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const initPayment = async () => {
    try {
      const response = await fetch("/api/checkout/initiate-payment");
      const data = await response.json();
      if (data.paymentSession) {
        setClientSecret(data.paymentSession.data.client_secret);
      }
    } catch (error) {
      console.error("Error initiating payment:", error);
    }
  };

  const handlePaymentSuccess = async () => {
    try {
      const response = await fetch("/api/checkout/complete-order", {
        method: "POST",
      });

      const data = await response.json();
      if (data.order) {
        toast.add({
          type: "success",
          title: "Commande confirmée",
          description: `Votre commande #${data.order.id} a été confirmée`,
        });
        window.location.href = "/checkout/success";
      }
    } catch (error) {
      toast.add({
        type: "error",
        title: "Erreur",
        description: "Impossible de finaliser la commande",
      });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Content */}
      <div className="lg:col-span-2">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      currentStep === step.id
                        ? "bg-primary text-primary-foreground"
                        : steps.findIndex((s) => s.id === currentStep) > index
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {steps.findIndex((s) => s.id === currentStep) > index ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <step.icon className="h-5 w-5" />
                    )}
                  </div>
                  <span className="text-sm mt-2">{step.label}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className="flex-1 h-0.5 bg-muted mx-4" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step 1: Shipping Information */}
        {currentStep === "shipping" && (
          <Card>
            <CardHeader>
              <CardTitle>Informations de livraison</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleShippingSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="first_name">Prénom</Label>
                    <Input
                      id="first_name"
                      value={shippingInfo.first_name}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, first_name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="last_name">Nom</Label>
                    <Input
                      id="last_name"
                      value={shippingInfo.last_name}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, last_name: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={shippingInfo.email}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="address">Adresse</Label>
                  <Input
                    id="address"
                    value={shippingInfo.address}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">Ville</Label>
                    <Input
                      id="city"
                      value={shippingInfo.city}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="postal_code">Code postal</Label>
                    <Input
                      id="postal_code"
                      value={shippingInfo.postal_code}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, postal_code: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="country_code">Pays</Label>
                  <Input
                    id="country_code"
                    value={shippingInfo.country_code}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, country_code: e.target.value })}
                    required
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  Continuer
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Shipping Method */}
        {currentStep === "delivery" && (
          <Card>
            <CardHeader>
              <CardTitle>Mode de livraison</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup value={selectedShippingMethod} onValueChange={setSelectedShippingMethod}>
                <div className="space-y-4">
                  {shippingMethods.map((method) => (
                    <div
                      key={method.id}
                      className={`flex items-center space-x-3 border rounded-lg p-4 cursor-pointer ${
                        selectedShippingMethod === method.id
                          ? "border-primary bg-primary/5"
                          : "border-border"
                      }`}
                      onClick={() => setSelectedShippingMethod(method.id)}
                    >
                      <RadioGroupItem value={method.id} id={method.id} />
                      <div className="flex-1">
                        <Label htmlFor={method.id} className="cursor-pointer">
                          <p className="font-medium">{method.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {method.description || "Livraison standard"}
                          </p>
                        </Label>
                      </div>
                      <span className="font-semibold">
                        {method.price ? formatPrice(method.price.amount, method.price.currency_code) : "Gratuit"}
                      </span>
                    </div>
                  ))}
                </div>
              </RadioGroup>
              <div className="flex gap-4 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep("shipping")}
                  className="w-full"
                >
                  Retour
                </Button>
                <Button onClick={handleShippingMethodSelect} className="w-full" disabled={isLoading}>
                  Continuer
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Payment */}
        {currentStep === "payment" && (
          <Card>
            <CardHeader>
              <CardTitle>Paiement</CardTitle>
            </CardHeader>
            <CardContent>
              {clientSecret && (
                <Elements
                  stripe={stripePromise}
                  options={{ clientSecret, appearance: { theme: "stripe" } }}
                >
                  <PaymentForm onSuccess={handlePaymentSuccess} />
                </Elements>
              )}
              <Button
                variant="outline"
                onClick={() => setCurrentStep("delivery")}
                className="w-full mt-4"
              >
                Retour
              </Button>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Order Summary */}
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Récapitulatif de la commande</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cart.items?.map((item) => (
                <div key={item.id} className="flex justify-between">
                  <div>
                    <p className="font-medium">{item.title}</p>
                    <p className="text-sm text-muted-foreground">Qté: {item.quantity}</p>
                  </div>
                  <span>{formatPrice(item.unit_price * item.quantity, cart.currency_code)}</span>
                </div>
              ))}
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Sous-total</span>
                  <span>{formatPrice(cart.total, cart.currency_code)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Livraison</span>
                  <span>Calculée à l'étape suivante</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                  <span>Total</span>
                  <span>{formatPrice(cart.total, cart.currency_code)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function formatPrice(amount: number, currencyCode: string = "eur"): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: currencyCode.toUpperCase(),
  }).format(amount / 100);
}