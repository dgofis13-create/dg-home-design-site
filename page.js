'use client'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import Button from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import { CheckCircle2, Sparkles, Sofa, Armchair, Table as TableIcon, Ruler } from 'lucide-react'

function Header(){
  const items=[
    {href:'#produits', label:'Produits'},
    {href:'#chaises-fauteuils', label:'Chaises & Fauteuils'},
    {href:'#pergolas', label:'Pergolas & Parasols'},
    {href:'#realisations', label:'Réalisations'},
    {href:'#apropos', label:'À propos'},
    {href:'#contact', label:'Contact'},
  ]
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-neutral-900 text-white grid place-items-center shadow-md">
            <Sparkles className="h-5 w-5"/>
          </div>
          <div className="leading-tight">
            <div className="text-lg font-bold tracking-wide">DG HOME DESIGN</div>
            <div className="text-xs text-neutral-500 -mt-0.5">Mobilier & Agencement</div>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          {items.map(it => <a key={it.href} href={it.href} className="text-sm text-neutral-700 hover:text-neutral-900 transition">{it.label}</a>)}
          <a href="#contact"><Button className="rounded-2xl">Demander un devis</Button></a>
        </nav>
      </div>
    </header>
  )
}

function Hero(){
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-300 via-white to-white"/>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Créateur et fournisseur de mobilier professionnel</h1>
          <p className="mt-5 text-neutral-600 text-lg md:text-xl">
            Canapés, fauteuils, tables basses, poufs… et <strong>pergolas / aménagements extérieurs</strong>. DG HOME DESIGN accompagne les hôtels, restaurants et cafés de la conception à l'installation, avec une production réalisée majoritairement en Turquie via nos partenaires.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact"><Button className="rounded-2xl">Obtenir un devis</Button></a>
            <a href="#realisations"><Button variant="outline" className="rounded-2xl">Voir nos réalisations</Button></a>
          </div>
          <div className="mt-6 flex items-center gap-4 text-sm text-neutral-500">
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/>Fabrication soignée</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/>Délais maîtrisés</div>
            <div className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/>Livraison & pose</div>
          </div>
        </div>
        <div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl">
            <Image src="/images/ambiance_restaurant.jpg" alt="Ambiance DG HOME" fill className="object-cover"/>
          </div>
        </div>
      </div>
    </section>
  )
}

