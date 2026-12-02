import { faqTopics } from "./faqContent.js";
import { canonicalUrl, pageSeo } from "../../site/pageSeo.js";

export const faqMeta = {
  title: pageSeo["/faq"].title,
  description: pageSeo["/faq"].description,
  path: "/faq",
};
export const faqCanonical = canonicalUrl("/faq");
export const faqStructuredData = {
  "@context":"https://schema.org",
  "@type":"FAQPage",
  "@id":`${faqCanonical}#faq`,
  url:faqCanonical,
  name:pageSeo["/faq"].title,
  description:pageSeo["/faq"].description,
  inLanguage:"en",
  mainEntity:faqTopics.flatMap(topic => topic.questions.map(item => ({
    "@type":"Question",
    "@id":`${faqCanonical}#${item.id}`,
    name:item.question,
    acceptedAnswer:{"@type":"Answer",text:item.answers.join("\n\n")},
  }))),
};

// Escape script-closing sequences even though the catalog is authored code.
export const serializeFaqSchema = data => JSON.stringify(data).replace(/</g,"\\u003c").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029");
