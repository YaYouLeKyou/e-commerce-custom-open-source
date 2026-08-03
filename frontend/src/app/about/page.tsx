export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">À propos</h1>
        
        <div className="prose prose-lg mx-auto">
          <p className="text-lg text-muted-foreground mb-6">
            Bienvenue sur notre plateforme e-commerce, votre destination shopping en ligne de confiance.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Notre Mission</h2>
          <p className="text-muted-foreground mb-6">
            Nous nous engageons à vous offrir des produits de qualité exceptionnelle, soigneusement sélectionnés pour répondre à vos besoins et dépasser vos attentes.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Qualité et Authenticité</h2>
          <p className="text-muted-foreground mb-6">
            Chaque produit de notre catalogue est choisi avec le plus grand soin. Nous travaillons directement avec des fournisseurs de confiance pour garantir l'authenticité et la qualité de chaque article.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4">Service Client</h2>
          <p className="text-muted-foreground mb-6">
            Notre équipe est à votre disposition pour vous accompagner à chaque étape de votre expérience d'achat. N'hésitez pas à nous contacter pour toute question.
          </p>
        </div>
      </div>
    </div>
  );
}