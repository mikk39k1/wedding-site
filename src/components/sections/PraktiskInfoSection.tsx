import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const praktiskInfoItems = [
  {
    title: "Dresscode",
    description:
      "Giv den gas med tøjet...det gør vi! Festen tager sted i et stort telt, der vil være varme installeret i teltet, men medbring evt. varmere tøj så man også kan opholde sig udenfor teltet i haven",
  },
  {
    title: "Parkering",
    description:
      "Teltet vil stå midt i parkeringspladsen foran huset, så derfor vil der være plads til at parkere sin bil på græsset ud til vejen, eller på marken overfor huset",
  },
  {
    title: "Svar udbedes",
    description: "Send venligst jeres svar senest 01.05.2026 til lise@mikkellise.dk.",
  },

  {
    title: "Øvrigt",
    description:
      "Vi håber i ønsker at feste med os til langt ud på natten, hvis man derfor ønsker overnatning tæt på festen, kan Sevel Kro anbefales - fra festen kan der bestilles Taxi til Sevel Kro gennem DanTaxi Holstebro",
  },
];

export function PraktiskInfoSection() {
  return (
    <section
      id="praktisk-info"
      className="flex flex-col gap-6 bg-[#fffdfb] px-6 py-16 sm:px-10 md:px-16 lg:px-24"
    >
      <header>
        <h2 className="text-4xl tracking-wide text-gray-900 font-light mb-4">Praktisk info</h2>
        <p className="mt-2 text-base text-gray-600">
          Alt det praktiske, der hjælper jer med at få en fantastisk dag sammen med os.
        </p>
      </header>

      <Accordion type="single" collapsible defaultValue="Dresscode">
        {praktiskInfoItems.map((item) => (
          <AccordionItem key={item.title} value={item.title}>
            <AccordionTrigger className="text-lg font-semibold tracking-wide ">
              {item.title}
            </AccordionTrigger>
            <AccordionContent className="text-base text-gray-800 ">
              {item.description}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
