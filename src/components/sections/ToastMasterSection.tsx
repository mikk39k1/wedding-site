export function ToastMasterSection() {
  return (
    <section id="toas-master" className="flex flex-col gap-6 px-6 py-16 sm:px-10 md:px-16 lg:px-24">
      <header>
        <h2 className="text-4xl tracking-wide text-gray-900 font-light mb-4">Toastmaster</h2>
        <p className="mt-2 text-gray-600 text-base">
          Vores toastmaster koordinerer taler, indslag og sørger for, at alle får ordet.
        </p>
      </header>
      <div className="space-y-4 text-sm text-gray-700">
        <p className="text-base">
          Har du lyst til at holde tale, lave et indslag eller blot vil sikre dig, at du får tid i
          programmet, så ræk ud til vores toastmaster.
        </p>
        <div className="flex flex-col rounded-lg border border-gray-200 bg-white/70 p-4 gap-y-2 mt-6">
          <p className="text-base font-semibold text-gray-900">Casper von Düring Lind</p>
          <a href="mailto:casperemail@gmail.com" className="text-base text-gray-600 ">
            <span className="text-base">Email:</span>{" "}
            <span className="underline hover:cursor-pointer hover:text-gray-900 text-base">
              casperemail@gmail.com
            </span>
          </a>
          <p className="text-base text-gray-600">Telefon: 26 18 11 62</p>
        </div>
      </div>
    </section>
  );
}
