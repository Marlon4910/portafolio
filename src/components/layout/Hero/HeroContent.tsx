import Foto from "../../../assets/Fotografia.jpg";
import { Menu, X, Github, Linkedin, Twitter, Instagram, Mail, Download } from 'lucide-react'
import { Button } from "@/components/ui/Button"
interface Props {
    name: string
}

export const HeroContent = ({ name }: Props) => {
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
                                    Bienvenid@ a mi portafolio
                                </p>
                                <h1 className="text-5xl md:text-7xl font-bold text-pretty">
                                    {name}
                                </h1>
                            </div>
                            <p className="text-xl text-muted-foreground">
                                Ingeniero Mecatronico
                            </p>
                            <p className="text-accent font-semibold">
                                estevennegrete@gmail.com
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Imbabura, Ibarra, Ecuador
                            </p>

                            <div className="flex gap-4 pt-4">
                                <a
                                    href="https://github.com/Marlon4910"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 rounded-full bg-accent/10 hover:bg-accent/20 transition-colors"
                                >
                                    <Github className="w-5 h-5 text-accent" />
                                </a>
                                <a
                                    href="https://www.linkedin.com/in/marlon-negrete-97582b272/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 rounded-full bg-accent/10 hover:bg-accent/20 transition-colors"
                                >
                                    <Linkedin className="w-5 h-5 text-accent" />
                                </a>
                                <a
                                    href="https://www.instagram.com/marlon_20701/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 rounded-full bg-accent/10 hover:bg-accent/20 transition-colors"
                                >
                                    <Instagram className="w-5 h-5 text-accent" />
                                </a>
                            </div>

                            <a
                                // mailto:correo@ejemplo.com?subject=Solicitud%20de%20contacto&body=Hola%2C%20me%20gustaría%20hablar%20contigo.
                                href="mailto:estevennegrete@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Button size="lg" className="bg-accent hover:bg-accent/90 w-full sm:w-auto">
                                    <Mail className="w-4 h-4 mr-2" />
                                    Contactarme
                                </Button>
                            </a>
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
                                    src={Foto}
                                    alt="Profile"
                                    className="relative w-full h-full object-cover rounded-2xl"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
