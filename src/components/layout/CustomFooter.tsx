
interface Props {
    name: string;
}
export const CustomFooter = ({ name }: Props) => {
    return (
        <footer className="bg-background border-t border-border py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <p className="text-muted-foreground">
                    © 2025 {name}. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    )
}
