import { MessagesSquare, CirclePlus, Star, Cog } from "lucide-react";

import { NavMain } from "@/components/nav-main";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  SidebarTrigger,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
const data = {
  navMain: [
    {
      title: "new chat",
      url: "#",
      icon: CirclePlus,
      isActive: true,
    },
    {
      title: "chat history",
      url: "#",
      icon: MessagesSquare,
    },
    {
      title: "saved products",
      url: "#",
      icon: Star,
    },
  ],
};

export function AppSidebar({ ...props }) {
  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader>
        <SidebarMenuItem>
          <SidebarMenuButton tooltip="sidebar">
            <SidebarTrigger className="-ml-1.5" />
            <span className="font-bold leading-0">tAI</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <Cog />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
