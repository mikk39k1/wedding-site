export function LokationSection() {
  return (
    <section
      id="lokation"
      className="flex flex-col gap-6 bg-[#fffdfb] px-6 py-16 sm:px-10 md:px-16 lg:px-24"
    >
      <header>
        <h2 className="text-4xl font-light tracking-wide text-gray-900 mb-4">Lokation</h2>
        <p className="mt-2 text-base text-gray-600">
          Festen finder sted i de smukkeste omgivelser i hjertet af Nordsjælland.
        </p>
      </header>
      <div className="space-y-4 text-base text-gray-700">
        <p>
          Svendshedevej 8 <br />
          7830 Vinderup
        </p>
      </div>
      <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
        <iframe
          title="Lokation"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2206.4430513741477!2d8.873807677446361!3d56.42566287334074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x464bd1d7ba231b6d%3A0xa42b8760946ac0e!2sSvendshedevej%208%2C%207830%20Vinderup!5e0!3m2!1sen!2sdk!4v1762687615404!5m2!1sen!2sdk"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
