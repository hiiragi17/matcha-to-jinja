import Hairline from "@/components/brand/Hairline";
import type { LegalDocument } from "@/content/legal/types";

export default function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-14 md:px-12">
      <header className="flex flex-col items-center text-center">
        <p className="font-sans-jp text-[10px] font-medium tracking-[0.4em] text-olive">
          {document.eyebrow}
        </p>
        <h1 className="mt-3 font-mincho text-3xl font-semibold tracking-[0.05em] text-ink">
          {document.title}
        </h1>
        <Hairline width={40} className="mt-5" />
        <p className="mt-5 font-serif-jp text-sm leading-[2] text-muted">
          {document.lead}
        </p>
        {document.notice && (
          <p className="mt-3 font-serif-jp text-xs leading-[2] text-muted">
            {document.notice}
          </p>
        )}
      </header>

      <div className="mt-12 space-y-10">
        {document.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-mincho text-lg tracking-[0.08em] text-ink border-b border-line pb-2">
              {section.heading}
            </h2>
            <div className="mt-4 space-y-3">
              {section.paragraphs?.map((para, i) => (
                <p key={i} className="font-serif-jp text-sm leading-[2.1] text-ink">
                  {para}
                </p>
              ))}
              {section.list && (
                <ul className="list-disc list-inside space-y-1.5 font-serif-jp text-sm leading-[2.1] text-ink">
                  {section.list.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-14 text-right font-sans-jp text-[11px] tracking-[0.1em] text-muted">
        {document.dateLine}
      </p>
    </article>
  );
}
