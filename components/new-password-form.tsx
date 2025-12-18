"use client"

import { useState } from "react"
import type React from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { EyeIcon, EyeOffIcon } from "lucide-react"
import {resetPasswordAction} from "@/app/actions/auth";
// Removed Alert import that was causing the error

export function NewPasswordForm({ className, ...props }: React.ComponentPropsWithoutRef<"form">) {
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  // const [error, setError] = useState("")


  // Password strength calculation
  const getPasswordStrength = (password: string) => {
    if (!password) return 0
    let strength = 0
    if (password.length > 7) strength += 1
    if (/[A-Z]/.test(password)) strength += 1
    if (/[0-9]/.test(password)) strength += 1
    if (/[^A-Za-z0-9]/.test(password)) strength += 1
    return strength
  }
  
  const passwordStrength = getPasswordStrength(password)
  const strengthLabels = ["Muy débil", "Débil", "Media", "Fuerte", "Muy fuerte"]
  const strengthColors = ["bg-red-500", "bg-orange-500", "bg-yellow-500", "bg-green-500", "bg-emerald-500"]

  return (
    <form className={cn("flex flex-col gap-6", className)} {...props} >
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-2xl font-bold">Establecer nueva contraseña</h1>
        <p className="text-balance text-sm text-muted-foreground">
          Introduce tu nueva contraseña y confírmala a continuación.
        </p>
      </div>
      <div className="grid gap-6">
        {/*{error && (*/}
        {/*  <div className="p-3 text-sm border border-red-200 bg-red-50 text-red-600 rounded-md">*/}
        {/*    {error}*/}
        {/*  </div>*/}
        {/*)}*/}
        <div className="grid gap-2">
          <Label htmlFor="new-password">Nueva contraseña</Label>
          <div className="relative">
            <Input 
              id="new-password"
              name="password"
              type={showPassword ? "text" : "password"} 
              placeholder="********" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="pr-10"
              minLength={8}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOffIcon className="h-4 w-4" />
              ) : (
                <EyeIcon className="h-4 w-4" />
              )}
              <span className="sr-only">
                {showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              </span>
            </Button>
          </div>
          {password && (
            <div className="mt-2">
              <div className="mb-1 text-xs">Seguridad: {strengthLabels[passwordStrength]}</div>
              <div className="h-1.5 w-full rounded-full bg-gray-200">
                <div 
                  className={`h-full rounded-full ${strengthColors[passwordStrength]}`} 
                  style={{ width: `${(passwordStrength + 1) * 20}%` }}
                />
              </div>
              <ul className="mt-2 text-xs text-muted-foreground">
                <li className={password.length >= 8 ? "text-green-500" : ""}>• Mínimo 8 caracteres</li>
                <li className={/[A-Z]/.test(password) ? "text-green-500" : ""}>• Al menos una mayúscula</li>
                <li className={/[0-9]/.test(password) ? "text-green-500" : ""}>• Al menos un número</li>
                <li className={/[^A-Za-z0-9]/.test(password) ? "text-green-500" : ""}>• Al menos un carácter especial</li>
              </ul>
            </div>
          )}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="confirm-password">Confirmar contraseña</Label>
          <div className="relative">
            <Input 
              id="confirm-password"
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"} 
              placeholder="********" 
              required 
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="pr-10"
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? (
                <EyeOffIcon className="h-4 w-4" />
              ) : (
                <EyeIcon className="h-4 w-4" />
              )}
              <span className="sr-only">
                {showConfirmPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              </span>
            </Button>
          </div>
          {password && confirmPassword && (
            <p className={`text-xs ${password === confirmPassword ? "text-green-500" : "text-red-500"}`}>
              {password === confirmPassword ? "Las contraseñas coinciden" : "Las contraseñas no coinciden"}
            </p>
          )}
        </div>
        <Button type="submit" className="w-full" formAction={resetPasswordAction}>
          Establecer contraseña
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
