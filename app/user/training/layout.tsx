import { DashboardLayoutProps } from "@/entities/user/types"

export default async function DashboardLayout({ children }: DashboardLayoutProps) {

    return (
        <div className="flex min-h-100vh bg-gray-100 box-border">
            <BusinessSidebar />

            <main className="flex-1">{children}</main>
        </div>
    )
}