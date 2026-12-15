import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { useLocale, useMessages, useTranslations } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { use } from "react";
import { Estimator } from "@/components/offers/Estimator";
import { OfferVisual } from "@/components/offers/OfferVisual";
import { ComparisonTable } from "@/components/ui/ComparisonTable";
import { CtaPanel } from "@/components/ui/CtaPanel";
import { Faq } from "@/components/ui/Faq";
import { SectionHead } from "@/components/ui/SectionHead";
import { WorkVisual } from "@/components/work/WorkVisual";
import type { OfferCopy } from "@/content/offer-copy";
import { offerHref, offerIdFromSlug, offerIds, offers, offerSlug, type OfferId } from "@/content/offers";
import { guideHref, guidesForOffer } from "@/content/guides";
import { isUseCaseId, caseHref } from "@/content/use-case-pages";
import { work, workHref } from "@/content/work";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { breadcrumb, faqPage, graph, JsonLd, service, webPage } from "@/lib/jsonld";
import { absoluteUrl, pageMetadata } from "@/lib/metadata";
import styles from "@/styles/detail.module.css";
import offer from "./offer.module.css";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => offerIds.map((id) => ({ locale, slug: offerSlug(id, locale) })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const id = offerIdFromSlug(slug, locale);
  if (!id) return {};
  const copy: OfferCopy = (await getMessages({ locale })).offers.items[id];
  return pageMetadata(locale, (l) => offerHref(id, l), copy.meta.title, copy.meta.description);
}

export default function OfferPage({ params }: Props) {
  const { locale, slug } = use(params);
  const id = offerIdFromSlug(slug, locale);
  if (!id) notFound();
  setRequestLocale(locale);
  return <Offer id={id} />;
}

