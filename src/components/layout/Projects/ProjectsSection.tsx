import RobotImage from "../../../assets/Robot_image.png";
import AppMovilImage from "../../../assets/AplicacionMovil_image.png";
import AppWebImage from "../../../assets/AppWeb_image.png";

//Robot seguidor de luz basado en mecanismo Theo Jansen'
const Proyects = [
    {
        title: 'Proyectos Mecatronicos',
        description: 'Proyectos mecatronicos con PLC, Arduino, Esp 32, Python, SolidWorks, Corte laser, Impresión 3D',
        image: RobotImage,
    },
    {
        title: 'Proyectos Web',
        description: 'Aplicación desarrolladas con React    , Nest.js, Typescript, TailwindCSS, Firebase',
        image: AppWebImage,
    },
    {
        title: 'Proyectos Moviles',
        description: 'Aplicaciónes desarrolladas en React Navite CLI y con Framework Expo',
        image: AppMovilImage,
    },
]

export const ProjectsSection = () => {
    return (
        <>
            <section id="projects" className="py-20 bg-background">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Proyectos</h2>
                        <p className="text-muted-foreground text-lg">Trabajos recientes</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {Proyects.map((project, index) => (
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
        </>
    )
}
