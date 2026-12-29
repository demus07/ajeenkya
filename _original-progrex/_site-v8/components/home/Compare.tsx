import { compare } from "@/content/site";
import { BookButton } from "../BookButton";
import { Section, SectionHeader } from "../ui";

export function Compare() {
  return (
    <Section id="why" className="bg-surface">
      <SectionHeader title={compare.title} />
      <table className="w-full border-collapse text-left max-md:block">
        <thead className="max-md:sr-only">
          <tr className="border-b border-line">
            <td className="w-[24%]" />
            <th scope="col" className="w-[30%] py-4 pr-6 font-semibold text-muted">
              {compare.them}
            </th>
            <th scope="col" className="bg-accent px-6 py-4 font-bold text-on-accent">
              {compare.me}
            </th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {compare.rows.map(([what, them, me]) => (
            <tr key={what} className="border-b border-line max-md:block max-md:py-5">
              <th scope="row" className="py-5 pr-6 align-top font-semibold max-md:block max-md:py-0 max-md:text-muted">
                {what}
              </th>
              <td className="py-5 pr-6 align-top text-muted max-md:mt-2 max-md:block max-md:py-0">
                <span className="md:hidden">Without a coach: </span>
                {them}
              </td>
              <td className="bg-raised px-6 py-5 align-top text-[19px] font-bold max-md:mt-3 max-md:block max-md:px-4 max-md:py-3">
                {me}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <BookButton className="mt-10 max-md:w-full" />
    </Section>
  );
}
