"use client";

import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import {
  NavigationMenuItem,
  NavigationMenuLink,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/components/AuthProvider";
import { useRouter } from "next/navigation";

export function AuthButtons() {
  const supabase = createClient();
  const { user, isLoading } = useAuth();
  const router = useRouter();

  if (isLoading) {
    return <div className="w-20 h-8" />;
  }

  return (
    <>
      <NavigationMenuItem>
        <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
          <Link href="/login">Login</Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
      <NavigationMenuItem>
        <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
          <Link href="/signup">Signup</Link>
        </NavigationMenuLink>
      </NavigationMenuItem>
    </>
  );
}
