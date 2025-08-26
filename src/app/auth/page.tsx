
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AuthForm from '@/components/auth/auth-form';

export default function AuthPage() {
    return (
        <div className="flex flex-col min-h-screen bg-background">
            <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur-sm">
                <div className="container flex h-16 items-center space-x-4">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="/">
                            <ArrowLeft className="h-5 w-5" />
                            <span className="sr-only">Back to Home</span>
                        </Link>
                    </Button>
                    <h1 className="text-2xl font-headline font-bold text-foreground">
                        Authentication
                    </h1>
                </div>
            </header>
            <main className="flex-1 flex items-center justify-center p-4">
               <AuthForm />
            </main>
        </div>
    );
}
