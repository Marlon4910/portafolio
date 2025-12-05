import { useState } from "react"
import { Menu, X } from 'lucide-react'
import { Button } from "../ui/Button"

export const CustomeHeader = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId)
        element?.scrollIntoView({ behavior: 'smooth' })
        setIsMenuOpen(false)
    }

    return (
        <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="shrink-0">
                        <span className="text-2xl font-bold bg-linear-to-r from-accent to-purple-600 bg-clip-text text-transparent">
                            Portafolio
                        </span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-1">
                            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                                <button
                                    key={item}
                                    onClick={() => scrollToSection(item)}
                                    className="px-3 py-2 rounded-md text-sm font-medium capitalize hover:bg-accent/10 transition-colors"
                                >
                                    {item}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:flex items-center space-x-4 to-purple-600">
                        <Button size="sm" className="bg-accent hover:bg-accent/90 ">
                            {/* <Download className="w-4 h-4 mr-2" /> */}
                            Descargar CV
                        </Button>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md hover:bg-accent/10"
                        >
                            {isMenuOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden pb-3 space-y-1">
                        {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
                            <button
                                key={item}
                                onClick={() => scrollToSection(item)}
                                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium hover:bg-accent/10 capitalize"
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    )
}
