export default function FAQPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">FAQ</h1>
        
        <div className="space-y-6">
          <div className="bg-card border rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-2">Comment passer une commande ?</h3>
            <p className="text-muted-foreground">
              Parcourez nos produits, ajoutez-les au panier, puis procédez au paiement. Vous recevrez une confirmation par email.
            </p>
          </div>
          
          <div className="bg-card border rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-2">Quels sont les délais de livraison ?</h3>
            <p className="text-muted-foreground">
              Nous livrons en 24/48h partout en France métropolitaine. Les délais peuvent varier selon les régions.
            </p>
          </div>
          
          <div className="bg-card border rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-2">Comment retourner un produit ?</h3>
            <p className="text-muted-foreground">
              Vous disposez de 14 jours pour retourner un produit. Contactez notre service client pour initier un retour.
            </p>
          </div>
          
          <div className="bg-card border rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-2">Les paiements sont-ils sécurisés ?</h3>
            <p className="text-muted-foreground">
              Oui, tous les paiements sont sécurisés avec les dernières technologies de cryptage SSL.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}