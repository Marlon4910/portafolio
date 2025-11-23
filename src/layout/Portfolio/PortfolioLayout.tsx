import { CustomeHeader } from "@/components/layout/CustomeHeader"
import { Outlet } from "react-router"

export const PortfolioLayout = () => {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <CustomeHeader />
            <Outlet />
        </div>
    )
}
