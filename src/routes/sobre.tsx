import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import team from '@/content/team.json';
import business from '@/content/business.json';
import { PageIntro, InstagramPresence, Eyebrow } from '@/components/site-sections';
import { pageHead } from '@/lib/seo';
export const Route = createFileRoute('/sobre')({ head: () => pageHead('/sobre','Conheça Shay Farias · Beleza e cursos em Fortaleza','Conheça Shay Farias: atendimento para sobrancelhas, lábios e pele e cursos em Messejana, Fortaleza.'), component: About });
function About() { return <main id="conteudo"><PageIntro eyebrow="BELEZA & FORMAÇÃO" title="Prazer, Shay Farias" text="O nome por trás do studio e dos cursos de sobrancelhas em Messejana, Fortaleza."/><section className="container about-page">{team.map(member => <article className="about-preview-grid" key={member.name}><div className="about-photo"><img src={member.photo} alt={`Retrato de ${member.name}`} width="320" height="317" fetchPriority="high"/></div><div><Eyebrow>SHAY FARIAS · FORTALEZA</Eyebrow><h2>{member.name}</h2><p>{business.about}</p>{member.history && <p>{member.history}</p>}{member.formation && <p>{member.formation}{member.institution && ` · ${member.institution}`}{member.year && ` · ${member.year}`}</p>}<div className="specialties"><span>Sobrancelhas</span><span>Lábios</span><span>Pele</span><span>Cursos</span></div><Link className="text-link" to="/cursos">Conhecer os cursos <ArrowUpRight size={18}/></Link></div></article>)}</section><InstagramPresence/></main>; }
