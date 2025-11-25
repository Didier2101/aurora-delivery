import OwnerLayout from "@/src/components/dueno/OwnerLayout";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Aurora Delivery | Panel del Dueño",
    description: "Panel de administración para dueños de restaurantes en Aurora Delivery",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <OwnerLayout>
            {children}
        </OwnerLayout>
    );
}