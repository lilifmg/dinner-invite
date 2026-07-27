import type { ReactNode } from "react";

type Props = {
    children: ReactNode;
    className?: string;
};

export default function PageContainer({
    children,
    className = "",
}: Props) {
    return (
        <div
            className="min-h-screen bg-cover bg-center bg-fixed"
            style={{
                backgroundImage: "url('/images/background.jpg')",
            }}
        >
            <div className="min-h-screen bg-white/35 backdrop-blur-[2px]">
                <main
                    className={`mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-6 py-10 ${className}`}
                >
                    {children}
                </main>
            </div>
        </div>
    );
}