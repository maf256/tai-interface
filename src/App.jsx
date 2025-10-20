import { ThemeProvider } from "@/components/theme-provider";
import { ModeToggle } from "./components/mode-toggle";

import { AppSidebar } from "./components/sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Promptbox } from "./components/promptbox";
const isNew = true;

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center px-10 justify-between gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
            <h2 className="">chat name miyad inja</h2>
            <ModeToggle />
          </header>
          <div className="flex flex-1 flex-col gap-4 p-4 pt-0 items-center justify-center">
            <h2 className="scroll-m-20 b pb-2 text-3xl font-semibold tracking-tight first:mt-0 text-primary">
              What are you looking for?
            </h2>
            <Promptbox newChat={isNew} />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ThemeProvider>
  );
}
export default App;
