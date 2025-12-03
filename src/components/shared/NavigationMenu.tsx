"use client";

import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

export const NavigationBar = () => {
  const router = useRouter();

  return (
    <div className="w-full border-b bg-white">
      <div className="container mx-auto flex items-center h-14">
        <div className="flex justify-between items-center w-full">
          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  className={navigationMenuTriggerStyle()}
                >
                  <Link href="/">Pasien Aktif</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink
                  asChild
                  className={navigationMenuTriggerStyle()}
                >
                  <Link href="/non-active">List Perawat</Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <Button
            className="bg-green-400 text-white hover:bg-green-800"
            onClick={() => router.push("/form-pasien")}
          >
            Formulir Pasien Masuk
          </Button>
        </div>
      </div>
    </div>
  );
};
