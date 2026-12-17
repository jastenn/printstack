import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { Separator } from "@/components/ui/separator"
import { User } from "@/types/user"
import { AccountDropdown } from "./components/account-dropdown"



export default function Layout({ children, user }: { children: React.ReactNode, user: User }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <main className="p-4">
          <div className="flex w-full items-center gap-2 lg:gap-2 mb-2">
            <SidebarTrigger className="ml-1" />
            <Separator
              orientation="vertical"
              className="mx-2 data-[orientation=vertical]:h-6 my-auto"
            />
            <AccountDropdown user={user} />
          </div>
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}