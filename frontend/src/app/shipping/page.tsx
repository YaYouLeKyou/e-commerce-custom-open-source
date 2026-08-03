export default function ShippingPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">Livraison</h1>
        
        <div className="prose prose-lg mx-auto">
          <p className="text-lg text-muted-foreground mb-6">
            Nous nous engageons à vous livrer vos commandes rapidement et en toute sécurité.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Délais de Livraison</h2>
          <p className="text-muted-foreground mb-6">
            France métropolitaine : 24/48h<br />
            Europe : 3-5 jours ouvrables<br />
            International : 5-10 jours ouvrables
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Frais de Livraison</h2>
          <p className="text-muted-foreground mb-6">
            France métropolitaine : Offerts dès 50€ d'achat<br />
            Europe : À partir de 5,90€<br />
            International : À partir de 12,90€
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Suivi de Commande</h2>
          <p className="text-muted-foreground mb-6">
            Vous recevrez un numéro de suivi par email dès l'expédition de votre commande. Vous pourrez suivre votre colis en temps réel.
          </p>
        </div>
      </div>
    </div>
  );
}