import { createFileRoute } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { PageIntro } from '@/components/site-sections';
import { catalog, useCart } from '@/components/site-shell';
import { currency } from '@/lib/cart';
import { pageHead } from '@/lib/seo';
export const Route = createFileRoute('/loja')({ head: () => pageHead('/loja','Loja e catálogo · Shay Farias','Escolha os itens do catálogo de Shay Farias e envie seu pedido pelo WhatsApp.',[],!catalog.length), component: Shop });
function Shop() { const { add } = useCart(); return <main id="conteudo"><PageIntro eyebrow="CATÁLOGO SHAY FARIAS" title="Escolha com calma. Converse com a Shay." text={catalog.length ? 'Adicione os itens ao carrinho e envie seu pedido pelo WhatsApp. Disponibilidade e pagamento são confirmados na conversa.' : 'Consulte com a Shay os itens disponíveis pelo contato do site.'}/>{catalog.length > 0 && <section className="container product-grid">{catalog.map(product => <article key={product.id} className="product-card">{product.photo && <img src={product.photo} alt={product.alt} width="480" height="480" loading="lazy"/>}<small>{product.category}</small><h2>{product.name}</h2><p>{product.description}</p><strong>{product.price === null ? 'Valor a confirmar' : currency(product.price)}</strong><button className="button-primary" onClick={() => add(product.id)}>Adicionar ao carrinho <ArrowUpRight size={17}/></button></article>)}</section>}</main>; }
