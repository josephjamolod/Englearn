"use client";

import { usePathname } from "next/navigation";
import { Button } from "../ui/button";
import Link from "next/link";
import Menu from "./_components/Menu";

export default function NavBar() {
  const path = usePathname();

  return (
    <div className="bg-primary  flex justify-between items-center p-4 shadow-lg max-w-[800px] w-full ">
      <div className="flex gap-x-2">
        <Button variant={path === "/main" ? "outline" : "default"} asChild>
          <Link href={"/main"}>Main</Link>
        </Button>
        {/* <Button variant={path === "/server" ? "outline" : "default"} asChild>
          <Link href={"/server"}>Server</Link>
        </Button> 
        <Button variant={path === "/client" ? "outline" : "default"} asChild>
          <Link href={"/client"}>Client</Link>
        </Button>
        <Button variant={path === "/admin" ? "outline" : "default"} asChild>
          <Link href={"/admin"}>Admin</Link>
        </Button>
        <Button variant={path === "/settings" ? "outline" : "default"} asChild>
          <Link href={"/settings"}>Settings</Link>
        </Button> */}
      </div>
      <Menu />
    </div>
  );
}
