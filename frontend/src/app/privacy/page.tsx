export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">Confidentialité</h1>
        
        <div className="prose prose-lg mx-auto">
          <p className="text-lg text-muted-foreground mb-6">
            Dernière mise à jour : 3 Août 2026
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Collecte des Données</h2>
          <p className="text-muted-foreground mb-6">
            Nous collectons uniquement les données nécessaires au traitement de vos commandes et à l'amélioration de votre expérience.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Utilisation des Données</h2>
          <p className="text-muted-foreground mb-6">
            Vos données sont utilisées pour traiter vos commandes, vous contacter concernant vos achats, et améliorer nos services.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Protection des Données</h2>
          <p className="text-muted-foreground mb-6">
            Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données personnelles contre tout accès non autorisé.
          </p>
        </div>
      </div>
    </div>
  );
}