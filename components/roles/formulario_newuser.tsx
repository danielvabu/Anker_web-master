"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { UserPlus, Eye, EyeOff } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface Role {
  id: number
  name: string
}

interface CreateUserDialogProps {
  roles: Role[]
  onUserCreated: (userName: string) => void
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CreateUserDialog({ roles, onUserCreated, open, onOpenChange }: CreateUserDialogProps) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    country: "",
    odoo_name: "",
    gama_name: "",
    gama_code: "",
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [openSelect, setOpenSelect] = useState<string | null>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [passwordErrors, setPasswordErrors] = useState<string[]>([])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    
    // Validar código de Gama - solo números y máximo 7 dígitos
    if (name === 'gama_code') {
      const numericValue = value.replace(/\D/g, '') // Solo números
      if (numericValue.length <= 7) {
        setForm({ ...form, [name]: numericValue })
      }
      return
    }
    
    setForm({ ...form, [name]: value })
    
    // Validar contraseña en tiempo real si es el campo de contraseña
    if (name === 'password') {
      validatePassword(value)
    }
  }

  const validatePassword = (password: string) => {
    const errors: string[] = []
    
    if (password.length < 8) {
      errors.push("Al menos 8 caracteres")
    }
    if (!/[a-z]/.test(password)) {
      errors.push("Una letra minúscula")
    }
    if (!/[A-Z]/.test(password)) {
      errors.push("Una letra mayúscula")
    }
    if (!/\d/.test(password)) {
      errors.push("Un número")
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      errors.push("Un carácter especial")
    }
    
    setPasswordErrors(errors)
  }

  const handleRoleChange = (roleId: string) => {
    setForm({ ...form, role: roleId })
    setOpenSelect(null)
  }

  const handleCountryChange = (country: string) => {
    setForm({ ...form, country })
    setOpenSelect(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validar contraseña antes de enviar
    if (passwordErrors.length > 0) {
      setError("La contraseña no cumple con los requisitos de seguridad")
      return
    }
    
    // Verificar si el rol seleccionado es "Cliente" (asumiendo que el rol Cliente tiene el nombre "Cliente")
    const selectedRole = roles.find(role => role.id === parseInt(form.role))
    const isClientRole = selectedRole?.name.toLowerCase() === 'cliente'
    
    // Validaciones adicionales para rol Cliente
    if (isClientRole) {
      if (!form.odoo_name.trim()) {
        setError("El campo Odoo es obligatorio para el rol Cliente")
        return
      }
      if (!form.gama_name.trim()) {
        setError("El campo Nombre de Gama es obligatorio para el rol Cliente")
        return
      }
      if (!form.gama_code.trim()) {
        setError("El campo Código de Gama es obligatorio para el rol Cliente")
        return
      }
      if (form.gama_code.length !== 7) {
        setError("El código de Gama debe tener exactamente 7 números")
        return
      }
    }
    
    setLoading(true)
    setError(null)
    setSuccess(false)
    try {
      const response = await fetch("/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          role_id: form.role,
          country: form.country,
          odoo_name: form.odoo_name,
          gama_name: form.gama_name,
          gama_code: form.gama_code,
        }),
      })
      const result = await response.json()
      if (result.success) {
        const userName = form.name
        setForm({
          name: "",
          email: "",
          password: "",
          role: "",
          country: "",
          odoo_name: "",
          gama_name: "",
          gama_code: "",
        })
        setSuccess(true)
        onUserCreated(userName)
      } else {
        setError(result.error || "Error al crear el usuario")
      }
    } catch {
      setError("Error al conectar con el servidor")
    }
    setLoading(false)
  }

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      setSuccess(false)
      setError(null)
      setPasswordErrors([])
    }
    onOpenChange(isOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
          <UserPlus className="h-4 w-4 mr-2" />
          Agregar Usuario
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-montserrat">
            <UserPlus className="h-5 w-5" />
            Crear Nuevo Usuario
          </DialogTitle>
        </DialogHeader>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre Completo</Label>
              <Input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                placeholder="Ej: Juan Pérez"
                className="focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Rol</Label>
              <Select 
                onValueChange={handleRoleChange} 
                value={form.role} 
                required
                open={openSelect === "role"}
                onOpenChange={(open) => setOpenSelect(open ? "role" : null)}
              >
                <SelectTrigger id="role" className="focus:ring-2 focus:ring-blue-500">
                  <SelectValue placeholder="Seleccione un rol" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map(role => (
                    <SelectItem key={role.id} value={String(role.id)} className="cursor-pointer">
                      {role.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="country">País</Label>
            <Select 
              onValueChange={handleCountryChange} 
              value={form.country}
              open={openSelect === "country"}
              onOpenChange={(open) => setOpenSelect(open ? "country" : null)}
            >
              <SelectTrigger id="country" className="focus:ring-2 focus:ring-blue-500">
                <SelectValue placeholder="Seleccione un país" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value=" " className="cursor-pointer">Ninguno</SelectItem>
                <SelectItem value="Colombia" className="cursor-pointer">Colombia</SelectItem>
                <SelectItem value="Panama" className="cursor-pointer">Panamá</SelectItem>
                <SelectItem value="Costa Rica" className="cursor-pointer">Costa Rica</SelectItem>
                <SelectItem value="Guatemala" className="cursor-pointer">Guatemala</SelectItem>
                <SelectItem value="Mexico" className="cursor-pointer">México</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Correo Electrónico</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="usuario@ejemplo.com"
              className="focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                required
                placeholder="********"
                className={`focus:ring-2 focus:ring-blue-500 pr-10 ${
                  passwordErrors.length > 0 
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
                    : form.password.length > 0 && passwordErrors.length === 0
                    ? 'border-green-500 focus:border-green-500 focus:ring-green-500'
                    : ''
                }`}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-gray-500" />
                ) : (
                  <Eye className="h-4 w-4 text-gray-500" />
                )}
              </Button>
            </div>
            {form.password.length > 0 && (
              <div className="space-y-1">
                <p className="text-sm font-medium text-gray-700">Requisitos de contraseña:</p>
                <ul className="text-xs space-y-1">
                  <li className={`flex items-center gap-1 ${
                    form.password.length >= 8 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <span>{form.password.length >= 8 ? '✓' : '✗'}</span>
                    Al menos 8 caracteres
                  </li>
                  <li className={`flex items-center gap-1 ${
                    /[a-z]/.test(form.password) ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <span>{/[a-z]/.test(form.password) ? '✓' : '✗'}</span>
                    Una letra minúscula
                  </li>
                  <li className={`flex items-center gap-1 ${
                    /[A-Z]/.test(form.password) ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <span>{/[A-Z]/.test(form.password) ? '✓' : '✗'}</span>
                    Una letra mayúscula
                  </li>
                  <li className={`flex items-center gap-1 ${
                    /\d/.test(form.password) ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <span>{/\d/.test(form.password) ? '✓' : '✗'}</span>
                    Un número
                  </li>
                  <li className={`flex items-center gap-1 ${
                    /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(form.password) ? 'text-green-600' : 'text-red-600'
                  }`}>
                    <span>{/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(form.password) ? '✓' : '✗'}</span>
                    Un carácter especial
                  </li>
                </ul>
              </div>
            )}
          </div>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="odoo">
              <AccordionTrigger>
                Odoo {(() => {
                  const selectedRole = roles.find(role => role.id === parseInt(form.role))
                  const isClientRole = selectedRole?.name.toLowerCase() === 'cliente'
                  return isClientRole ? <span className="text-red-500 ml-1">*</span> : null
                })()}
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2">
                  <Label htmlFor="odoo_name">
                    Nombre 
                    {(() => {
                      const selectedRole = roles.find(role => role.id === parseInt(form.role))
                      const isClientRole = selectedRole?.name.toLowerCase() === 'cliente'
                      return isClientRole ? <span className="text-red-500 ml-1">*</span> : null
                    })()}
                  </Label>
                  <Input
                    id="odoo_name"
                    name="odoo_name"
                    value={form.odoo_name}
                    onChange={handleChange}
                    placeholder="Nombre en Odoo"
                    className="focus:ring-2 focus:ring-blue-500"
                    required={(() => {
                      const selectedRole = roles.find(role => role.id === parseInt(form.role))
                      return selectedRole?.name.toLowerCase() === 'cliente'
                    })()}
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="gama">
              <AccordionTrigger>
                Gama {(() => {
                  const selectedRole = roles.find(role => role.id === parseInt(form.role))
                  const isClientRole = selectedRole?.name.toLowerCase() === 'cliente'
                  return isClientRole ? <span className="text-red-500 ml-1">*</span> : null
                })()}
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="gama_name">
                      Nombre 
                      {(() => {
                        const selectedRole = roles.find(role => role.id === parseInt(form.role))
                        const isClientRole = selectedRole?.name.toLowerCase() === 'cliente'
                        return isClientRole ? <span className="text-red-500 ml-1">*</span> : null
                      })()}
                    </Label>
                    <Input
                      id="gama_name"
                      name="gama_name"
                      value={form.gama_name}
                      onChange={handleChange}
                      placeholder="Nombre en Gama"
                      className="focus:ring-2 focus:ring-blue-500"
                      required={(() => {
                        const selectedRole = roles.find(role => role.id === parseInt(form.role))
                        return selectedRole?.name.toLowerCase() === 'cliente'
                      })()}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gama_code">
                      Código 
                      {(() => {
                        const selectedRole = roles.find(role => role.id === parseInt(form.role))
                        const isClientRole = selectedRole?.name.toLowerCase() === 'cliente'
                        return isClientRole ? <span className="text-red-500 ml-1">*</span> : null
                      })()}
                      <span className="text-xs text-gray-500 block font-normal">
                        (Solo números, máximo 7 dígitos)
                      </span>
                    </Label>
                    <Input
                      id="gama_code"
                      name="gama_code"
                      value={form.gama_code}
                      onChange={handleChange}
                      placeholder="1234567"
                      className="focus:ring-2 focus:ring-blue-500"
                      pattern="[0-9]{1,7}"
                      maxLength={7}
                      required={(() => {
                        const selectedRole = roles.find(role => role.id === parseInt(form.role))
                        return selectedRole?.name.toLowerCase() === 'cliente'
                      })()}
                    />
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700" disabled={loading}>
            {loading ? "Creando Usuario..." : "Crear Usuario"}
          </Button>
          {success && (
            <div className="text-green-600 text-sm text-center bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
              ✅ Usuario creado correctamente
            </div>
          )}
          {error && (
            <div className="text-red-600 text-sm text-center bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
              ❌ {error}
            </div>
          )}
        </form>
      </DialogContent>
    </Dialog>
  )
}
