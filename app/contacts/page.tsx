export default function Contacts() {
  return (
    <div className="pt-8 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl leading-[1.1] font-serif text-wedding-sage-dark text-center mb-12">
          Contatti
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="card-surface p-6 md:p-8">
            <h2 className="text-2xl font-serif text-wedding-sage-dark mb-4">Francesca Poles</h2>
            <div className="space-y-1 text-gray-700">
              <p className="flex flex-wrap items-center gap-x-2">
                <span className="font-semibold">Email:</span>
                <a href="mailto:francescapoles99@gmail.com" className="inline-flex items-center min-h-[44px] break-all text-wedding-sage-dark underline underline-offset-4 hover:opacity-80 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-wedding-sage-dark focus-visible:ring-offset-2">
                  francescapoles99@gmail.com
                </a>
              </p>
              <p className="flex flex-wrap items-center gap-x-2">
                <span className="font-semibold">Telefono:</span>
                <a href="tel:+393451285879" className="inline-flex items-center min-h-[44px] break-all text-wedding-sage-dark underline underline-offset-4 hover:opacity-80 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-wedding-sage-dark focus-visible:ring-offset-2">
                  +39 345 128 5879
                </a>
              </p>
            </div>
          </div>

          <div className="card-surface p-6 md:p-8">
            <h2 className="text-2xl font-serif text-wedding-sage-dark mb-4">Antonio Muzzolini</h2>
            <div className="space-y-1 text-gray-700">
              <p className="flex flex-wrap items-center gap-x-2">
                <span className="font-semibold">Email:</span>
                <a href="mailto:antoniomuzzolini@gmail.com" className="inline-flex items-center min-h-[44px] break-all text-wedding-sage-dark underline underline-offset-4 hover:opacity-80 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-wedding-sage-dark focus-visible:ring-offset-2">
                  antoniomuzzolini@gmail.com
                </a>
              </p>
              <p className="flex flex-wrap items-center gap-x-2">
                <span className="font-semibold">Telefono:</span>
                <a href="tel:+393297089218" className="inline-flex items-center min-h-[44px] break-all text-wedding-sage-dark underline underline-offset-4 hover:opacity-80 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-wedding-sage-dark focus-visible:ring-offset-2">
                  +39 329 708 9218
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
