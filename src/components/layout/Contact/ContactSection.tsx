import { Button } from "@/components/ui/Button"
import { Menu, X, Github, Linkedin, Twitter, Instagram, Mail, Download } from 'lucide-react'

export const ContactSection = () => {
    return (
        <>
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
                            <a href="mailto:estevennegrete@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer" className="text-accent hover:underline">
                                estevennegrete@gmail.com
                            </a>
                        </div>

                        <div>
                            <h3 className="text-xl font-semibold mb-4">Redes Sociales</h3>
                            <div className="flex justify-center gap-4">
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
