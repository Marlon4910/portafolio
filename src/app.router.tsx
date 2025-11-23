import { lazy } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import { HomePage } from "./pages/Home/HomePage";
import { ContactPage } from "./pages/contact/ContactPage";
import { SkillPage } from "./pages/skill/SkillPage";
import { PortfolioLayout } from "./layout/Portfolio/PortfolioLayout";

const AboutPage = lazy(() => import('./pages/about/AboutPage'))
const ProjectsPage = lazy(() => import('./pages/Projects/ProjectsPage'));


export const appRouter = createBrowserRouter([
    {
        //Main routes
        path: '/',
        element: <PortfolioLayout />,
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: 'project/:id',
                element: <ProjectsPage />,
            },
            {
                path: 'contact',
                element: <ContactPage />,
            },
            {
                path: 'skills',
                element: <SkillPage />,
            },
            {
                path: 'about',
                element: <AboutPage />,
            },
        ]
    },
    {
        path: '*',
        element: <Navigate to="/" />,
    },
]);