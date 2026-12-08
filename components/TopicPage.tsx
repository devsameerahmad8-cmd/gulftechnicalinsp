import Link from "next/link";
import { Icon } from "@/components/Icons";
import { PageHero } from "@/components/PageHero";
import { ServiceAside } from "@/components/ServiceAside";
import type { SubTopic } from "@/lib/subTopic";

/*
 * Generic detail page for service sub-topics (training courses,
 * ISO standards, testing disciplines). GTI layout only; the text
 * comes from the topic data, which is Times United word for word
 * with only the company name and contacts swapped to GTI's own.
 */
export function TopicPage({
  topic,
  kicker,
  active,
  image,
  imageAlt,
}: {
  topic: SubTopic;
  kicker: string;
  active: string;
  image: string;
  imageAlt: string;
}) {
  return (
    <>
      <PageHero title={topic.title} kicker={kicker} image={image} imageAlt={imageAlt} />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[280px_1fr]">
        <ServiceAside active={active} />
        <div className="min-w-0 space-y-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">{topic.title}</h2>
            <span className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-amber to-sky" aria-hidden="true" />
            {topic.intro ? (
              <p className="mt-4 text-base leading-8 font-medium text-muted">{topic.intro}</p>
            ) : null}
          </div>

          {topic.sections.map((section) => (
            <div key={section.title}>
              <h3 className="text-2xl font-bold tracking-tight text-navy">{section.title}</h3>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-3 text-sm leading-7 font-medium text-muted">
                  {paragraph}
                </p>
              ))}
              {section.items ? (
                <ul className="mt-4 space-y-3">
                  {section.items.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-7 font-medium text-muted">
                      <Icon name="check" className="mt-1.5 h-4 w-4 shrink-0 text-sky" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ))}

          <Link
            href="/contact"
            className="inline-flex rounded-lg bg-navy px-6 py-3 text-sm font-bold text-white shadow-md shadow-navy/20 transition hover:bg-amber hover:text-navy-deep"
          >
            Get a quote
          </Link>
        </div>
      </section>
    </>
  );
}
