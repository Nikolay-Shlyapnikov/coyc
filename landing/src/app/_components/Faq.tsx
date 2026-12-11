import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui";
import { faqContent } from "@/lib/content";

/** §6 — Частые вопросы. Тексты с coyc.pro, аккордеон Radix как на платформе. */
export function Faq() {
  const c = faqContent;

  return (
    <section id="faq" data-section="faq" className="section-y pt-0 md:pt-0">
      <div className="container-page">
        <div className="text-center">
          <h2 className="section-title">{c.title}</h2>
          <p className="lead mx-auto">
            {c.leadBefore}
            <a
              href={`mailto:${c.email}`}
              className="text-primary-500 underline-offset-4 hover:underline"
            >
              {c.email}
            </a>
            {c.leadAfter}
          </p>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue="faq-0"
          className="mx-auto mt-10 grid max-w-[860px] gap-3"
        >
          {c.items.map((item, i) => (
            <AccordionItem key={item.question} value={`faq-${i}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
