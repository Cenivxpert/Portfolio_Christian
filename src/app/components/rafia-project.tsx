import { ArrowDownRight, ArrowLeft, ArrowRight, Monitor, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { AccessibleModal } from './accessible-modal';
import './rafia-project.css';

const root = '/images/rafia/';
const showcases = [
  { title: 'Le site du restaurant', subtitle: 'Site officiel · réservation · menu multilingue', desktop: 'official-home-desktop.jpg', mobile: 'home-mobile.webp', color: 'site' },
  { title: 'Rafia Manager', subtitle: 'Commandes · tables · suivi du service', desktop: 'manager-desktop.webp', mobile: 'manager-mobile.webp', color: 'manager' },
  { title: 'Du QR au menu digital', subtitle: 'Supports imprimés · 16 langues', desktop: 'menu-desktop.webp', mobile: 'language-mobile.webp', color: 'menu' },
] as const;
const stages = [
  ['Socle technique', 'Premiers écrans et architecture de la carte.'],
  ['Identité visuelle', 'Mise en place du logo et des premières compositions.'],
  ['Accueil immersif', 'Prototype de coucher de soleil animé inspiré de Marrakech.'],
  ['Le rooftop', 'Histoire du restaurant et intégration des visuels du lieu.'],
  ['Menu en 16 langues', 'Sélection de langue et adaptation du parcours visiteur.'],
  ['Galerie et ambiance', 'Intégration des photos et des spécialités.'],
  ['Réservation', 'Formulaire et premier transfert vers WhatsApp.'],
  ['Préproduction', 'Consolidation de la vitrine avant la réservation persistante.'],
] as const;

function DevicePair({ desktop, mobile, title }: { desktop: string; mobile: string; title: string }) {
  return <div className="rafia-devices">
    <div className="rafia-monitor"><img src={root + desktop} alt={`${title} — ordinateur`} loading="lazy" /></div>
    <div className="rafia-phone"><img src={root + mobile} alt={`${title} — smartphone`} loading="lazy" /></div>
  </div>;
}

function CaseStudy({ open, close }: { open: boolean; close: () => void }) {
  const [stage, setStage] = useState(0);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const stageNumber = String(stage + 1).padStart(2, '0');
  return <AccessibleModal open={open} onClose={close} wide title="Rafia Rooftop Restaurant — Étude de cas" description="Marrakech, Maroc · Projet client indépendant · Décembre 2026 · En ligne">
    <div className="space-y-8 rafia-case">
      <DevicePair desktop="official-home-desktop.jpg" mobile="home-mobile.webp" title="Site Rafia" />
      <div className="rafia-public-links"><a href="https://rafiarestaurant.com/" target="_blank" rel="noopener noreferrer">Visiter Rafia Restaurant ↗</a><a href="https://rafiarestaurant.com/menu/carte/" target="_blank" rel="noopener noreferrer">Carte digitale ↗</a><a href="https://rafiarestaurant.com/pour-les-fetes/" target="_blank" rel="noopener noreferrer">Pour les fêtes ↗</a></div>
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rafia-case-panel"><h3>Le besoin</h3><p>Simplifier le parcours des visiteurs internationaux et permettre au restaurant de gérer ses réservations, sa carte et les commandes sur place depuis un même outil.</p></div>
        <div className="rafia-case-panel"><h3>Mon rôle</h3><p>Cadrage, réalisation UI/UX et développement web, gestion du projet, tests et itérations avec le restaurant. Conception du parcours client et du back-office.</p></div>
      </section>
      <section className="space-y-4"><h3 className="text-2xl font-bold">Une solution, trois parcours</h3>
        {showcases.map((item) => <div key={item.title} className="rafia-case-panel"><h4 className="font-semibold text-lg">{item.title}</h4><p>{item.subtitle}</p><DevicePair {...item} />{item.color === 'manager' && <p className="text-xs">Interface réelle du build de test, données fictives.</p>}</div>)}
        <div className="rafia-case-panel"><h4 className="font-semibold text-lg">Supports QR</h4><div className="grid grid-cols-2 gap-3 mt-3"><figure><img className="rounded-xl w-full" src={root+'qr-green.webp'} alt="Carte QR verte temporaire" loading="lazy"/><figcaption className="mt-2 text-sm">Aperçu temporaire</figcaption></figure><figure><img className="rounded-xl w-full" src={root+'qr-orange.webp'} alt="Carte QR orange destinée au site officiel" loading="lazy"/><figcaption className="mt-2 text-sm">Domaine officiel</figcaption></figure></div></div>
      </section>
      <section className="rafia-campaign"><img src={root + 'official-holidays-desktop.jpg'} alt="Rafia Restaurant — page Pour les fêtes, publiée sur rafiarestaurant.com" loading="lazy" decoding="async"/><div><p className="rafia-eyebrow">CAMPAGNE SAISONNIÈRE · 2026–2027</p><h4>Pour les fêtes</h4><p>Landing page multilingue de Noël et du Nouvel An : parallax, galerie, quatre formules et réservation dédiée, avec choix des menus. Campagne du 24 décembre au 1er janvier.</p><a href="https://rafiarestaurant.com/pour-les-fetes/" target="_blank" rel="noopener noreferrer">Découvrir la page festive ↗</a></div></section>
      <section className="rafia-case-panel space-y-4"><div><p className="text-primary uppercase tracking-widest text-xs font-semibold">Making-of · archives du 5 décembre 2026</p><h3 className="text-2xl font-bold mt-2">De la première version à la préproduction</h3><p className="mt-2">Huit étapes documentées à partir des captures originales des tests. Sélectionnez une étape et changez de format pour voir son évolution.</p></div>
        <div className="rafia-stage-list" aria-label="Étapes du making-of">{stages.map(([name],i)=><button key={name} type="button" aria-pressed={i===stage} onClick={()=>setStage(i)}><span>{String(i+1).padStart(2,'0')}</span>{name}</button>)}</div>
        <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-xs text-primary">ÉTAPE {stage+1} / {stages.length}</p><h4 className="font-semibold">{stages[stage][0]}</h4></div><div className="rafia-device-toggle" aria-label="Format de capture"><button aria-pressed={device==='desktop'} onClick={()=>setDevice('desktop')}><Monitor size={17}/> PC</button><button aria-pressed={device==='mobile'} onClick={()=>setDevice('mobile')}><Smartphone size={17}/> Mobile</button></div></div>
        <p>{stages[stage][1]}</p><div className="rafia-history-image"><img src={`${root}step-${stageNumber}-${device}.webp`} alt={`Étape ${stage+1} : ${stages[stage][0]} — ${device==='desktop'?'ordinateur':'mobile'}`}/></div>
        <div className="flex justify-between gap-2"><button className="rafia-control" disabled={stage===0} onClick={()=>setStage(stage-1)}><ArrowLeft size={16}/> Précédent</button><button className="rafia-control" disabled={stage===stages.length-1} onClick={()=>setStage(stage+1)}>Suivant <ArrowRight size={16}/></button></div>
      </section>
      <section className="rafia-case-panel"><h3 className="text-xl font-bold">Architecture et recette</h3><p>React, Next.js, TypeScript, Supabase, Cloudflare Workers, GitHub Actions et Playwright. Les commandes sur table et le suivi du service ont fait l'objet de tests utilisateur et de corrections successives. Le domaine officiel rafiarestaurant.com est en ligne. Les réservations sont centralisées dans Rafia Manager, avec notification au chef, confirmation par e-mail et message WhatsApp prérempli à envoyer manuellement.</p><div className="flex flex-wrap gap-2 mt-4">{['Gestion de projet IT','UI/UX','Full-stack','QA','Internationalisation'].map(x=><span key={x} className="rafia-tag">{x}</span>)}</div></section>
      <p className="text-sm text-muted-foreground">Projet réalisé pour Rafia Rooftop Restaurant, établissement indépendant. Aucun accès au back-office réel ni donnée client n’est partagé.</p>
    </div>
  </AccessibleModal>;
}

export function RafiaProject() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  return <article className="rafia-feature" aria-labelledby="rafia-title">
    <div className="rafia-feature-heading"><div><p className="rafia-eyebrow">01 / PROJET CLIENT · 2026</p><h3 id="rafia-title">Rafia Rooftop Restaurant</h3><p className="text-muted-foreground mt-3">Site officiel de Rafia Restaurant Rooftop à Marrakech, carte interactive en 16 langues, réservations et application de gestion du service.</p></div><span className="rafia-status">En ligne</span></div>
    <div className="rafia-fan" aria-label="Aperçus du projet sur ordinateur">
      {showcases.map((item,i)=>{const pos=(i-active+3)%3; return <button key={item.title} type="button" className={`rafia-fan-card rafia-${item.color} position-${pos}`} aria-pressed={i===active} aria-label={`Afficher ${item.title}`} onClick={()=>setActive(i)}><span className="rafia-card-label">{item.title}</span><DevicePair {...item}/><span className="rafia-card-caption">{item.subtitle}</span></button>})}
    </div>
    <div className="rafia-fan-controls" aria-label="Choisir une interface">{showcases.map((item,i)=><button key={item.title} aria-pressed={i===active} onClick={()=>setActive(i)}>{item.title}</button>)}</div>
    <div className="rafia-mobile-stack" aria-label="Aperçus du projet sur mobile">
      {showcases.map((item,i)=><div className={`rafia-mobile-card rafia-${item.color}`} key={item.title}><span className="rafia-card-label">0{i+1} / {item.title}</span><DevicePair {...item}/><span className="rafia-card-caption">{item.subtitle}</span></div>)}
    </div>
    <section className="rafia-campaign"><img src={root + 'official-holidays-desktop.jpg'} alt="Rafia Restaurant — page Pour les fêtes, publiée sur rafiarestaurant.com" loading="lazy" decoding="async"/><div><p className="rafia-eyebrow">CAMPAGNE SAISONNIÈRE · 2026–2027</p><h4>Pour les fêtes</h4><p>Landing page multilingue de Noël et du Nouvel An : parallax, galerie, quatre formules et réservation dédiée, avec choix des menus. Campagne du 24 décembre au 1er janvier.</p><a href="https://rafiarestaurant.com/pour-les-fetes/" target="_blank" rel="noopener noreferrer">Découvrir la page festive ↗</a></div></section>
    <div className="rafia-public-links"><a href="https://rafiarestaurant.com/" target="_blank" rel="noopener noreferrer">Visiter Rafia Restaurant ↗</a><a href="https://rafiarestaurant.com/menu/carte/" target="_blank" rel="noopener noreferrer">Carte digitale ↗</a><a href="https://rafiarestaurant.com/pour-les-fetes/" target="_blank" rel="noopener noreferrer">Pour les fêtes ↗</a></div>
    <div className="rafia-feature-foot"><div className="flex flex-wrap gap-2">{['Gestion de projet','UI/UX','Next.js','Supabase','Cloudflare'].map(item=><span className="rafia-tag" key={item}>{item}</span>)}</div><button type="button" className="rafia-cta" onClick={()=>setOpen(true)}>Découvrir le projet <ArrowDownRight size={19}/></button></div>
    <p className="text-xs text-muted-foreground mt-4">Captures authentiques : accueil et campagne sur le domaine officiel (21 décembre 2026). Aperçus mobiles et Manager issus des tests du projet, avec données de démonstration.</p>
    <CaseStudy open={open} close={()=>setOpen(false)}/>
  </article>;
}
