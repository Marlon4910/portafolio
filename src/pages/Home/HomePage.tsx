import { Button } from "@/components/ui/Button"

export const HomePage = () => {
    const name: string = "Marlon Negrete";
    return (
        <>
            <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-background via-background to-accent/5">
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
                    <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl" />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Hero Content */}
                        <div className="space-y-6 animate-fade-in">
                            <div>
                                <p className="text-accent text-sm font-semibold uppercase tracking-widest mb-2">
                                    Bienvenido a mi portafolio
                                </p>
                                <h1 className="text-5xl md:text-7xl font-bold text-pretty">
                                    {name}
                                </h1>
                            </div>
                            <p className="text-xl text-muted-foreground">
                                Diseñador Web & Fotógrafo
                            </p>
                            <p className="text-accent font-semibold">
                                infoname@domain.com
                            </p>
                            <p className="text-sm text-muted-foreground">
                                36 East 8th Street, New York, NY 10003, United States
                            </p>

                            <div className="flex gap-4 pt-4">
                                <a href="#" className="p-3 rounded-full bg-accent/10 hover:bg-accent/20 transition-colors">
                                    {/* <Github className="w-5 h-5 text-accent" /> */}
                                </a>
                                <a href="#" className="p-3 rounded-full bg-accent/10 hover:bg-accent/20 transition-colors">
                                    {/* <Linkedin className="w-5 h-5 text-accent" /> */}
                                </a>
                                <a href="#" className="p-3 rounded-full bg-accent/10 hover:bg-accent/20 transition-colors">
                                    {/* <Twitter className="w-5 h-5 text-accent" /> */}
                                </a>
                            </div>

                            <Button size="lg" className="bg-accent hover:bg-accent/90 w-full sm:w-auto">
                                {/* <Mail className="w-4 h-4 mr-2" /> */}
                                Contactarme
                            </Button>
                        </div>

                        {/* Hero Image */}
                        <div className="relative h-96 lg:h-full flex items-center justify-center">
                            <div className="absolute inset-0 rounded-2xl overflow-hidden">
                                {/* Decorative Elements */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-96">
                                    <div className="absolute inset-0 border-2 border-accent/30 rounded-3xl transform -rotate-12" />
                                    <div className="absolute inset-8 border-2 border-accent/20 rounded-2xl transform rotate-6" />
                                </div>

                                {/* Radial Pattern */}
                                <div className="absolute bottom-0 right-0 w-80 h-80">
                                    <svg className="w-full h-full" viewBox="0 0 200 200">
                                        <circle cx="100" cy="100" r="80" fill="none" stroke="url(#gradient)" strokeWidth="2" opacity="0.3" />
                                        <circle cx="100" cy="100" r="60" fill="none" stroke="url(#gradient)" strokeWidth="2" opacity="0.4" />
                                        <circle cx="100" cy="100" r="40" fill="none" stroke="url(#gradient)" strokeWidth="2" opacity="0.5" />
                                        <defs>
                                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" style={{ stopColor: '#a855f7', stopOpacity: 1 }} />
                                                <stop offset="100%" style={{ stopColor: '#7c3aed', stopOpacity: 1 }} />
                                            </linearGradient>
                                        </defs>
                                    </svg>
                                </div>

                                {/* Profile Image Placeholder */}
                                <img
                                    src="/professional-portrait.jpg"
                                    alt="Profile"
                                    className="relative w-full h-full object-cover rounded-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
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
                                { label: 'Edad', value: '28' },
                                { label: 'Residencia', value: 'USA' },
                                { label: 'Email', value: 'email@example.com' },
                                { label: 'Teléfono', value: '+012 3 123 456 789' },
                                { label: 'Freelance', value: 'Disponible' },
                                { label: 'Experiencia', value: '5+ años' },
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
                                src="/team-working-office.jpg"
                                alt="About"
                                className="rounded-lg shadow-lg"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="py-20 bg-accent/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Mis Habilidades</h2>
                        <p className="text-muted-foreground text-lg">Competencias profesionales</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { skill: 'Diseño Gráfico', percentage: 85 },
                            { skill: 'Desarrollo Web', percentage: 90 },
                            { skill: 'UX/UI Design', percentage: 88 },
                            { skill: 'Fotografía', percentage: 92 },
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="relative p-6 rounded-xl border-2 border-accent/30 bg-background hover:border-accent transition-colors overflow-hidden group"
                            >
                                <div className="absolute inset-0 bg-linear-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="relative z-10">
                                    <p className="text-2xl font-bold text-accent mb-2">{item.percentage}%</p>
                                    <p className="text-foreground font-semibold">{item.skill}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="py-20 bg-background">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Proyectos</h2>
                        <p className="text-muted-foreground text-lg">Trabajos recientes</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Proyecto 1',
                                description: 'Diseño de interfaz moderna y responsiva',
                                image: '/web-design-project.jpg',
                            },
                            {
                                title: 'Proyecto 2',
                                description: 'Aplicación web completa con backend',
                                image: '/web-app-project.jpg',
                            },
                            {
                                title: 'Proyecto 3',
                                description: 'Campaña visual y branding',
                                image: '/branding-project.jpg',
                            },
                        ].map((project, index) => (
                            <div
                                key={index}
                                className="group rounded-lg overflow-hidden border border-border hover:border-accent transition-all cursor-pointer"
                            >
                                <div className="relative h-48 overflow-hidden bg-muted">
                                    <img
                                        src={project.image || "/placeholder.svg"}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                    />
                                </div>
                                <div className="p-6 bg-card">
                                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                                    <p className="text-muted-foreground">{project.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="py-20 bg-accent/5">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="mb-8">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Contacto</h2>
                        <p className="text-muted-foreground text-lg">
                            ¿Tienes algún proyecto en mente? ¡Me encantaría saber de ti!
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xl font-semibold mb-2">Email</h3>
                            <a href="mailto:hello@example.com" className="text-accent hover:underline">
                                hello@example.com
                            </a>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-4">Redes Sociales</h3>
                            <div className="flex justify-center gap-4">
                                <a href="#" className="p-3 rounded-full bg-accent/10 hover:bg-accent/20 transition-colors">
                                    {/* <Github className="w-6 h-6 text-accent" /> */}
                                </a>
                                <a href="#" className="p-3 rounded-full bg-accent/10 hover:bg-accent/20 transition-colors">
                                    {/* <Linkedin className="w-6 h-6 text-accent" /> */}
                                </a>
                                <a href="#" className="p-3 rounded-full bg-accent/10 hover:bg-accent/20 transition-colors">
                                    {/* <Twitter className="w-6 h-6 text-accent" /> */}
                                </a>
                            </div>
                        </div>

                        <Button size="lg" className="bg-accent hover:bg-accent/90">
                            Enviar Mensaje
                        </Button>
                    </div>
                </div>
            </section>
        </>
    )
}
