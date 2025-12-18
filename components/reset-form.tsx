import type React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {forgotPasswordAction} from "@/app/actions/auth";

export function ResetForm({ className, ...props }: React.ComponentPropsWithoutRef<"form">) {
  return (
    <form className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Recuperar contraseña</h1>
        <p className="text-balance text-sm text-muted-foreground">
          Introduzca su correo para restablecer su contraseña
        </p>
      </div>
      <div className="grid gap-6">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="m@anker.com" required />
        </div>
        <Button type="submit" className="w-full" formAction={forgotPasswordAction}>
          Enviar instrucciones
        </Button>
      </div>
      <div className="text-center text-sm">
        <Link href="/" className="underline underline-offset-4">
          Volver al inicio
        </Link>
      </div>
    </form>
  )
}
