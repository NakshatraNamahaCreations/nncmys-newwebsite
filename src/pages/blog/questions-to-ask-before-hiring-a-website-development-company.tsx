import Link from "next/link";
import BlogArticle from "@/components/site/BlogArticle";
import styles from "./Blogs1.module.css";

const questions = [
  {
    q: "1. Who owns the source code?",
    a: "Get it in writing that the code, domain and hosting account are yours. If the developer controls them, switching later becomes expensive.",
  },
  {
    q: "2. What exactly is included?",
    a: "Ask for a page list, a feature list and the number of design revisions. \"Complete website\" means something different to every vendor.",
  },
  {
    q: "3. How will the site perform on mobile?",
    a: "Ask to see live sites they built and run them through Google PageSpeed Insights yourself. Screenshots prove very little.",
  },
  {
    q: "4. Is basic SEO part of the build?",
    a: "Clean URLs, page titles, headings, a sitemap and redirects from old pages should be planned from the start. Losing old URLs during a redesign can undo years of search visibility.",
  },
  {
    q: "5. Who will write the content?",
    a: "Late content is a common reason for a delayed launch. Decide who writes it and when it is due.",
  },
  {
    q: "6. What happens after launch?",
    a: "Clarify the support period, response time and the cost of changes afterwards.",
  },
  {
    q: "7. Can I speak to a past client?",
    a: "A short call tells you more than a portfolio page.",
  },
];

export default function Post() {
  return (
    <BlogArticle
      slug="questions-to-ask-before-hiring-a-website-development-company"
      title="7 Questions to Ask Before You Hire a Website Development Company"
      metaTitle="7 Questions to Ask a Website Development Company"
      description="Seven questions about ownership, scope, mobile speed, SEO, content and support to ask a website company before you pay an advance."
      image="/images/concept1.jpg"
      imageAlt="Planning a website project before hiring a developer"
      date="2026-12-21"
      intro="Most website projects don't fail because of bad code. They fail because the business and the developer never agreed on the basics. These seven questions bring the gaps out before you pay an advance."
      byline="Written by the team at Nakshatra Namaha Creations, a digital agency with an office in Mysuru."
    >
      {questions.map((x) => (
        <section key={x.q}>
          <h2 className={styles["blog-subheading"]}>{x.q}</h2>
          <p>{x.a}</p>
        </section>
      ))}
      <p>
        If you are comparing vendors locally, put the same seven questions to each{" "}
        <Link href="/service/web-design-company-in-mysore">web design company in Mysore</Link> on
        your shortlist and compare the answers side by side. The cheapest quote often turns out to
        be the one with the most left out.
      </p>
    </BlogArticle>
  );
}
