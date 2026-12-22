// src/pages/service/mobile-app-development-company-in-mysore.tsx
import Head from "next/head";
import { motion } from "framer-motion";
import styles from "./mobile-app-development.module.css";
import Link from "next/link";
import Image from "next/image";
import MobileFaq, { mobileFaqs } from "./MobileFaq";
import FloatingActions from "@/pages/FloatingActions";
import MobileBottomBar from "@/pages/MobileBottomBar";
import InfoSection from "@/components/InfoSection";
import MobileProcessTimeline from "@/pages/MobileProcessTimeline";
import MobileFeaturedCard from "@/pages/MobileFeaturedCard";
import DesignTypesSection from "@/pages/DesignTypesSection";
import ContactForm from "@/components/ContactForm";

const services = [
  {
    icon: "/images/android.png",
    title: "Android App Development",
    points: [
      "Expert in selecting the best technologies and tools for robust Android solutions.",
      "Customized Android apps designed to elevate your business and drive success.",
      "Deep understanding of essential tech choices to ensure app reliability and performance.",
      "Years of experience delivering seamless Android apps that meet market demands.",
    ],
  },
  {
    icon: "/images/apple.png",
    title: "iOS App Development",
    points: [
      "Focus on high-quality, user-friendly design and flawless functionality in every iOS app.",
      "Proven experience in delivering innovative iOS apps that support business growth and engagement.",
      "Expertise in developing iOS apps for iPhones, iPads and other Apple devices.",
      "Skilled in choosing the right technologies and tools for optimal iOS app performance.",
    ],
  },
  {
    icon: "/images/app-development.png",
    title: "Hybrid App Development",
    points: [
      "Broad platform compatibility to reach users on both iOS and Android.",
      "Delivers a seamless and consistent experience across all devices.",
      "Perfect for brands aiming to expand their reach with limited resources.",
      "Ensures faster updates and streamlined app management for evolving needs.",
    ],
  },
  {
    icon: "/images/native.png",
    title: "Native App Development",
    points: [
      "Native apps aligned with design standards for top-tier performance and reliability.",
      "Leveraging the latest OS features to keep your app innovative and up-to-date.",
      "Delivering smooth, intuitive user experiences tailored to each platform.",
      "Supporting business growth with reliable, platform-optimized app solutions.",
    ],
  },
  {
    icon: "/images/crossplat.png",
    title: "Cross Platform App Development",
    points: [
      "Reliable performance backed by our expert cross-platform development team.",
      "Expert in React Native and Flutter for dynamic, high-performance apps.",
      "Efficiently designed apps that ensure consistency across all devices and platforms.",
      "Improved ROI by reaching users on both platforms effortlessly.",
    ],
  },
];

