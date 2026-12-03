
import { useState, useEffect } from "react"

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"

import { Switch } from "@/components/ui/switch"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

function Navbar() {

  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode)
  }, [darkMode])

  return (
    <nav
      className="navbar flex items-center justify-between px-8 py-4 border-b transition-all duration-300"
     style={{
  background: darkMode
    ? "linear-gradient(295deg, #001F1D 0%, #004B40 35%, #008F75 68%, #52B788 100%)"
    : "linear-gradient(115deg,  #52B788 0%, #008F75 35%, #004B40 68%,#001F1D 100%,)"
}}
    >

      <h1 className="text-2xl font-bold">
        crack<span className="text-green-500">piece</span>
      </h1>

      <div className="flex items-center gap-6">
        <NavigationMenu>
          <NavigationMenuList>

            <NavigationMenuItem>
              <NavigationMenuLink
                href="#home"
                className={darkMode ? "text-white" : "text-gray-900"}
              >
                Home
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                href="#about"
                className={darkMode ? "text-white" : "text-gray-900"}
              >
                About
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                href="#services"
                className={darkMode ? "text-white" : "text-gray-900"}
              >
                Services
              </NavigationMenuLink>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuLink
                href="#contact"
                className={darkMode ? "text-white" : "text-gray-900"}
              >
                Contact
              </NavigationMenuLink>
            </NavigationMenuItem>

          </NavigationMenuList>
        </NavigationMenu>
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="airplane-mode"
          checked={darkMode}
          onCheckedChange={setDarkMode}
        />
      </div>

      <Tooltip>
        <TooltipTrigger>
          Log in
        </TooltipTrigger>

        <TooltipContent>
          Join with us
        </TooltipContent>
      </Tooltip>

    </nav>
  )
}

export default Navbar
