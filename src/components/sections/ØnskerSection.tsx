export function ØnskerSection() {
  return (
    <section
      id="ønsker"
      className="flex flex-col gap-6 bg-[#fffdfb] px-6 py-16 sm:px-10 md:px-16 lg:px-24 mb-24"
    >
      <header>
        <h2 className="text-4xl font-light tracking-wide text-gray-900 mb-4">Ønsker</h2>
        <p className="mt-2 text-base text-gray-600 text-wrap">
          Vores største ønske er at holde en skøn bryllupsfest sammen med alle jer, og rejse og
          opleve verden sammen, derfor ønsker vi os ingen vaser, køkkenmaskiner eller lignende.
        </p>
        <p className="mt-4 text-base text-gray-600">
          Men hvis man ønsker at give os noget har vi oprettet en mobilepay box, så man kan give os
          et gavebidrag til bryllupsfesten, rejser og oplevelser.
        </p>
        <p className="mt-4 text-base text-gray-600">
          Mobilepay box:{" "}
          <a href="https://mobilepay.dk/box/1234567890" target="_blank" rel="noopener noreferrer">
            1234567890
          </a>
        </p>
      </header>
    </section>
  );
}
