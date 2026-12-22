import Link from "next/link";
import BlogArticle from "@/components/site/BlogArticle";

export default function Post() {
  return (
    <BlogArticle
      slug="five-minute-website-health-check"
      title="A 5-minute website health check for business owners"
      metaTitle="A 5-Minute Website Health Check for Owners"
      description="Five quick checks you can do on your phone to see if your website is losing customers. No technical knowledge needed."
      image="/images/buissness.jpg"
      imageAlt="A business website shown on a phone and larger screens"
      date="2026-12-21"
      intro="You don't need to be technical to spot a website that is losing customers. Open yours on your phone and check:"
      byline="From the team at Nakshatra Namaha Creations."
    >
      <ol>
        <li><strong>Can you tell what the business does within five seconds?</strong></li>
        <li><strong>Is the phone number tappable?</strong></li>
        <li><strong>Does the enquiry form work?</strong> Send a test and see who receives it.</li>
        <li><strong>Does it load quickly on mobile data?</strong> Turn off the Wi-Fi first.</li>
        <li><strong>Is anything out of date?</strong> Old offers and old addresses cost you trust.</li>
      </ol>
      <p>
        One or two problems usually need a small fix. If you hit four or five, it may be time to plan
        a rebuild with a{" "}
        <Link href="/service/web-design-company-in-mysore">website design team in Mysore</Link>.
      </p>
    </BlogArticle>
  );
}
