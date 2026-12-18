import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ArticleBody, { RichLines, headingId } from "@/components/content/ArticleBody";
import LegalContents from "@/components/content/LegalContents";

/**
 * A legal page (Privacy Policy, Terms of Use) from its LegalDoc in
 * constants/legal.ts, in the site's look: two-tone heading, the glassy card
 * with the signature hairline, and a contents list beside it on desktop.
 * Same width and gutters as the navbar and the Contact page.
 */
export default function LegalPage({ doc }) {
  const updated = new Date(doc.updated).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const sections = doc.body.filter((node) => "h2" in node).map((node) => ({ label: node.h2, id: headingId(node.h2) }));

  return (
    // overflow-x-clip, not overflow-hidden: hidden would stop the contents list sticking.
    <main className="relative overflow-x-clip">
      <Navbar active="" />

      <div className="relative bg-[#08060f]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-60 top-0 h-130 w-130 rounded-full bg-[#FF2D78] opacity-20 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-60 top-[35%] h-130 w-130 rounded-full bg-[#31417D] opacity-35 blur-[110px]"
        />

        <header className="relative px-6 pt-28 pb-10 sm:pt-44 sm:pb-14 lg:px-28">
          <div className="mx-auto max-w-296">
            <Reveal>
              <SectionHeading as="h1" text={doc.h1} inline />
            </Reveal>
            <Reveal delay={100} className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              {doc.intro && (
                <p className="text-sm leading-relaxed text-white/65">
                  <RichLines text={doc.intro} />
                </p>
              )}
              <p className="rounded-full bg-linear-to-r from-violet-500/70 to-sky-400/70 p-px">
                <span className="block rounded-full bg-[#0d0b18] px-4 py-1.5 text-xs font-medium text-white/85">
                  {doc.dateLabel ?? "Last updated"} <time dateTime={doc.updated}>{updated}</time>
                </span>
              </p>
            </Reveal>
          </div>
        </header>

        <div className="relative px-6 pb-16 sm:pb-24 lg:px-28">
          <div className="mx-auto grid max-w-296 gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
            {sections.length > 2 && (
              <nav aria-label="Contents" className="hidden lg:block">
                <div className="sticky top-36">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-[#8b7bd8]">Contents</p>
                  <LegalContents sections={sections} />
                </div>
              </nav>
            )}

            <article className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0b0916]/80 p-6 backdrop-blur-sm sm:p-10 lg:p-14">
              {/* signature top border */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 bg-linear-to-r from-transparent via-[#5f30ca] to-[#317890]"
              />
              <div className="max-w-3xl">
                <ArticleBody nodes={doc.body} sectioned />
              </div>
            </article>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
