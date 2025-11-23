import { RouterProvider } from "react-router"
import { appRouter } from "./app.router"

export const PortfolioApp = () => {
    return <RouterProvider router={appRouter} />;

}
