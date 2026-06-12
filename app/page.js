import Hero from '../components/Hero/Hero';
import ServiceHighlights from '../components/ServiceHighlights/ServiceHighlights';
import ProductsHighlight from '../components/ProductsHighlight/ProductsHighlight';
import WhoWeHelp from '../components/WhoWeHelp/WhoWeHelp';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Portfolio from '../components/Portfolio/Portfolio';
import FreeAuditCTA from '../components/FreeAuditCTA/FreeAuditCTA';
import HowItWorks from '../components/HowItWorks/HowItWorks';
import Testimonials from '../components/Testimonials/Testimonials';

export default function Home() {
    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Openrize",
        "url": "https://openrize.com",
        "logo": "https://openrize.com/logo-v4.png",
        "sameAs": [
            "https://twitter.com/openrize",
            "https://www.linkedin.com/company/openrize"
        ],
        "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+1-224-377-9143",
            "contactType": "customer service",
            "areaServed": "US",
            "availableLanguage": "en"
        }
    };

    const websiteSchema = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "Openrize",
        "url": "https://openrize.com",
        "potentialAction": {
            "@type": "SearchAction",
            "target": "https://openrize.com/search?q={search_term_string}",
            "query-input": "required name=search_term_string"
        }
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
            />
            <Hero />
            <Portfolio />
            <ServiceHighlights />
            <ProductsHighlight />
            <WhoWeHelp />
            <WhyChooseUs />
            <Testimonials />
            <HowItWorks />
            <FreeAuditCTA />
        </>
    );
}
