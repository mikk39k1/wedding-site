export function ØnskerSection() {
  return (
    <section
      id="ønsker"
      className="flex flex-col gap-6 bg-[#fffdfb] px-6 py-16 sm:px-10 md:px-16 lg:px-24 pb-24"
    >
      <header>
        <h2 className="text-4xl font-light tracking-wide text-gray-900 mb-4">Ønsker</h2>
        <p className="mt-2 text-base text-gray-600 text-wrap">
          Det vi ønsker os allermest er, at holde en dejlig bryllupsfest sammen med jer. Derudover
          drømmer vi om at komme ud og opleve mere af verden sammen. Derfor ønsker vi os ingen
          vaser, køkkenmaskiner eller lignende.
        </p>
        <p className="mt-4 text-base text-gray-600">
          Hvis du alligevel har lyst til at give en gave, har vi lavet en MobilePay-box, hvor bidrag
          går til festen, rejser og oplevelser.
        </p>
        <p className="mt-4 text-base text-gray-600 gap-y-4">
          <span className="font-semibold text-lg">
            Mobilepay box: <br />
          </span>{" "}
          <span className="text-base mb-2">
            Link:{" "}
            <a
              className="underline font-semibold"
              href="https://qr.mobilepay.dk/box/1c8a1dd6-b90d-432b-b75b-57a0a392a949/pay-in"
              target="_blank"
              rel="noopener noreferrer"
            >
              til box
            </a>{" "}
          </span>
          <br />
          <span className="text-base mb-2">
            Nummer: <span className="font-semibold">5367PD</span>
          </span>
        </p>
      </header>
    </section>
  );
}
