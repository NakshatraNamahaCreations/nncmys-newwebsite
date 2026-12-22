// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  pageExtensions: ["tsx", "ts", "jsx", "js"],
  async redirects() {
    // Parts of pages, not pages of their own. Send any visitor to the real page.
    const parts = ["AboutFaq","AllServices","B2BDesignPhases","B2BFeatureGrid","BlogsFaq","Buissness","CareeresFaq","ClientSlider","ClientsSay","ClientsShowcase","ContactUs","ContactUsfaq","CTASection","DesignTypesSection","DesignVideoSection","ECommerceScroll","EcomTypesSection","FaqAccordion","FaqAccordion1","FaqAccordion2","FaqAccordion3","FaqAccordion4","FaqAccordion5","FaqAccordion6","FaqSection","FeatureCardGrid","FloatingActions","Home","MobileBottomBar","MobileFeaturedCard","MobileProcessTimeline","OurClients","OurClientsSays","OurProcess","OurProcessScroll","OurTeam","Ourworkfaq","OurWorkGallery","PortFolio","ProcessTimeline","ReasonsToChooseSoftware","ReasonsToChooseWordPress","ScrollToTop","SeoFeatureCardGrid","SeoRoleSection","SeoTypesSection","ServicesFaq","ServicesImages","ShimmerCard","SoftwareProcessTimeline","StickyServices","TechnologySection","TestimonialsCarousel","TopWeb","TrustedPartnerBootstrap","TwoDAnimationFeatureCard","UIUXProcessTimeline","VideoFeaturedCard","VideoTimeline","ViewAllBtn","WebDesignService","WebsitePopupForm","WhyChooseUs","WordPressFeaturedCard","WorkCarousel","ZeroSection"];
    const serviceParts = ["B2BFaq","EcommerceFaq","MobileFaq","SeoServiceFaq","SocialMediaFaq","SoftwareFaq","TwoDAnimation","UiuxFaq","VideoFaq","WordpressFaq"];
    return [
      { source: "/our-works", destination: "/our-work", permanent: true },
      { source: `/:part(${parts.join("|")})`, destination: "/", permanent: true },
      { source: `/service/:part(${serviceParts.join("|")})`, destination: "/service", permanent: true },
      { source: "/blog/BlogClient", destination: "/blog", permanent: true },
    ];
  },
  images: { unoptimized: true } // optional; you can remove this—plugin handles images
};
export default nextConfig;
  