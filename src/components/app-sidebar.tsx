import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { MonitorIcon, ApertureIcon, PackagePlusIcon, LineChartIcon, ClipboardListIcon } from "lucide-react"

let menuItems = [
    {
        title: "POS",
        href: "/pos",
        icon: MonitorIcon,
    },
    {
        title: "Print Studio",
        href: "/studio",
        icon: ApertureIcon,
    },
    {
        title: "Job Orders",
        href: "/job-orders",
        icon: PackagePlusIcon,
    },
    {
        title: "Stocks",
        href: "/stocks",
        icon: ClipboardListIcon,
    },
    {
        title: "Reports",
        href: "/reports",
        icon: LineChartIcon,
    }
]
export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:p-1.5!"
            >
              <a href="#">
                <span className="text-base font-semibold">printstack.</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
            <SidebarMenu>
                {menuItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton render={<a href={item.href} />}>
                            <item.icon />
                            <span>{item.title}</span>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}