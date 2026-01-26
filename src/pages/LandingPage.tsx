import { Link } from "react-router-dom";
import { Cloud, Shield, Share2, Zap } from "lucide-react";

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
            <header className="border-b px-6 py-4 flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-50">
                <div className="flex items-center gap-2 font-bold text-xl">
                    <Cloud className="w-6 h-6 text-primary" />
                    <span>CloudDrive</span>
                </div>
                <nav className="flex items-center gap-4">
                    <Link to="/login" className="text-sm font-medium hover:text-primary transition-colors">
                        Login
                    </Link>
                    <Link
                        to="/signup"
                        className="text-sm font-medium bg-primary text-primary-foreground px-4 py-2 rounded-full hover:bg-primary/90 transition-colors"
                    >
                        Get Started
                    </Link>
                </nav>
            </header>

            <main className="flex-1">
                <section className="py-24 px-6 text-center max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent pb-2">
                        Store everything. <br /> Share anything.
                    </h1>
                    <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                        The secure, intelligent home for all your files. Access them from anywhere, share with anyone, and collaborate in real-time.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            to="/signup"
                            className="w-full sm:w-auto px-8 py-3.5 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/90 transition-all hover:scale-105 shadow-lg shadow-primary/25"
                        >
                            Start for free
                        </Link>
                        <Link
                            to="/login"
                            className="w-full sm:w-auto px-8 py-3.5 bg-secondary text-secondary-foreground font-semibold rounded-full hover:bg-secondary/80 transition-all hover:scale-105"
                        >
                            Sign in
                        </Link>
                    </div>
                </section>

                <section className="py-20 px-6 bg-secondary/30">
                    <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon={<Shield className="w-8 h-8 text-blue-500" />}
                            title="Secure by Default"
                            description="Your files are encrypted at rest and in transit. We prioritize your privacy above all else."
                        />
                        <FeatureCard
                            icon={<Zap className="w-8 h-8 text-yellow-500" />}
                            title="Lightning Fast"
                            description="Upload and download files at blazing speeds. Optimized for performance across the globe."
                        />
                        <FeatureCard
                            icon={<Share2 className="w-8 h-8 text-green-500" />}
                            title="Easy Sharing"
                            description="Share files and folders with a single link. Control access permissions with granular precision."
                        />
                    </div>
                </section>
            </main>

            <footer className="py-8 px-6 text-center text-sm text-muted-foreground border-t">
                <p>&copy; {new Date().getFullYear()} CloudDrive Inc. All rights reserved.</p>
            </footer>
        </div>
    );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
    return (
        <div className="p-6 rounded-2xl bg-card border shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-lg bg-background flex items-center justify-center mb-4 shadow-sm border">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">
                {description}
            </p>
        </div>
    )
}
