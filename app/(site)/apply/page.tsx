import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbs } from "@/lib/structuredData";
import { ApplicationForm } from "@/components/form/ApplicationForm";
import { Eyebrow, Stack } from "@/components/ui/bits";
import { getProgram, type ProgramId } from "@/content/programs";

export const metadata = pageMetadata("apply");

export default async function ApplyPage({ searchParams }: { searchParams: Promise<{ house?: string }> }) {
  const { house } = await searchParams;
  const initial = getProgram(house);
  const initialHouse = initial && initial.house ? (initial.id as ProgramId) : undefined;

  return (
    <section className="bg-mint text-ink">
      <div className="shell grid gap-10 py-12 sm:py-20 lg:grid-cols-[1fr_1.15fr] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <JsonLd data={breadcrumbs("apply")} />
          <Eyebrow label="Admissions" index="Summer 2027" />
          <Stack as="h1" lines={["Apply for", "Summer 2027."]} className="mt-4 text-6xl sm:text-8xl" />
          <p className="mt-6 text-xl font-medium leading-snug sm:text-2xl">
            Applying takes 5 minutes. Getting in doesn&apos;t.
          </p>
          <ol className="label mt-10 flex flex-col gap-3 border-l border-ink pl-5">
            <li>1. Apply.</li>
            <li>2. Aptitude test.</li>
            <li>3. Screening call.</li>
            <li>4. A letter.</li>
          </ol>
          <p className="display mt-6 text-3xl">Only 15 out of 100 will make it to the fellowship.</p>
        </div>
        <ApplicationForm mode="apply" showHousePicker initialHouse={initialHouse} />
      </div>
    </section>
  );
}
