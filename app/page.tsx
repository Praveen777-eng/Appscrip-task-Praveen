import Header from './components/Header'
import ProductGrid from './components/ProductGrid'
import Footer from './components/Footer'
import { Product } from './lib/types';

// Server-side data fetching with ISR (recommended)
async function getProducts(): Promise<Product[]> {
  try {
    const res = await fetch('https://fakestoreapi.com/products', {
      next: { revalidate: 60 } // revalidate every 60 seconds
    });

    if (!res.ok) {
      throw new Error('Failed to fetch products');
    }

    return res.json();
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

// JSON-LD Schema for SEO
function generateProductSchema(products: Product[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: products.slice(0, 10).map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: product.title,
        image: product.image,
        description: product.description,
        offers: {
          '@type': 'Offer',
          price: product.price,
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        },
      },
    })),
  };
}

export default async function Home() {
  const products = await getProducts();
  const schema = generateProductSchema(products);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Header />
      <main className="main-container">
        <section className="hero-section">
          <h1 className="hero-title">DISCOVER OUR PRODUCTS</h1>
          <p className="hero-description">
            Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
            scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.
          </p>
        </section>
        <ProductGrid products={products} />
      </main>
      <Footer />
    </>
  );
}
