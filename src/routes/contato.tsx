import { createFileRoute } from '@tanstack/react-router';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { z } from 'zod';
import business from '@/content/business.json';
import { PageIntro, LocationSection } from '@/components/site-sections';
import { pageHead } from '@/lib/seo';
export const Route = createFileRoute('/contato')({ validateSearch: z.object({ assunto: z.string().optional() }), head: () => pageHead('/contato','Contato: sobrancelhas em Messejana · Shay Farias','Fale sobre design e micropigmentação de sobrancelhas em Fortaleza. Veja a localização.'), component: Contact });
function Contact() { const { assunto } = Route.useSearch(); return <main id="conteudo"><PageIntro eyebrow="VAMOS CONVERSAR" title="Contato — design e micropigmentação de sobrancelhas em Fortaleza" text="Fale com a Shay, tire dúvidas sobre atendimentos ou conheça as informações dos cursos. Use o contato flutuante para conversar pelo WhatsApp."/>{assunto && <div className="container contact-subject"><span>VOCÊ QUER SABER MAIS SOBRE</span><h2>{assunto}</h2><p>O contato flutuante já leva esse assunto para a conversa com a Shay.</p></div>}<section className="container contact-social"><div><Instagram size={30}/><h2>Também estamos no Instagram</h2><p>Acompanhe fotos e publicações de {business.instagramHandle}.</p></div><a className="button-secondary" href={business.instagram} target="_blank" rel="noopener noreferrer">Visitar o Instagram <ArrowUpRight size={17}/></a></section><LocationSection/></main>; }
