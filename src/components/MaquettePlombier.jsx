import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Wrench,
  Phone,
  Snowflake,
  Flame,
  ShowerHead,
  Clock,
  CheckCircle2,
  MapPin,
  Mail,
  Calendar,
  ShieldCheck,
  Star,
  ChevronRight,
} from "lucide-react";

// ---------- CONFIG (modifiable) ----------
const company = {
  name: "RESO KOCH",
  phone: "06 12 34 56 78",
  email: "contact@dupont-energies.fr",
  baseCity: "Châlons-en-Champagne et alentours",
  badges: ["RGE", "QualiPAC", "Garantie décennale"],
};

// Variants pour de petites animations douces
const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function MaquettePlombier() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      {/* Bouton d'appel d'urgence mobile */}
      <a
        href={`tel:${company.phone.replaceAll(' ', '')}`}
        className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-3 text-white shadow-lg shadow-emerald-600/20 ring-1 ring-white/20 md:hidden"
      >
        <Phone className="h-4 w-4" />
        Urgence 24/7
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/80 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 overflow-hidden rounded-xl ring-1 ring-slate-200 bg-white">
                <img src="/logo-resokoch.png" alt="RESO KOCH" className="h-full w-full object-contain p-1" />
              </div>
              <div className="leading-tight">
                <p className="text-lg font-semibold">{company.name}</p>
                <p className="text-xs text-slate-500">Plomberie • Clim • PAC • Chaudière</p>
              </div>
            </div>
            <nav className="hidden gap-6 text-sm md:flex">
              <a href="#services" className="hover:text-sky-700">Services</a>
              <a href="#atouts" className="hover:text-sky-700">Pourquoi nous ?</a>
              <a href="/realisations" className="hover:text-sky-700">Réalisations</a>
              <a href="#avis" className="hover:text-sky-700">Avis</a>
              <a href="#contact" className="hover:text-sky-700">Devis</a>
            </nav>
            <div className="hidden items-center gap-3 md:flex">
              <a
                href={`tel:${company.phone.replaceAll(' ', '')}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:border-sky-200 hover:bg-sky-50"
              >
                <Phone className="h-4 w-4 text-emerald-600" /> {company.phone}
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-sky-700"
              >
                Demander un devis <ChevronRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-sky-50/80 via-white to-white" />
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pb-16 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <motion.div initial="hidden" animate="show" variants={fadeUp}>
              <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                Plombier chauffagiste à <span className="text-sky-700">{company.baseCity}</span>
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-slate-600">
                Installation, rénovation et dépannage de <strong>plomberie</strong>,
                <strong> climatisation</strong>, <strong>pompe à chaleur & chaudière</strong>,
                et <strong>création de salles de bain</strong>. Intervention rapide et soignée.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-sky-700"
                >
                  Obtenir un devis gratuit <ChevronRight className="h-5 w-5" />
                </a>
                <a
                  href={`tel:${company.phone.replaceAll(' ', '')}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-medium hover:border-sky-200 hover:bg-sky-50"
                >
                  <Phone className="h-5 w-5 text-emerald-600" /> Urgence 24/7
                </a>
              </div>
              <ul className="mt-6 flex flex-wrap gap-3 text-sm text-slate-600">
                {company.badges.map((b) => (
                  <li
                    key={b}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1"
                  >
                    <ShieldCheck className="h-4 w-4 text-emerald-600" /> {b}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-sky-50 via-white to-slate-50 p-2 shadow-sm">
                <img src="/PlomberieChaudiere.jpg" alt="Installation chaudière — RESO KOCH à Châlons-en-Champagne" loading="lazy" className="h-full w-full rounded-2xl object-cover" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Nos services
        </motion.h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          Une offre complète pour votre confort thermique et sanitaire.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Plomberie",
              Icon: Wrench,
              img: "/PlomberieChaudiere.jpg",
              bullets: [
                "Recherche et réparation de fuites",
                "Réseaux eau froide/chaude & évacuations",
                "Remplacement de robinetterie & WC",
              ],
            },
            {
              title: "Climatisation",
              Icon: Snowflake,
              img: "/EntretienClim.jpg",
              bullets: [
                "Pose mono/multi-split",
                "Entretien & recharge",
                "Conseil sur le rendement & économies",
              ],
            },
            {
              title: "Pompe à chaleur & Chaudière",
              Icon: Flame,
              img: "/Chaudiere.jpg",
              bullets: [
                "Installation PAC air/eau, air/air",
                "Remplacement chaudière gaz/fioul",
                "Mise en service & entretien",
              ],
            },
            {
              title: "Salles de bain clé en main",
              Icon: ShowerHead,
              img: "/Chaudiere2.jpg",
              bullets: [
                "Conception 3D & sélection matériaux",
                "Carrelage, plomberie, électricité",
                "Accessibilité & douches à l'italienne",
              ],
            },
            {
              title: "Dépannage & Urgences",
              Icon: Clock,
              img: "/PlomberieChaudiere.jpg",
              bullets: [
                "Intervention rapide 24/7",
                "Dégorgement, débouchage, chauffe-eau",
                "Mise en sécurité & devis immédiat",
              ],
            },
            {
              title: "Entretien & Contrats",
              Icon: CheckCircle2,
              img: "/EntretienClim.jpg",
              bullets: [
                "Visites annuelles PAC/chaudière",
                "Désembouage circuit chauffage",
                "Contrats de maintenance",
              ],
            },
          ].map(({ title, Icon, bullets, img }) => (
            <motion.div
              key={title}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
            >
              {img && (
                <img src={img} alt={title} loading="lazy" className="mb-4 aspect-video w-full rounded-xl object-cover" />
              )}
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-sky-50 p-3 text-sky-700 ring-1 ring-sky-100">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{title}</h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600">
                    {bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-600" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Atouts */}
      <section id="atouts" className="bg-white/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Pourquoi choisir {company.name} ?
          </motion.h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Intervention rapide",
                desc: "Créneaux le jour même selon disponibilité et astreinte 24/7 pour les urgences.",
                Icon: Clock,
              },
              {
                title: "Travail garanti",
                desc: "Assurance décennale, pièces certifiées, respect des normes DTU.",
                Icon: ShieldCheck,
              },
              {
                title: "Transparence",
                desc: "Devis clair, photos avant/après, conseils d'entretien.",
                Icon: CheckCircle2,
              },
            ].map(({ title, desc, Icon }) => (
              <motion.div
                key={title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-sky-50 p-3 text-sky-700 ring-1 ring-sky-100">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Réalisations (aperçu) */}
      <section id="realisations" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="text-2xl font-bold tracking-tight sm:text-3xl"
        >
          Nos réalisations
        </motion.h2>
        <p className="mt-2 max-w-3xl text-slate-600">
          Avant / après, salles de bain, climatiseurs, pompes à chaleur…
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { src: "/PlomberieChaudiere.jpg", alt: "Installation chaudière — Châlons-en-Champagne" },
            { src: "/Chaudiere.jpg", alt: "Chaudière — pose et raccordements" },
            { src: "/Chaudiere2.jpg", alt: "Chaudière — mise en service" },
            { src: "/EntretienClim.jpg", alt: "Entretien et maintenance climatisation" },
          ].map(({ src, alt }) => (
            <figure key={src} className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition group-hover:scale-[1.02]" />
              <figcaption className="absolute bottom-2 left-2 rounded bg-white/80 px-2 py-1 text-xs text-slate-700 backdrop-blur">{alt}</figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-6">
          <a href="/realisations" className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-sky-700">
            Voir toutes les réalisations <ChevronRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Avis clients */}
      <section id="avis" className="bg-white/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Avis de nos clients
          </motion.h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Camille R.",
                text:
                  "Intervention rapide pour une fuite un dimanche. Professionnel, efficace et tarif conforme au devis.",
              },
              {
                name: "Mehdi A.",
                text:
                  "Installation d'une PAC air/eau et dépose ancienne chaudière : travail propre et explications claires.",
              },
              {
                name: "Sofia L.",
                text:
                  "Salle de bain refaite à neuf, superbe résultat ! Délais respectés.",
              },
            ].map(({ name, text }) => (
              <div key={name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 text-slate-700">“{text}”</p>
                <p className="mt-2 text-sm font-medium text-slate-500">{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Zone d'intervention + CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Zones d'intervention</h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Nous intervenons sur {company.baseCity}. Déplacements possibles sur demande.
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-700 sm:max-w-md">
              {["Châlons-en-Champagne","Saint-Memmie","Fagnières","Sarry","Compertrix","Recy",].map((z) => (
                <li key={z} className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-sky-700" /> {z}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-sky-50 via-white to-slate-50 p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-slate-500">Besoin d'un devis ?</p>
                <p className="text-xl font-semibold">Parlez-nous de votre projet</p>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 font-semibold text-white shadow-sm hover:bg-sky-700"
              >
                Formulaire <ChevronRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white/60 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Questions fréquentes</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              {
                q: "Intervenez-vous en urgence ?",
                a: "Oui, une ligne d'astreinte est disponible 24/7. Nous sécurisons, réparons si possible immédiatement, et proposons un devis détaillé.",
              },
              {
                q: "Faites-vous des devis gratuits ?",
                a: "Bien sûr. Les devis sont gratuits et sans engagement. Pour certains diagnostics complexes, un forfait peut être imputé puis déduit en cas d'acceptation.",
              },
              {
                q: "Aidez-vous pour les aides financières ?",
                a: "Nous vous accompagnons sur les dispositifs en vigueur (MaPrimeRénov', CEE) pour les PAC et chaudières si éligibles.",
              },
              {
                q: "Proposez-vous l'entretien annuel ?",
                a: "Oui, nous proposons l'entretien des PAC, climatisations et chaudières avec attestation et carnet d'entretien.",
              },
            ].map(({ q, a }) => (
              <div key={q} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="font-semibold">{q}</p>
                <p className="mt-2 text-slate-600">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Demander un devis</h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Dites-nous en plus sur votre besoin. Nous revenons vers vous sous 24h ouvrées.
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <a
                href={`tel:${company.phone.replaceAll(' ', '')}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 font-medium hover:border-sky-200 hover:bg-sky-50"
              >
                <Phone className="h-4 w-4 text-emerald-600" /> {company.phone}
              </a>
              <a
                href={`mailto:${company.email}`}
                className="ml-3 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 font-medium hover:border-sky-200 hover:bg-sky-50"
              >
                <Mail className="h-4 w-4 text-sky-700" /> {company.email}
              </a>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Formulaire soumis (exemple). Connectez à votre outil préféré.");
            }}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label className="text-sm font-medium">Nom</label>
                <input className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-sky-400" required />
              </div>
              <div className="sm:col-span-1">
                <label className="text-sm font-medium">Téléphone</label>
                <input type="tel" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-sky-400" required />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium">E‑mail</label>
                <input type="email" className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-sky-400" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium">Service souhaité</label>
                <select className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 outline-none focus:border-sky-400">
                  <option>Plomberie</option>
                  <option>Climatisation</option>
                  <option>Pompe à chaleur & Chaudière</option>
                  <option>Salle de bain</option>
                  <option>Dépannage</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium">Votre message</label>
                <textarea rows={5} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 outline-none focus:border-sky-400" />
              </div>
              <div className="sm:col-span-2 flex items-center justify-between">
                <p className="text-xs text-slate-500">En envoyant, vous acceptez d'être recontacté par {company.name}.</p>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 font-semibold text-white shadow-sm hover:bg-sky-700"
                >
                  Envoyer la demande <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white/80 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 overflow-hidden rounded-xl ring-1 ring-slate-200 bg-white">
                  <img src="/logo-resokoch.png" alt="RESO KOCH" className="h-full w-full object-contain p-1" />
                </div>
                <p className="text-lg font-semibold">{company.name}</p>
              </div>
              <p className="mt-3 max-w-sm text-sm text-slate-600">
                Artisan plombier chauffagiste – installations, rénovations et dépannages.
              </p>
              <ul className="mt-3 flex flex-wrap gap-2 text-xs text-slate-500">
                {company.badges.map((b) => (
                  <li key={b} className="rounded-full border border-slate-200 bg-white px-2 py-1">{b}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold">Contact</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-emerald-600" /> {company.phone}
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-sky-700" /> {company.email}
                </li>
                <li className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-slate-700" /> Lun–Sam 8h–19h (astreinte 24/7)
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold">Liens utiles</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li><a href="#services" className="hover:text-sky-700">Nos services</a></li>
                <li><a href="/realisations" className="hover:text-sky-700">Réalisations</a></li>
                <li><a href="#avis" className="hover:text-sky-700">Avis clients</a></li>
                <li><a href="#contact" className="hover:text-sky-700">Demander un devis</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 md:flex-row">
            <p>© {new Date().getFullYear()} {company.name}. Tous droits réservés.</p>
            <p>SIREN 918 369 380 — RCS Châlons-en-Champagne — Mentions légales — Politique de confidentialité</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ---------------- PAGE RÉALISATIONS (route /realisations) ----------------
export function RealisationsPage() {
  const images = [
    { src: "/PlomberieChaudiere.jpg", alt: "Installation chaudière — Châlons-en-Champagne" },
    { src: "/Chaudiere.jpg", alt: "Chaudière — pose et raccordements" },
    { src: "/Chaudiere2.jpg", alt: "Chaudière — mise en service" },
    { src: "/EntretienClim.jpg", alt: "Entretien et maintenance climatisation" },
  ];
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  const openAt = (i) => { setIndex(i); setOpen(true); };
  const close = () => setOpen(false);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <a href="/" className="text-slate-600 hover:text-sky-700">← Retour</a>
          <div className="flex items-center gap-2">
            <img src="/logo-resokoch.png" alt="RESO KOCH" className="h-8 w-8 object-contain" />
            <p className="font-semibold">{company.name} — Réalisations</p>
          </div>
        </div>

        <h1 className="text-2xl font-bold sm:text-3xl">Réalisations à {company.baseCity}</h1>
        <p className="mt-2 max-w-3xl text-slate-600">Quelques chantiers récents : chaudières, PAC, climatisations et plomberie.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => openAt(i)}
              className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-white"
              aria-label={`Voir ${img.alt}`}
            >
              <img src={img.src} alt={img.alt} loading="lazy" className="h-full w-full object-cover transition group-hover:scale-[1.02]" />
              <span className="absolute bottom-2 left-2 rounded bg-white/80 px-2 py-1 text-xs text-slate-700 backdrop-blur">{img.alt}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" onClick={close}>
          <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            <img src={images[index].src} alt={images[index].alt} className="max-h-[80vh] w-full rounded-xl object-contain" />
            <p className="mt-3 text-center text-sm text-white/90">{images[index].alt}</p>
            <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-2">
              <button onClick={prev} className="pointer-events-auto rounded-full bg-white/90 px-3 py-2 text-slate-800 hover:bg-white">‹</button>
              <button onClick={next} className="pointer-events-auto rounded-full bg-white/90 px-3 py-2 text-slate-800 hover:bg-white">›</button>
            </div>
            <button onClick={close} className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-1 text-slate-800 hover:bg-white">✕</button>
          </div>
        </div>
      )}
    </div>
  );
}
