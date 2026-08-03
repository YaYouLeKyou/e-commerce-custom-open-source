export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">Conditions Générales</h1>
        
        <div className="prose prose-lg mx-auto">
          <p className="text-lg text-muted-foreground mb-6">
            Dernière mise à jour : 3 Août 2026
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Acceptation des Conditions</h2>
          <p className="text-muted-foreground mb-6">
            En utilisant notre site, vous acceptez ces conditions générales dans leur intégralité.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Commandes et Paiements</h2>
          <p className="text-muted-foreground mb-6">
            Toutes les commandes sont soumises à acceptation. Nous nous réservons le droit de refuser toute commande. Les paiements sont sécurisés et traités par Stripe.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Livraison</h2>
          <p className="text-muted-foreground mb-6">
            Nous nous efforçons de respecter les délais de livraison indiqués. Cependant, nous ne pouvons être tenus responsables des retards indépendants de notre volonté.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Retours et Remboursements</h2>
          <p className="text-muted-foreground mb-6">
            Vous disposez de 14 jours pour retourner un produit. Les articles doivent être dans leur état d'origine. Les remboursements sont effectués sous 14 jours.
          </p>
        </div>
      </div>
    </div>
  );
}