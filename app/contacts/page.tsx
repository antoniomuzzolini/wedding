export default function Contacts() {
  return (
    <div className="pt-8 pb-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-serif text-wedding-sage-dark text-center mb-12">
          Contatti
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/80 p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-serif text-wedding-sage-dark mb-4">Francesca Poles</h2>
            <div className="space-y-3 text-gray-700">
              <p>
                <strong>Email:</strong> <a href="mailto:francescapoles99@gmail.com">francescapoles99@gmail.com</a>
              </p>
              <p>
                <strong>Telefono:</strong> <a href="tel:+393451285879">+39 345 128 5879</a>
              </p>
            </div>
          </div>

          <div className="bg-white/80 p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-serif text-wedding-sage-dark mb-4">Antonio Muzzolini</h2>
            <div className="space-y-3 text-gray-700">
              <p>
                <strong>Email:</strong> <a href="mailto:antoniomuzzolini@gmail.com">antoniomuzzolini@gmail.com</a>
              </p>
              <p>
                <strong>Telefono:</strong> <a href="tel:+393297089218">+39 329 708 9218</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
