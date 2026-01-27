import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import Dashboard from "@/pages/Dashboard";
import LandingPage from "@/pages/LandingPage";
import LoginPage from "@/pages/LoginPage";
import SignupPage from "@/pages/SignupPage";
import NotFound from "@/pages/NotFound";
import { ThemeProvider } from "./components/theme-provider";

const queryClient = new QueryClient();

function AppRoutes() {
    const { user, isLoading } = useAuth();

    if (isLoading) return null;

    return (
        <Routes>
            <Route
                path="/"
                element={
                    user ? (
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    ) : (
                        <LandingPage />
                    )
                }
            />
            <Route
                path="/login"
                element={
                    user ? <Navigate to="/dashboard" replace /> : <LoginPage />
                }
            />
            <Route
                path="/signup"
                element={
                    user ? <Navigate to="/dashboard" replace /> : <SignupPage />
                }
            />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}

export default function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider
                defaultTheme="dark"
                storageKey="vite-ui-theme"
                attribute="class"
            >
                <AuthProvider>
                    <TooltipProvider>
                        <Toaster />
                        <Sonner />
                        <BrowserRouter>
                            <AppRoutes />
                        </BrowserRouter>
                    </TooltipProvider>
                </AuthProvider>
            </ThemeProvider>
        </QueryClientProvider>
    );
}
