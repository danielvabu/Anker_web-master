import type React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
//111111

export function LoginForm({ className }: { className?: string }) {
  return (
    <form
      className={cn("flex flex-col gap-6", className)}
      action="/api/signin"
      method="post"
    >
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Acceda a su cuenta</h1>
        <p className="text-balance text-sm text-muted-foreground">
          Introduzca su dirección de correo
        </p>
      </div>
      <div className="grid gap-6">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="m@anker.com" required />
        </div>
        <div className="grid gap-2">
          <div className="flex items-center">
            <Label htmlFor="password">Contraseña</Label>
            <Link href="/reset" className="ml-auto text-sm underline-offset-4 hover:underline">
              ¿Olvidó su contraseña?
            </Link>
          </div>
          <Input id="password" name="password" type="password" required />
        </div>
        <Button type="submit" className="w-full">
          Login
        </Button>
      </div>
      <div className="text-center text-sm">
        Todavía no tienes cuenta?{" "}
        <Link href="/" className="underline underline-offset-4">
          Regístrate
        </Link>
      </div>
    </form>
  );
}