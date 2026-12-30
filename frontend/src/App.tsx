import { useEffect, useMemo, useState } from 'react'
import {
  AlertCircle,
  ArrowRight,
  LoaderCircle,
  Minus,
  PackageOpen,
  Plus,
  Search,
  ShoppingBag,
  ShoppingCart,
  Store,
  Trash2,
  X,
} from 'lucide-react'

import './App.css'
import api from './services/api'
import type { Product, ProductListResponse } from './types/product'
import type { CartItem } from './types/cart'
import './App.css'

function formatPrice(price: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(price / 100)
}

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [search, setSearch] = useState('')
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const savedCart = localStorage.getItem('minha-loja-cart')

      return savedCart ? JSON.parse(savedCart) as CartItem[] : []
    } catch {
      return []
    }
  })
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    localStorage.setItem('minha-loja-cart', JSON.stringify(cart))
  }, [cart])

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0,
  )

  const cartTotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  )

  useEffect(() => {
    async function loadProducts() {
      try {
        setLoading(true)
        setError('')

        const response = await api.get<ProductListResponse>('/products')

        setProducts(response.data.data)
      } catch {
        setError(
          'Não foi possível carregar os produtos. Verifique se o backend está em execução.',
        )
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()

    if (!normalizedSearch) {
      return products
    }

    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.description.toLowerCase().includes(normalizedSearch),
    )
  }, [products, search])

  function addToCart(product: Product) {
    setCart((currentCart) => {
      const existingItem = currentCart.find(
        (item) => item.product.id === product.id,
      )

      if (existingItem) {
        return currentCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...currentCart, { product, quantity: 1 }]
    })

    setIsCartOpen(true)
  }

  function updateQuantity(productId: string, quantity: number) {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }

    setCart((currentCart) =>
      currentCart.map((item) =>
        item.product.id === productId
          ? { ...item, quantity }
          : item,
      ),
    )
  }

  function removeFromCart(productId: string) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.product.id !== productId),
    )
  }

  return (
    <div className="store">
      <header className="header">
        <a className="brand" href="/" aria-label="Minha Loja - início">
          <span className="brand-icon">
            <Store size={23} />
          </span>
          <span>
            <strong>minha loja</strong>
            <small>COMPRE COM SIMPLICIDADE</small>
          </span>
        </a>

        <nav className="navigation">
          <a className="nav-link active" href="#produtos">
            Produtos
          </a>
          <a className="nav-link" href="#sobre">
            Sobre a loja
          </a>
        </nav>

        <button
          className="cart-button"
          type="button"
          onClick={() => setIsCartOpen(true)}
          aria-label={`Carrinho com ${cartCount} itens`}
        >
          <ShoppingCart size={20} />
          <span>Carrinho</span>
          <span className="cart-count">{cartCount}</span>
        </button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">BEM-VINDO À NOSSA LOJA</span>

            <h1>
              Encontre o que você precisa.
              <span> Compre do seu jeito.</span>
            </h1>

            <p>
              Produtos selecionados, compra simples e uma experiência feita
              para facilitar o seu dia.
            </p>

            <a href="#produtos" className="hero-button">
              Explorar produtos
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="hero-decoration" aria-hidden="true">
            <div className="decoration-circle">
              <ShoppingBag size={100} strokeWidth={1.1} />
            </div>
            <span className="decoration-dot dot-one" />
            <span className="decoration-dot dot-two" />
            <span className="decoration-dot dot-three" />
          </div>
        </section>

        <section className="catalog" id="produtos">
          <div className="catalog-heading">
            <div>
              <span className="eyebrow">NOSSO CATÁLOGO</span>
              <h2>Produtos em destaque</h2>
              <p>Confira os produtos disponíveis em nossa loja.</p>
            </div>

            <div className="search-box">
              <Search size={19} />
              <input
                type="search"
                placeholder="Buscar produtos..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                aria-label="Buscar produtos"
              />
            </div>
          </div>

          {loading && (
            <div className="feedback">
              <LoaderCircle className="loading-icon" size={32} />
              <p>Carregando produtos...</p>
            </div>
          )}

          {!loading && error && (
            <div className="feedback error-feedback">
              <AlertCircle size={34} />
              <h3>Ops! Algo deu errado.</h3>
              <p>{error}</p>
              <button
                className="retry-button"
                type="button"
                onClick={() => window.location.reload()}
              >
                Tentar novamente
              </button>
            </div>
          )}

          {!loading && !error && filteredProducts.length === 0 && (
            <div className="feedback">
              <PackageOpen size={38} />
              <h3>
                {search
                  ? 'Nenhum produto encontrado'
                  : 'Ainda não há produtos disponíveis'}
              </h3>
              <p>
                {search
                  ? 'Tente pesquisar usando outro termo.'
                  : 'Os produtos cadastrados aparecerão aqui.'}
              </p>
            </div>
          )}

          {!loading && !error && filteredProducts.length > 0 && (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <article className="product-card" key={product.id}>
                  <div className="product-image">
                    <span className="product-image-icon">
                      <PackageOpen size={54} strokeWidth={1.2} />
                    </span>
                    <span className="product-label">Disponível</span>
                  </div>

                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="product-description">
                      {product.description}
                    </p>

                    <div className="product-footer">
                      <div>
                        <span className="price-label">Preço</span>
                        <strong className="product-price">
                          {formatPrice(product.price)}
                        </strong>
                      </div>

                      <button
                        className="add-button"
                        type="button"
                        onClick={() => addToCart(product)}
                        aria-label={`Adicionar ${product.name} ao carrinho`}
                      >
                        <ShoppingCart size={18} />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="about" id="sobre">
          <div>
            <span className="eyebrow">UMA COMPRA MAIS SIMPLES</span>
            <h2>Praticidade em cada etapa.</h2>
            <p>
              Da escolha do produto ao acompanhamento do pedido, queremos
              tornar sua experiência de compra simples e transparente.
            </p>
          </div>
          <ShoppingBag size={54} strokeWidth={1.2} />
        </section>
      </main>

      
      {isCartOpen && (
        <div
          className="cart-overlay"
          onClick={() => setIsCartOpen(false)}
        >
          <aside
            className="cart-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Cabeçalho */}
            <header className="cart-header">
              <div className="cart-title-group">
                <div className="cart-title-icon">
                  <ShoppingCart size={21} />
                </div>

                <div>
                  <h2 id="cart-title">Meu carrinho</h2>
                  <p>
                    {cartCount} {cartCount === 1 ? 'produto' : 'produtos'}
                  </p>
                </div>
              </div>

              <button
                className="close-cart"
                onClick={() => setIsCartOpen(false)}
                aria-label="Fechar carrinho"
              >
                <X size={20} />
              </button>
            </header>

            {cart.length === 0 ? (
              /* Carrinho vazio */
              <div className="empty-cart">
                <div className="empty-cart-icon">
                  <ShoppingBag size={42} />
                </div>

                <h3>Seu carrinho está vazio</h3>

                <p>
                  Parece que você ainda não encontrou
                  seus produtos favoritos.
                </p>

                <button onClick={() => setIsCartOpen(false)}>
                  Explorar produtos
                </button>
              </div>
            ) : (
              <>
                {/* Lista de produtos */}
                <div className="cart-items">
                  <div className="cart-section-title">
                    <h3>Seus produtos</h3>
                    <span>{cartCount} itens</span>
                  </div>

                  {cart.map((item) => (
                    <article
                      className="cart-item"
                      key={item.product.id}
                    >
                      <div className="cart-product-image">
                        {item.product.imageUrl ? (
                          <img
                            src={item.product.imageUrl}
                            alt={item.product.name}
                          />
                        ) : (
                          <PackageOpen size={30} />
                        )}
                      </div>

                      <div className="cart-item-info">
                        <h4>{item.product.name}</h4>

                        <p className="cart-unit-price">
                          {(item.product.price / 100).toLocaleString(
                            'pt-BR',
                            {
                              style: 'currency',
                              currency: 'BRL',
                            },
                          )}
                          <span> / unidade</span>
                        </p>

                        <div className="quantity-control">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1,
                              )
                            }
                            aria-label="Diminuir quantidade"
                          >
                            <Minus size={14} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1,
                              )
                            }
                            aria-label="Aumentar quantidade"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="cart-item-actions">
                        <strong>
                          {(
                            (item.product.price * item.quantity) / 100
                          ).toLocaleString('pt-BR', {
                            style: 'currency',
                            currency: 'BRL',
                          })}
                        </strong>

                        <button
                          className="remove-item"
                          onClick={() =>
                            removeFromCart(item.product.id)
                          }
                          aria-label={`Remover ${item.product.name}`}
                          title="Remover produto"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Resumo fixado no rodapé */}
                <footer className="cart-summary">
                  <div className="cart-summary-heading">
                    <h3>Resumo do pedido</h3>
                  </div>

                  <div className="cart-subtotal">
                    <span>Subtotal</span>

                    <strong>
                      {(cartTotal / 100).toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </strong>
                  </div>

                  <div className="cart-shipping">
                    <span>Frete</span>
                    <span>Calculado no checkout</span>
                  </div>

                  <div className="cart-total">
                    <span>Total dos produtos</span>

                    <strong>
                      {(cartTotal / 100).toLocaleString('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      })}
                    </strong>
                  </div>

                  <button
                    className="checkout-button"
                    disabled
                    title="Checkout será implementado na próxima etapa"
                  >
                    Finalizar compra
                    <ArrowRight size={18} />
                  </button>

                  <p className="checkout-note">
                    <ShoppingBag size={14} />
                    Compra segura e protegida
                  </p>
                </footer>
              </>
            )}
          </aside>
        </div>
      )}

      <footer className="footer">
        <a className="footer-brand" href="/">
          <Store size={18} />
          minha loja
        </a>
        <span>© 2026 Minha Loja. Todos os direitos reservados.</span>
      </footer>
    </div>
  )
}

export default App
