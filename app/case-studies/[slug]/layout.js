import { caseStudies, getCaseStudyBySlug } from '../../../lib/case-studies';

export async function generateStaticParams() {
    return caseStudies.map(study => ({
        slug: study.slug,
    }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const study = getCaseStudyBySlug(slug);

    if (!study) {
        return { title: 'Case Study Not Found | Openrize' };
    }

    const titleText = `${study.client} Case Study - ${study.category} ${study.slug.includes('reviews') ? 'Success Story' : 'Website Redesign'} | Openrize`;
    const descText = `Read how Openrize helped ${study.client} resolve their bottlenecks: ${study.results}`;

    return {
        title: titleText,
        description: descText,
        keywords: [
            `${study.client} Case Study`,
            `${study.category} Case Study`,
            `${study.category} Redesign`,
            `${study.category} Success Story`,
            'Openrize Case Study'
        ],
        openGraph: {
            title: titleText,
            description: descText,
            url: `https://openrize.com/case-studies/${study.slug}`,
            siteName: 'Openrize',
            type: 'article',
            images: [
                {
                    url: study.screenshot || '/logo-v4.png',
                    width: 800,
                    height: 600,
                    alt: study.client
                }
            ]
        }
    };
}

export default function CaseStudyLayout({ children }) {
    return children;
}
