import BackLink from "../components/BackLink";
import { JournalGrid } from "../components/Writing";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

export default function BlogsPage() {
  return (
    <main className="px-6 pb-10 pt-32 md:px-16">
      <div className="mx-auto max-w-7xl">
        <h1 className="sr-only">Journal — Udbhav N Chandragiri</h1>
        <BackLink />

        <div className="mt-10">
          <SectionHeading
            eyebrow="Writing"
            title={
              <>
                From the <em className="font-playfair italic">Journal</em>
              </>
            }
          />
          <Reveal delay={70}>
            <p className="mt-3 max-w-md font-sans text-sm text-[var(--t-muted)]">
              Notes on what I&apos;m learning, one post at a time.
            </p>
          </Reveal>
        </div>

        <div className="mt-12">
          <JournalGrid />
        </div>
      </div>
    </main>
  );
}
