export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">Contact</h1>
        
        <div className="prose prose-lg mx-auto">
          <p className="text-lg text-muted-foreground mb-6">
            Nous sommes là pour vous aider. N'hésitez pas à nous contacter pour toute question ou demande d'information.
          </p>
          
          <div className="bg-card border rounded-lg p-8 mt-8">
            <h2 className="text-2xl font-semibold mb-4">Nos Coordonnées</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <p className="text-muted-foreground">contact@ecommerce.fr</p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-1">Téléphone</h3>
                <p className="text-muted-foreground">+33 1 23 45 67 89</p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-1">Adresse</h3>
                <p className="text-muted-foreground">
                  123 Rue de la Paix<br />
                  75002 Paris, France
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold mb-1">Horaires</h3>
                <p className="text-muted-foreground">
                  Lundi - Vendredi: 9h00 - 18h00<br />
                  Samedi: 10h00 - 16h00
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}