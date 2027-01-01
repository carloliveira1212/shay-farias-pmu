import { createFileRoute } from '@tanstack/react-router';
import { PageIntro, GalleryGrid, InstagramPresence } from '@/components/site-sections';
import { pageHead } from '@/lib/seo';
export const Route = createFileRoute('/galeria')({ head: () => pageHead('/galeria','Galeria de fotos · Shay Farias em Fortaleza','Conheça Shay Farias e veja fotos reais do seu Instagram, em Messejana, Fortaleza.'), component: Gallery });
function Gallery() { return <main id="conteudo"><PageIntro eyebrow="FOTOS REAIS · INSTAGRAM" title="Beleza de perto" text="Uma seleção do Instagram da Shay. Toque em uma foto para ampliar e conhecer a publicação original."/><section className="container gallery-page"><GalleryGrid/></section><InstagramPresence/></main>; }
