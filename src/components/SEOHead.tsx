import { useEffect } from 'react';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  ogImage?: string;
}

export function SEOHead({
  title = 'Miti sé - Farm Fresh Organic Products',
  description = 'Discover the finest organic fruits and vegetables at Miti sé. Grown with care and delivered fresh to your door. Experience farm-fresh excellence.',
  keywords = 'organic farm, fresh fruits, vegetables, farm products, organic food, healthy eating, farm fresh, sustainable farming, organic produce',
  ogImage = 'https://images.unsplash.com/photo-1687988496079-f00f34e49d5a?w=1200&h=630&fit=crop',
}: SEOHeadProps) {
  useEffect(() => {
    // Set document title
    document.title = title;

    // Create or update meta tags
    const setMetaTag = (name: string, content: string, property = false) => {
      const attribute = property ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      
      element.setAttribute('content', content);
    };

    // Standard meta tags
    setMetaTag('description', description);
    setMetaTag('keywords', keywords);
    setMetaTag('author', 'Miti sé Farm');
    setMetaTag('viewport', 'width=device-width, initial-scale=1.0');
    setMetaTag('robots', 'index, follow');
    setMetaTag('language', 'English');
    
    // Open Graph meta tags
    setMetaTag('og:title', title, true);
    setMetaTag('og:description', description, true);
    setMetaTag('og:type', 'website', true);
    setMetaTag('og:image', ogImage, true);
    setMetaTag('og:url', window.location.href, true);
    setMetaTag('og:site_name', 'Miti sé', true);
    
    // Twitter Card meta tags
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', title);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', ogImage);
    
    // Additional SEO tags
    setMetaTag('theme-color', '#064e3b');
    setMetaTag('apple-mobile-web-app-capable', 'yes');
    setMetaTag('apple-mobile-web-app-status-bar-style', 'black-translucent');
    
    // Structured data for rich snippets
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Miti sé',
      url: window.location.origin,
      logo: ogImage,
      description: description,
      sameAs: [
        'https://twitter.com/mitise',
        'https://linkedin.com/company/mitise',
        'https://instagram.com/mitise',
      ],
    };

    let scriptTag = document.querySelector('script[type="application/ld+json"]');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(structuredData);
  }, [title, description, keywords, ogImage]);

  return null;
}
