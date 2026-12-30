import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Link, useLocation, useSearch } from '@tanstack/react-router';
import { ArrowUpRight, Instagram, MapPin, Menu, Moon, Sun, ShoppingBag, Minus, Plus, Trash2, MessageCircle, X } from 'lucide-react';
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import business from '@/content/business.json';
import rawProducts from '@/content/products.json';
import { addToCart, availableProducts, cartTotal, currency, normalizeCart, orderMessage, updateQuantity, whatsappUrl, CART_KEY, type CartLine, type Product } from '@/lib/cart';
export const products: Product[] = rawProducts;
export const catalog = availableProducts(products);
const CartContext = createContext<{ add: (id: string) => void }>({ add: () => {} });
export const useCart = () => useContext(CartContext);
const navigation = [{ to: '/', label: 'Início' }, { to: '/servicos', label: 'Serviços' }, { to: '/cursos', label: 'Cursos' }, { to: '/galeria', label: 'Galeria' }, { to: '/sobre', label: 'Sobre' }, ...(catalog.length ? [{ to: '/loja', label: 'Loja' }] : []), { to: '/contato', label: 'Contato' }] as const;
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = useLocation({ select: l => l.pathname });
  const search = useSearch({ strict: false });
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [storageReady, setStorageReady] = useState(false);
  const [storageError, setStorageError] = useState('');
  const [notice, setNotice] = useState('');
  const [dark, setDark] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const update = () => setDark(media.matches); update(); media.addEventListener('change', update);
    try { const saved = localStorage.getItem(CART_KEY); setLines(saved ? normalizeCart(JSON.parse(saved), products) : []); } catch { setStorageError('Não foi possível recuperar seu carrinho. Você pode montar um novo pedido.'); }
    setStorageReady(true); return () => media.removeEventListener('change', update);
  }, []);
  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);
  useEffect(() => {
    if (!storageReady || !catalog.length) return;
    try { localStorage.setItem(CART_KEY, JSON.stringify(lines)); } catch { setStorageError('Seu navegador não permitiu salvar o carrinho. Mantenha esta página aberta até enviar o pedido.'); }
  }, [lines, storageReady]);
  useEffect(() => { setMenuOpen(false); }, [pathname]);
  const total = cartTotal(lines, products);
  const count = lines.reduce((n, r) => n + r.quantity, 0);
  const subject = search.assunto || (pathname === '/cursos' ? 'os cursos de design e micropigmentação de sobrancelhas' : pathname === '/servicos' ? 'os atendimentos para sobrancelhas, lábios e pele' : 'o atendimento no studio');
  const add = (id: string) => { setLines(previous => addToCart(previous, id, products)); setNotice('Item adicionado ao carrinho.'); };
  return <CartContext.Provider value={{ add }}>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="wordmark" aria-label="Shay Farias — início"><span>Shay Farias</span><small>BELEZA & FORMAÇÃO</small></Link>
        <nav aria-label="Menu principal" className="desktop-nav">{navigation.map(item => <Link key={item.to} to={item.to} className={pathname === item.to ? 'active' : ''}>{item.label}</Link>)}</nav>
        <div className="header-actions">
          {hydrated && <button className="icon-button" aria-label={dark ? 'Ativar tema claro' : 'Ativar tema escuro'} onClick={() => setDark(!dark)}>{dark ? <Sun size={19}/> : <Moon size={19}/>}</button>}
          {!!catalog.length && <Sheet open={cartOpen} onOpenChange={setCartOpen}><SheetTrigger asChild><button className="icon-button cart-trigger" aria-label={`Abrir carrinho, ${count} itens`}><ShoppingBag size={20}/>{count > 0 && <span key={count} className="cart-count">{count}</span>}</button></SheetTrigger><SheetContent className="cart-panel"><SheetTitle className="cart-title">Seu carrinho</SheetTitle><SheetDescription>Envie seu pedido e confirme os detalhes pelo WhatsApp.</SheetDescription><div role="status" className="cart-notice">{notice}</div>{storageError && <p role="alert">{storageError}</p>}{!lines.length ? <div className="cart-empty"><ShoppingBag size={40}/><h3>Seu carrinho está vazio</h3><p>Escolha os itens que deseja e adicione ao carrinho.</p><Link to="/loja" className="button-primary" onClick={() => setCartOpen(false)}>Conhecer o catálogo <ArrowUpRight size={17}/></Link></div> : <><div className="cart-items">{lines.map(line => { const product = products.find(p => p.id === line.id); return product ? <article className="cart-item" key={line.id}>{product.photo && <img src={product.photo} alt={product.alt} width="80" height="80"/>}<div><h3>{product.name}</h3><p>{product.price === null ? 'Valor a confirmar' : currency(product.price)}</p><div className="quantity"><button aria-label={`Diminuir quantidade de ${product.name}`} disabled={line.quantity === 1} onClick={() => setLines(rows => updateQuantity(rows, line.id, line.quantity - 1))}><Minus size={16}/></button><span aria-label={`Quantidade de ${product.name}`}>{line.quantity}</span><button aria-label={`Aumentar quantidade de ${product.name}`} onClick={() => setLines(rows => updateQuantity(rows, line.id, line.quantity + 1))}><Plus size={16}/></button><button aria-label={`Remover ${product.name}`} onClick={() => { setLines(rows => rows.filter(r => r.id !== line.id)); setNotice('Item removido do carrinho.'); }}><Trash2 size={16}/></button></div></div></article> : null; })}</div><div className="cart-total"><span>Total</span><strong>{total === null ? 'Valor a confirmar' : currency(total)}</strong></div><a className="button-primary" target="_blank" rel="noopener noreferrer" href={whatsappUrl(business.phone, orderMessage(lines, products))} onClick={() => setNotice('Pedido preparado. Confirme o envio no WhatsApp.')}>Enviar pedido <ArrowUpRight size={18}/></a><p className="small-note">O pedido só é confirmado na conversa. Não há pagamento neste site.</p><button className="text-link" onClick={() => { setLines([]); setNotice('Carrinho limpo.'); }}>Limpar carrinho</button></>}</SheetContent></Sheet>}
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}><SheetTrigger asChild><button className="icon-button mobile-toggle" aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menuOpen}>{menuOpen ? <X size={24}/> : <Menu size={24}/>}</button></SheetTrigger><SheetContent className="mobile-panel"><SheetTitle>Shay Farias</SheetTitle><SheetDescription>Beleza & formação em Messejana, Fortaleza</SheetDescription><nav aria-label="Menu no celular">{navigation.map(item => <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>{item.label}<ArrowUpRight size={18}/></Link>)}</nav></SheetContent></Sheet>
        </div>
      </div>
    </header>
    {children}
    <footer className="site-footer"><div className="container footer-grid"><div><Link to="/" className="wordmark"><span>Shay Farias</span><small>BELEZA & FORMAÇÃO</small></Link><p>Sobrancelhas, lábios e pele.<br/>Atendimento e cursos em Fortaleza.</p></div><div><h3>Explore</h3><div className="footer-links">{navigation.filter(i => i.to !== '/').map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}</div></div><div><h3>Encontre a Shay</h3><a href={business.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={18}/>{business.instagramHandle}</a><p><MapPin size={18}/><span>{business.address}<br/>{business.neighborhood}, {business.city} — {business.state}<br/>{business.postalCode}</span></p><a href={`tel:+${business.phone}`}>{business.phoneDisplay}</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Shay Farias</span><Link to="/politica-de-privacidade">Política de privacidade</Link>{business.designCredit && <span>{business.designCredit}</span>}</div></footer>
    {!cartOpen && <a className="whatsapp-float" href={whatsappUrl(business.phone, `Olá, Shay! Gostaria de saber mais sobre ${subject}.`)} target="_blank" rel="noopener noreferrer" aria-label="Falar com Shay pelo WhatsApp"><MessageCircle size={24}/><span>Vamos conversar</span></a>}
    <div className="sr-only" role="status" aria-live="polite">{notice}</div>
  </CartContext.Provider>;
}
