import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const praktiskInfoItems = [
  {
    title: "Dresscode",
    description: (
      <p>
        Giv den gas med tøjet - det gør vi! <br /> Festen foregår i et stort telt med varme, men tag
        gerne en ekstra trøje med, da det kan blive koldt om aftenen.
      </p>
    ),
  },
  {
    title: "Parkering",
    description: "Info kommer senere",
  },
  {
    title: "Svar udbedes",
    description: (
      <p>
        Send venligst jeres svar senest 28.02.2026 til: <br /> <br /> Lise -{" "}
        <a className="underline font-semibold text-base" href="sms:29165655">
          29 16 56 55
        </a>{" "}
        eller Mikkel -{" "}
        <a className="underline font-semibold text-base" href="sms:28404215">
          28 40 42 15
        </a>
      </p>
    ),
  },

  {
    title: "Øvrigt",
    description: (
      <p className="text-base leading-relaxed">
        Har I brug for overnatning tæt på, kan vi anbefale{" "}
        <a
          className="underline font-semibold text-base"
          href="https://www.sevelkro.dk/vaerelser/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Sevel Kro
        </a>{" "}
        – der kan bestilles taxi dertil gennem{" "}
        <a
          className="underline font-semibold text-base"
          href="https://dantaxi.dk/by/taxa-holstebro/"
          target="_blank"
          rel="noopener noreferrer"
        >
          DanTaxi Holstebro
        </a>
      </p>
    ),
  },
];

export function PraktiskInfoSection() {
  return (
    <section
      id="praktisk-info"
      className="flex flex-col gap-6 bg-[#fffdfb] px-6 py-16 sm:px-10 md:px-16 lg:px-24"
    >
      <header>
        <h2 className="text-4xl tracking-wide text-gray-900 font-light mb-2">Praktisk info</h2>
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
