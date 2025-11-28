import Foto from "../../../assets/Fotografia_Lab.jpg";
export const AboutSection = () => {
    return (
        <>
            <section id="about" className="py-20 bg-background">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <div className="inline-block mb-4">
                            <div className="w-3 h-3 rounded-full bg-accent mx-auto mb-4" />
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Sobre Mi</h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Conoce más sobre mi experiencia y habilidades profesionales
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Info Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {[
                                { label: 'Edad', value: '24' },
                                { label: 'Residencia', value: 'Ecuador' },
                                { label: 'Email', value: 'estevennegrete@gmail.com' },
                                { label: 'Teléfono', value: '+593 99 825 1124' },
                                { label: 'Freelance', value: 'Disponible' },
                                // { label: 'Experiencia', value: '1' },
                            ].map((item, index) => (
                                <div
                                    key={index}
                                    className="bg-card border border-border rounded-lg p-4 hover:border-accent/50 transition-colors"
                                >
                                    <p className="text-muted-foreground text-sm font-medium">{item.label}</p>
                                    <p className="text-foreground font-semibold mt-1">{item.value}</p>
                                </div>
                            ))}
                        </div>

                        {/* About Image */}
                        <div>
                            <img
                                src={Foto}
                                alt="About"
                                className="rounded-lg shadow-lg"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
