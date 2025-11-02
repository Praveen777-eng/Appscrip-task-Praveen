import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Discover Our Products | Premium Fashion & Accessories',
  description: 'Explore our curated collection of premium fashion products, accessories, and lifestyle items. Shop the latest trends with fast shipping and easy returns.',
  keywords: 'fashion, accessories, online shopping, premium products, e-commerce',
  openGraph: {
    title: 'Discover Our Products | Premium Fashion & Accessories',
    description: 'Explore our curated collection of premium fashion products',
    type: 'website',
    locale: 'en_US',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fakestoreapi.com" />
      </head>
      <body>{children}</body>
    </html>
  );
}