function Highlights(){
  const items=[
    {icon:<Sofa className="h-5 w-5"/>, title:"Canapés & Banquettes", desc:"Confort durable, tissus pros, anti-taches."},
    {icon:<Armchair className="h-5 w-5"/>, title:"Fauteuils", desc:"Styles contemporains et intemporels."},
    {icon:<TableIcon className="h-5 w-5"/>, title:"Tables basses", desc:"Bois, métal, marbre : finitions au choix."},
    {icon:<Ruler className="h-5 w-5"/>, title:"Sur-mesure", desc:"Conception et 3D pour vos espaces."},
  ]
  return (
    <section className="mx-auto max-w-7xl" id="produits">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map(it => (
          <Card key={it.title} className="rounded-3xl">
            <CardHeader className="flex flex-row items-center gap-3">
              <div className="h-10 w-10 rounded-2xl bg-neutral-900 text-white grid place-items-center">{it.icon}</div>
              <div>
                <CardTitle className="text-base">{it.title}</CardTitle>
                <CardDescription>{it.desc}</CardDescription>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  )
}

function GridImages({items, cols='lg:grid-cols-4'}){
  return (
    <div className={`grid sm:grid-cols-2 ${cols} gap-6`}>
      {items.map(p => (
        <Card key={p.title} className="rounded-3xl overflow-hidden">
          <div className="aspect-[4/3] overflow-hidden relative">
            <Image src={p.img} alt={p.title} fill className="object-cover"/>
          </div>
          <CardHeader>
            <CardTitle className="text-lg">{p.title}</CardTitle>
            <CardDescription className="flex flex-wrap gap-2">
              {p.tags?.map(t => <Badge key={t} className="rounded-xl">{t}</Badge>)}
            </CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  )
}

function ChaisesFauteuils(){
  const items=[
    {title:'Fauteuil vert velours', img:'/images/chaise_vert_velours.jpg', tags:['Velours','Bois & métal','Fabrication Turquie']},
    {title:'Salon restaurant design', img:'/images/salon_design.jpg', tags:['Mobilier intérieur','Structure alu','Coussins confort']},
    {title:'Banquette extérieure tressée', img:'/images/banquette_tressee.jpg', tags:['Tressage corde','Coussins outdoor','Alu noir']},
    {title:'Fauteuil tressé kaki', img:'/images/fauteuil_kaki.jpg', tags:['Corde synthétique','Structure alu champagne','Confort extérieur']},
    {title:'Fauteuil capitonné cuir brun', img:'/images/fauteuil_cuir_brun.jpg', tags:['Cuir matelassé','Piétement bois','Style lounge']},
    {title:'Ambiance restaurant haut de gamme', img:'/images/ambiance_restaurant.jpg', tags:['Design intérieur','Velours bleu','Fabrication Turquie']},
    {title:'Chaises bois & cuir moderne', img:'/images/chaises_bois_cuir.jpg', tags:['Bois massif','Cuir synthétique','Style contemporain']},
  ]
  return (
    <section id="chaises-fauteuils" className="space-y-6">
      <div className="flex items-end justify-between">
        <h2 className="text-2xl md:text-3xl font-bold">Chaises & Fauteuils</h2>
        <span className="text-sm text-neutral-600">HORECA · Intérieur · Extérieur</span>
      </div>
      <p className="text-sm text-neutral-500">Collection de chaises et fauteuils professionnels, fabriqués en Turquie avec des matériaux de qualité.</p>
      <GridImages items={items} cols="lg:grid-cols-3"/>
    </section>
  )
}

function Pergolas(){
  const items=[
    {title:'Pergola bioclimatique lumineuse', img:'/images/pergola_lumineuse.png', tags:['Lames orientables','LED intégrées','Étanchéité']},
    {title:'Pergola vitrée panoramique', img:'/images/pergola_vitree.png', tags:['Fermeture verre','Aluminium','Design moderne']},
    {title:'Pergola motorisée aluminium', img:'/images/pergola_motorisee.png', tags:['Motorisée','Sur-mesure','Fabrication Turquie']},
    {title:'Pergola bord de mer', img:'/images/pergola_bord_mer.png', tags:['Résistante au vent','Protection UV','Inox']},
    {title:'Parasol professionnel – Chez les Filles', img:'/images/parasol_2.jpg', tags:['Grande envergure','Toile imperméable','Structure alu']},
  ]
  return (
    <section id="pergolas" className="space-y-6">
      <div className="flex items-end justify-between">
        <h2 className="text-2xl md:text-3xl font-bold">Pergolas, Parasols & Extérieurs</h2>
        <span className="text-sm text-neutral-600">Pergolas · Parasols · Terrasses · Claustras · Carports</span>
      </div>
      <GridImages items={items}/>
    </section>
  )
}

function Realisations(){
  const items=[
    {title:'Projet terrasse vitrée', img:'/images/parasol_1.jpg'},
    {title:'Pergola & vue mer', img:'/images/parasol_4.jpg'},
    {title:'Ambiance lounge', img:'/images/parasol_3.jpg'},
    {title:'Terrasse végétalisée', img:'/images/salon_design.jpg'},
  ]
  return (
    <section id="realisations" className="space-y-6">
      <div className="flex items-end justify-between">
        <h2 className="text-2xl md:text-3xl font-bold">Réalisations</h2>
        <span className="text-sm text-neutral-600">Hôtels · Restaurants · Cafés</span>
      </div>
      <GridImages items={items}/>
    </section>
  )
}

function APropos(){
  return (
    <section id="apropos" className="space-y-6">
      <h2 className="text-2xl md:text-3xl font-bold">À propos</h2>
      <div className="grid md:grid-cols-2 gap-6 items-center">
        <div className="rounded-3xl overflow-hidden relative aspect-[4/3]">
          <Image src="/images/ambiance_restaurant.jpg" alt="Atelier et matériaux" fill className="object-cover"/>
        </div>
        <div className="space-y-4">
          <p className="text-neutral-700 leading-relaxed">
            DG HOME DESIGN collabore principalement avec des fabricants en Turquie (Bursa, Istanbul) et accompagne les professionnels (HORECA) sur l'ensemble du cycle de vie du mobilier : sourcing, personnalisation, fabrication, import, livraison et pose.
          </p>
          <ul className="grid sm:grid-cols-2 gap-3 text-sm">
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/>Réseau d'ateliers en Turquie & Europe</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/>Tissus pro (M1, anti-taches)</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/>SAV réactif</li>
            <li className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4"/>Intervention nationale</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contact(){
  return (
    <section id="contact" className="space-y-6">
      <h2 className="text-2xl md:text-3xl font-bold">Contact & Devis</h2>
      <div className="grid md:grid-cols-5 gap-6">
        <Card className="md:col-span-3">
          <CardHeader>
            <CardTitle className="text-lg">Décrivez votre besoin</CardTitle>
            <CardDescription>Nous revenons vers vous sous 24h ouvrées.</CardDescription>
          </CardHeader>
          <div className="p-4 grid gap-4">
            <div className="grid md:grid-cols-2 gap-4">
              <Input placeholder="Nom / Société"/>
              <Input placeholder="Email" type="email"/>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <Input placeholder="Téléphone"/>
              <Input placeholder="Ville"/>
            </div>
            <Textarea className="min-h-[140px]" placeholder="Expliquez votre projet (typologie, quantités, délais)…"/>
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="text-xs text-neutral-500">En envoyant ce formulaire, vous acceptez d'être recontacté(e).</div>
              <Button className="rounded-2xl">Envoyer la demande</Button>
            </div>
          </div>
        </Card>
        <div className="md:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Coordonnées</CardTitle>
              <CardDescription>DG HOME DESIGN</CardDescription>
            </CardHeader>
            <div className="p-4 space-y-1 text-sm">
              <div>+33 6 00 00 00 00</div>
              <div>contact@dghomedesign.fr</div>
              <div>15 rue de Provence, 13520 Maussane-les-Alpilles</div>
            </div>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Réseaux sociaux</CardTitle>
              <CardDescription>Instagram · Facebook · LinkedIn</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </section>
  )
}

function Footer(){
  return (
    <footer className="border-t mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 text-sm text-neutral-600 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>© {new Date().getFullYear()} DG HOME DESIGN — Tous droits réservés</div>
        <div className="flex items-center gap-4">
          <a className="hover:text-neutral-900" href="#">Mentions légales</a>
          <a className="hover:text-neutral-900" href="#">Politique de confidentialité</a>
        </div>
      </div>
    </footer>
  )
}

export default function Page(){
  const [show, setShow] = useState(false)
  useEffect(()=>{
    const onScroll=()=>setShow(window.scrollY>600);
    window.addEventListener('scroll', onScroll);
    return ()=>window.removeEventListener('scroll', onScroll);
  },[])
  return (
    <div>
      <Header/>
      <Hero/>
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-24 pb-24">
        <Highlights/>
        <ChaisesFauteuils/>
        <Pergolas/>
        <Realisations/>
        <APropos/>
        <Contact/>
      </main>
      <Footer/>
      {show && (
        <button onClick={()=>window.scrollTo({top:0, behavior:'smooth'})} className="fixed bottom-6 right-6 rounded-2xl shadow-lg bg-neutral-900 text-white px-3 py-2 text-sm">
          Haut de page
        </button>
      )}
    </div>
  )
}
