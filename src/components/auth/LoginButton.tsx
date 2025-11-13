"use client";

import { useApp } from "@/providers/AppProvider";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LayoutDashboard, LogIn, LogOut } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const GoogleIcon = () => (
    <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
      <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 61.9l-76.2 64.5C307.2 97.4 279.1 84 248 84c-83.8 0-152.3 68.5-152.3 152S164.2 416 248 416c97.2 0 130.2-72.2 133.7-109.6H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.8z"></path>
    </svg>
);

export default function LoginButton() {
  const { user, setUser, loading } = useApp();
  const userAvatar = PlaceHolderImages.find(img => img.id === 'user-avatar');

  const handleLogin = () => {
    // Mock login
    setUser({
      uid: "12345",
      displayName: "Maya User",
      email: "maya.user@example.com",
      photoURL: userAvatar?.imageUrl ?? "",
    });
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (loading) {
    return <Button variant="ghost" className="w-28 h-10 animate-pulse bg-muted"></Button>;
  }

  if (user) {
    return (
      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full">
              <Avatar className="h-10 w-10 border-2 border-primary">
                <AvatarImage src={user.photoURL ?? undefined} alt={user.displayName ?? "user"} />
                <AvatarFallback>{user.displayName?.charAt(0) ?? 'U'}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">{user.displayName}</p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user.email}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/admin">
                <LayoutDashboard className="mr-2 h-4 w-4" />
                <span>Admin Panel</span>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-end">
         <Button onClick={handleLogin} variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
            <GoogleIcon />
            Login with Google
        </Button>
        <p className="text-xs text-muted-foreground mt-1">Trusted by Google</p>
    </div>
  );
}
