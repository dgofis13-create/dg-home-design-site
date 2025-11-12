export const metadata = {
  title: "DG HOME DESIGN – Mobilier & Extérieurs",
  description: "Mobilier HORECA, pergolas & parasols – Production Turquie, livraison & pose.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-gradient-to-b from-neutral-50 to-white text-neutral-900">
        {children}
      </body>
    </html>
  )
}