function Offer({ id }: { id: OfferId }) {
  const locale = useLocale() as Locale;
  const items = useTranslations("offers.items");
  const common = useTranslations("offers.common");
  const nav = useTranslations("nav");
  const workT = useTranslations("work.items");
  const guidesT = useTranslations("guides");
  // Whole offer object: its sections are optional per offer (see OfferCopy).
  const c: OfferCopy = useMessages().offers.items[id];
  const { proof, related, tier } = offers[id];
  const contact = { pathname: "/contact", query: { offre: id } } as const;
  const url = absoluteUrl(locale, offerHref(id, locale));

  return (
    <>
      <JsonLd
        data={graph(
          webPage(url, c.meta.title, c.meta.description, locale, { mainEntity: `${url}#service` }),
          breadcrumb(url, [
            { name: nav("home"), url: absoluteUrl(locale, "/") },
            { name: nav("offers"), url: absoluteUrl(locale, "/offres") },
            { name: c.name, url },
          ]),
          service(
            url,
            { name: c.name, serviceType: c.serviceType, description: c.meta.description, audienceType: c.audienceType },
            related.map((r) => absoluteUrl(locale, offerHref(r, locale))),
          ),
          faqPage(url, c.faq.items),
        )}
      />

      {/* 1. Promise, audience, first call to action */}
      <section className="section page-top">
        <nav className={styles.crumb} aria-label="Breadcrumb">
          <Link href="/offres">{nav("offers")}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{c.name}</span>
        </nav>
        <div className={offer.hero}>
          <div className={offer.heroText}>
            <h1 className={`serif ${offer.h1}`}>{c.hero.title}</h1>
            <p className={offer.lead}>{c.hero.lead}</p>
            <div className={offer.actions}>
              <Link href={contact} className="btn btn-lg">
                {common("primaryCta")}
              </Link>
              {proof && (
                <Link href={workHref(proof, locale)} className="link">
                  {work[proof].kind === "demo" ? common("proofDemo") : common("proofDelivered")}
                </Link>
              )}
            </div>
          </div>
          <OfferVisual id={id} />
          <p className={offer.audience}>{c.hero.audience}</p>
          <ul className={offer.assurances}>
            {c.hero.assurances.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Direct answer, quotable by search and AI engines */}
      {c.definition && (
        <section className="section">
          <div className={styles.block}>
            <h2 className="serif">{c.definition.question}</h2>
            <p className={styles.lead}>{c.definition.answer}</p>
          </div>
        </section>
      )}

      {/* 2. The reader recognises their situation */}
      <section className="section">
        <div className={styles.block}>
          <h2 className="serif">{c.symptoms.title}</h2>
          <ol className={styles.points}>
            {c.symptoms.items.map((s) => (
              <li key={s.title}>
                <span>
                  <strong className={offer.pointTitle}>{s.title}</strong>
                  {s.text}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. Cost of doing nothing, sized by the reader */}
      <section className="section">
        <div className={offer.cost}>
          <div>
            <h2 className="serif">{c.cost.title}</h2>
            <p>{c.cost.text}</p>
          </div>
          <Estimator
            locale={locale}
            title={common("estimator.title")}
            peopleLabel={common("estimator.people")}
            hoursLabel={c.cost.hoursLabel}
            resultLabel={common("estimator.resultLabel")}
            note={common("estimator.note")}
          />
        </div>
      </section>

      {/* 4. What changes */}
      <section className="section">
        <SectionHead title={c.outcomes.title} lead={c.outcomes.measure} />
        <ul className={offer.outcomes}>
          {c.outcomes.items.map((o) => (
            <li key={o.after} className="glass">
              <span className={offer.before}>{o.before}</span>
              <span className={offer.arrow} aria-hidden="true">→</span>
              <span className={offer.after}>{o.after}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Where it applies */}
      <section className="section">
        <SectionHead title={c.useCases.title} />
        <ul className={styles.uses}>
          {c.useCases.items.map((u) => (
            <li key={u.title}>
              <h3 className="serif">
                {u.usecase && isUseCaseId(u.usecase) ? <Link href={caseHref(u.usecase, locale)}>{u.title}</Link> : u.title}
              </h3>
              <p>{u.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 6. Proof */}
      {proof && c.proof && (
        <section className="section">
          <div className={styles.proof}>
            <WorkVisual id={proof} />
            <div>
              <span className={styles.kind}>
                {workT(`${proof}.kind`)}
                {work[proof].kind === "demo" && ` · ${common("demoLabel")}`}
              </span>
              <h2 className="serif">
                <Link href={workHref(proof, locale)}>{workT(`${proof}.title`)}</Link>
              </h2>
              <p>{c.proof.text}</p>
              <ul className={offer.notice}>
                {c.proof.notice.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* 7. Mid-page call to action for the already convinced */}
      <section className="section">
        <div className={`glass ${offer.mid}`}>
          <p className="serif">{common("midCtaTitle")}</p>
          <Link href={contact} className="btn btn-lg">
            {common("midCtaButton")}
          </Link>
        </div>
      </section>

      {/* 8. What you receive */}
      <section className="section">
        <SectionHead title={c.deliverables.title} />
        <div className={offer.deliverables}>
          {c.deliverables.items.map((d) => (
            <div key={d.title} className={`glass ${offer.tile}`}>
              <h3>{d.title}</h3>
              <p>{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. How it runs, and what we need from you */}
      <section className="section">
        <SectionHead title={c.process.title} />
        <ol className={offer.process}>
          {c.process.steps.map((s, i) => (
            <li key={s.title} className={`glass ${offer.tile}`}>
              <span className={`serif ${offer.num}`}>{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <p className={offer.provide}>{s.youProvide}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 10. Who it is (not) for */}
      <section className="section">
        <SectionHead title={c.fit.title} />
        <div className={offer.fit}>
          <div className={`glass ${offer.tile}`}>
            <h3>{c.fit.forYouTitle}</h3>
            <ul className={offer.yes}>
              {c.fit.forYou.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
          <div className={`glass ${offer.tile}`}>
            <h3>{c.fit.notForYouTitle}</h3>
            <ul className={offer.no}>
              {c.fit.notForYou.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 11. Why us rather than the alternatives (flagships) */}
      {tier === "flagship" && c.comparison && <ComparisonTable {...c.comparison} />}

      {/* 12. No risk on your side */}
      <section className="section">
        <div className={styles.block}>
          <h2 className="serif">{c.riskReversal.title}</h2>
          <div className={styles.cards}>
            {c.riskReversal.items.map((r) => (
              <div key={r.title} className={`glass ${offer.tile}`}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. Objections */}
      <Faq title={c.faq.title} items={c.faq.items} />

      {/* 14. Related offers */}
      <section className="section">
        <SectionHead title={c.related.title} />
        <div className={offer.related}>
          {related.map((r) => (
            <Link key={r} href={offerHref(r, locale)} className={`glass ${offer.tile} ${offer.relatedCard}`}>
              <h3 className="serif">{items(`${r}.name`)}</h3>
              <p>{items(`${r}.promise`)}</p>
              <span className="link">{common("relatedLink")} →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Further reading: guides that answer the questions before the call */}
      {guidesForOffer(id).length > 0 && (
        <section className="section">
          <SectionHead title={guidesT("common.relatedGuidesTitle")} />
          <div className={offer.related}>
            {guidesForOffer(id).map((g) => (
              <Link key={g} href={guideHref(g, locale)} className={`glass ${offer.tile} ${offer.relatedCard}`}>
                <h3 className="serif">{guidesT(`items.${g}.title`)}</h3>
                <p>{guidesT(`items.${g}.answer`)}</p>
                <span className="link">{guidesT("common.readMore")} →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 15. Final call to action */}
      <CtaPanel size="medium" title={c.cta.title} text={c.cta.text} button={c.cta.button} microcopy={c.cta.microcopy} query={{ offre: id }} />
    </>
  );
}
