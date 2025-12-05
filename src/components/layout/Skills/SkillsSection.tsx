
const skills = [
    { skill: 'Programación de PLC' },
    { skill: 'Modelado de piezas mecánicas' },
    { skill: 'Programación en python' },
    { skill: 'Elaboración de planos' },
    { skill: 'Corte laser' },
    { skill: 'SolidWorks' },
];
const idioms = [
    { idioma: 'Ingles', nivel: 'B1' },

];

export const SkillsSection = () => {
    return (
        <>
            <section id="skills" className="py-20 bg-accent/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Idiomas</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {idioms.map((item, index) => (
                            <div
                                key={index}
                                className="relative p-6 rounded-xl border-2 border-accent/30 bg-background hover:border-accent transition-colors overflow-hidden group"
                            >
                                <div className="absolute inset-0 bg-linear-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="relative z-10">
                                    <p className="text-2xl font-bold text-accent mb-2">{item.idioma}</p>
                                    <p className="text-foreground font-semibold">{item.nivel}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Mis Habilidades</h2>
                        <p className="text-muted-foreground text-lg">Competencias profesionales</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {skills.map((item, index) => (
                            <div
                                key={index}
                                className="relative p-6 rounded-xl border-2 border-accent/30 bg-background hover:border-accent transition-colors overflow-hidden group"
                            >
                                <div className="absolute inset-0 bg-linear-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="relative z-10">
                                    <p className="text-foreground font-semibold">{item.skill}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
