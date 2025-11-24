import { CustomeHeader } from "@/components/layout/CustomeHeader"
import { Outlet } from "react-router"
import { CustomFooter } from '../../components/layout/CustomFooter';

export const PortfolioLayout = () => {
    const name: string = "Marlon Negrete";
    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Navigation */}
            <CustomeHeader />
            <Outlet />
            {/* Footer */}
            <CustomFooter name={name} />
        </div>
    )
}