export default function MobileAppPage() {
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.nakshatranamahacreations.in/#organization",
        name: "Nakshatra Namaha Creations",
        url: "https://www.nakshatranamahacreations.in",
        logo: "https://www.nakshatranamahacreations.in/images/image.png",
        sameAs: [
          "https://www.facebook.com/Nakshatranamahacreations/",
          "https://www.instagram.com/nnc.digitalbengaluru/",
        ],
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://www.nakshatranamahacreations.in/#localbusiness",
        name: "Nakshatra Namaha Creations",
        image: "https://www.nakshatranamahacreations.in/images/image.png",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Suswani Towers, Akkamahadevi Road, C-Block, JP Nagar 2nd Stage",
          addressLocality: "Mysuru",
          addressRegion: "Karnataka",
          postalCode: "570008",
          addressCountry: "IN",
        },
        url: "https://www.nakshatranamahacreations.in",
        telephone: "+91-9900566466",
        email: "info@nakshatranamahacreations.in",
        areaServed: "Mysuru",
        priceRange: "₹₹",
      },
      {
        "@type": "Service",
        serviceType: "Mobile App Development",
        provider: {
          "@id": "https://www.nakshatranamahacreations.in/#localbusiness",
        },
        areaServed: { "@type": "Place", name: "Mysuru" },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl:
            "https://www.nakshatranamahacreations.in/service/mobile-app-development-company-in-mysore",
          availableLanguage: "English",
        },
        description:
          "Build Android, iOS, and cross-platform apps in Mysore with a skilled team focused on performance, UI/UX, and scalable architecture.",
      },
      {
        "@type": "FAQPage",
        mainEntity: mobileFaqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.nakshatranamahacreations.in" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Mobile App Development Mysore",
            item: "https://www.nakshatranamahacreations.in/service/mobile-app-development-company-in-mysore",
          },
        ],
      },
    ],
  };

  return (
    <>
      <Head>
        <title>Mobile App Development Company in Mysore | Nakshatra Namaha Creations</title>
        <meta
          name="description"
          content="Android, iOS, Flutter and React Native app development in Mysore. Meet our team in JP Nagar, Mysuru, and discuss your app idea."
        />
       <meta name="keywords" content="mobile app development company in mysore, app developers in mysore, mobile application development mysore, android app development mysore, ios app development mysore, best mobile app developers in mysore, top app development company in mysore, custom mobile app development mysore, mobile app development services mysore, hybrid app development mysore, react native app development mysore, flutter app development mysore, enterprise mobile app development mysore, startup app development mysore, app development agency in mysore, mobile app designers in mysore, app development cost in mysore, mobile app maintenance services mysore, ecommerce app development mysore, local app developers in mysore" />
        <link
          rel="canonical"
          href="https://www.nakshatranamahacreations.in/service/mobile-app-development-company-in-mysore"
        />
        {/* Open Graph */}
        <meta property="og:title" content="Mobile App Development Company in Mysore | Nakshatra Namaha Creations" />
        <meta
          property="og:description"
          content="Android, iOS, Flutter and React Native app development in Mysore. Meet our team in JP Nagar, Mysuru, and discuss your app idea."
        />
        <meta
          property="og:url"
          content="https://www.nakshatranamahacreations.in/service/mobile-app-development-company-in-mysore"
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Nakshatra Namaha Creations" />
        {/* Twitter */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Mobile App Development Company in Mysore | Nakshatra Namaha Creations" />
        <meta
          name="twitter:description"
          content="Android, iOS, Flutter and React Native app development in Mysore. Meet our team in JP Nagar, Mysuru, and discuss your app idea."
        />
        <meta name="twitter:image" content="https://www.nakshatranamahacreations.in/media/logo.png" />
        <meta name="twitter:site" content="@nncbengaluru" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      </Head>

    <section className={styles.heroBannerWrapper} id="contact-hero">
      <Image
        src="/images/background.jpg"
        alt="Banner"
        width={1920}
        height={1080}
        priority
        className={styles.carouselBgImage}
      />
      <div className={styles.blackOverlay} />

      <div className={`container position-relative ${styles.inner}`}>
        <div className="row h-100 align-items-center">
          {/* Left Text */}
          <div className="col-12 col-lg-8">
            <div className={styles.carouselBannerLeft}>
              <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
  <ol>
    <li>
      <Link href="/">Home</Link>
    </li>
    <li>
      <Link href="/service">Services</Link>
    </li>
    <li aria-current="page">
      <span className={styles.breadcrumbsCurrent}>
        Mobile App Development
      </span>
    </li>
  </ol>
</nav>

              <h1 className={styles.title}>Mobile App Development Company in Mysore</h1>
              <p className={styles.subtitle}>
                Nakshatra Namaha Creations designs and builds mobile apps for businesses in Mysuru. We develop Android and iOS apps, and cross-platform apps using Flutter and React Native.
              </p>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="col-12 col-lg-4 mt-4 mt-lg-0 mb-3">
            <ContactForm/>
          </div>
        </div>
      </div>

      <div className={styles.scrollExplore}>SCROLL TO EXPLORE</div>
    </section>


      <div className={styles["website-section"]}>
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles["website-title"]}>Meet Our App Team in Mysuru</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className={styles["website-section-wrapper"]}>
            <p className={styles["website-description"]}>
              Our Mysuru office is at Suswani Towers, Akkamahadevi Road, JP Nagar 2nd Stage. You can meet us to discuss
              your idea, review designs and follow your project. If you are still planning your budget, read{" "}
              <Link href="/blog/app-development-cost-in-mysore">how much app development costs in Mysore</Link>.
            </p>
          </div>
        </motion.div>
      </div>

      <div className={styles["app-dev-wrapper"]}>
        <h2 className={styles["app-dev-title"]}>Mobile Application Development Services We Offer</h2>

        <div className={styles["app-dev-grid"]}>
          {services.map((service, idx) => (
            <div className={styles["app-dev-card"]} key={idx}>
              <img src={service.icon} alt={service.title} className={styles["app-dev-icon"]} />
              <h3 className={styles["app-dev-heading"]}>{service.title}</h3>
              <ul className={styles["app-dev-list"]}>
                {service.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <MobileProcessTimeline />
      <MobileFeaturedCard />

      <div className={styles["website-section1"]}>
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className={styles["website-title"]}>
            Why choose Nakshatra Namaha Creations as a Mobile App Development Company in Mysore?
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className={styles["website-section-wrapper"]}>
            <p className={styles["website-description"]}>
              At Nakshatra Namaha Creations, we specialize in Mobile App Development in Mysore that delivers a seamless
              and engaging experience. With a focus on quality and client satisfaction, we combine expertise with
              creativity to help businesses succeed in the digital space. Here’s why we’re Mysore’s trusted choice for
              mobile app development.
            </p>
          </div>
        </motion.div>
      </div>

      <DesignTypesSection />

      <div className={styles["industries-wrapper"]}>
        <div className={styles["industries-left"]}>
          <h2>Industries we serve</h2>
          <p>
            We offer innovative digital solutions as a leading Mobile App and Website Development Company in Mysore,
            catering to industries such as service, education, entertainment, real estate, etc. Our expertise helps
            businesses enhance efficiency, engage their audience and achieve their goals seamlessly.
          </p>

          <div className={styles["industries-list"]}>
            <ul>
             <strong> <li>Service Industry</li></strong>
            <strong><li>Education Industry</li></strong>  
             <strong> <li>Finance</li></strong>
             <strong><li>Health</li></strong> 
             <strong><li>Real Estate</li></strong> 
            </ul>
            <ul>
            <strong><li>Entertainment</li></strong>  
            <strong><li>Automobile</li></strong>  
           <strong><li>Fitness</li></strong>   
            <strong><li>Hospitality</li></strong>  
             <strong><li>Logistics</li></strong> 
            </ul>
          </div>
        </div>

        <div className={styles["industries-right"]}>
          <img src="/images/rak.webp" alt="Industries Mockup" />
        </div>
      </div>

      <FloatingActions />
      <MobileBottomBar />
          <MobileFaq/>
 

      <InfoSection />
    </>
  );
}
