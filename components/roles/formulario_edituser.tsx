"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { UserPen, Eye, EyeOff } from "lucide-react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface Role {
  id: number
  name: string
}

interface User {
  id: string
  name: string
  email: string
  permissions: Record<string, boolean>
  role?: string
  role_id?: number
  avatar?: string
  country?: string
  odoo_name?: string
  gama_name?: string
  gama_code?: string
}

interface EditUserDialogProps {
  roles: Role[]
  user: User | null
  onUserUpdated: (userName: string) => void
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function EditUserDialog({ roles, user, onUserUpdated, open, onOpenChange }: EditUserDialogProps) {
  const [form, setForm] = useState({
    id: "",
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

  // Cargar datos del usuario cuando se abra el diálogo
  useEffect(() => {
    if (user && open) {
      setForm({
        id: user.id || "",
        name: user.name || "",
        email: user.email || "",
        password: "", // No cargar la contraseña por seguridad
        role: user.role_id ? String(user.role_id) : "",
        country: user.country || "",
        odoo_name: user.odoo_name || "",
        gama_name: user.gama_name || "",
        gama_code: user.gama_code || "",
      })
    }
  }, [user, open])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
    
    // Validar contraseña en tiempo real si es el campo de contraseña
    if (name === 'password') {
      validatePassword(value)
    }
  }

  const validatePassword = (password: string) => {
    const errors: string[] = []
    
    // Solo validar si hay contenido en el campo (ya que es opcional en edición)
    if (password.length > 0) {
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
    if (!user) return
    
    // Validar contraseña si se proporcionó una nueva
    if (form.password.trim() && passwordErrors.length > 0) {
      setError("La contraseña no cumple con los requisitos de seguridad")
      return
    }
    
    setLoading(true)
    setError(null)
    setSuccess(false)
    
    try {
      const updateData: {
        id: string
        name: string
        email: string
        role_id: string
        country: string
        odoo_name: string
        gama_name: string
        gama_code: string
        password?: string
      } = {
        id: user.id,
        name: form.name,
        email: form.email,
        role_id: form.role,
        country: form.country,
        odoo_name: form.odoo_name,
        gama_name: form.gama_name,
        gama_code: form.gama_code,
      }

      // Solo incluir la contraseña si se proporcionó una nueva
      if (form.password.trim()) {
        updateData.password = form.password
      }

      const response = await fetch(`/api/users/`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateData),
      })
      
      const result = await response.json()
      
      if (result.success) {
        const userName = form.name
        setSuccess(true)
        onUserUpdated(userName)
        // Cerrar el diálogo después de un delay
        setTimeout(() => {
          onOpenChange(false)
        }, 1500)
      } else {
        setError(result.error || "Error al actualizar el usuario")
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
      setForm({
        id: "",
        name: "",
        email: "",
        password: "",
        role: "",
        country: "",
        odoo_name: "",
        gama_name: "",
        gama_code: "",
      })
    }
    onOpenChange(isOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 font-montserrat">
            <UserPen className="h-5 w-5" />
            Editar Usuario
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
              readOnly
              placeholder="usuario@ejemplo.com"
              className="focus:ring-2 focus:ring-blue-500 bg-gray-50 dark:bg-gray-800 cursor-not-allowed"
            />
            <p className="text-sm text-gray-500">
              El correo electrónico no se puede modificar después de la creación
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Nueva Contraseña (opcional)</Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={handleChange}
                placeholder="Dejar en blanco para mantener la actual"
                className={`focus:ring-2 focus:ring-blue-500 pr-10 ${
                  form.password.length > 0 && passwordErrors.length > 0 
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
            <p className="text-sm text-gray-500">
              Solo completa este campo si deseas cambiar la contraseña
            </p>
          </div>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="odoo">
              <AccordionTrigger>Odoo</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2">
                  <Label htmlFor="odoo_name">Nombre</Label>
                  <Input
                    id="odoo_name"
                    name="odoo_name"
                    value={form.odoo_name}
                    onChange={handleChange}
                    placeholder="Nombre en Odoo"
                    className="focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="gama">
              <AccordionTrigger>Gama</AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="gama_name">Nombre</Label>
                    <Input
                      id="gama_name"
                      name="gama_name"
                      value={form.gama_name}
                      onChange={handleChange}
                      placeholder="Nombre en Gama"
                      className="focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gama_code">Código</Label>
                    <Input
                      id="gama_code"
                      name="gama_code"
                      value={form.gama_code}
                      onChange={handleChange}
                      placeholder="Código en Gama"
                      className="focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <div className="flex gap-4">
            <Button 
              type="button" 
              variant="outline" 
              className="flex-1"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button 
              type="submit" 
              className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700" 
              disabled={loading}
            >
              {loading ? "Actualizando..." : "Actualizar Usuario"}
            </Button>
          </div>
          {success && (
            <div className="text-green-600 text-sm text-center bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
              ✅ Usuario actualizado correctamente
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
