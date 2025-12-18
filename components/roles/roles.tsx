"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Users, Shield, Edit, Trash2, Mail, Search } from "lucide-react"
import { CreateUserDialog } from "./formulario_newuser"
import { EditUserDialog } from "./formulario_edituser"
import { DeleteUserDialog } from "./formulario_deleteuser"
import { useToast } from "../hooks/useToast"
import { ToastContainer } from "../ui/toast"

const PERMISSIONS = [
  { key: "analisis", label: "Análisis", color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300" },
  { key: "balance_general", label: "Balance General", color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300" },
  { key: "estado_de_resultados", label: "Estado de Resultados", color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300" },
  { key: "por_cobrar", label: "Por Cobrar", color: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300" },
  { key: "pagos_clientes", label: "Pagos Clientes", color: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300" },
  { key: "pagos_proveedores", label: "Pagos Proveedores", color: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300" },
  { key: "facturas", label: "Facturas", color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300" },
  { key: "miembros", label: "Miembros", color: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300" },
  { key: "leads", label: "Leads", color: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300" },
  { key: "cotizaciones", label: "Cotizaciones", color: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300" },
  { key: "formulario", label: "Formulario", color: "bg-violet-100 text-violet-800 dark:bg-violet-900 dark:text-violet-300" },
  { key: "visor_de_formularios", label: "Visor de Formularios", color: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300" },
  { key: "itinerarios_y_rates", label: "Itinerarios y Rates", color: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300" },
  { key: "live_track", label: "LiveTrack", color: "bg-lime-100 text-lime-800 dark:bg-lime-900 dark:text-lime-300" },
  { key: "bookings", label: "Bookings", color: "bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-300" },
  { key: "shipments", label: "Shipments", color: "bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-300" },
  { key: "permisos", label: "Permisos", color: "bg-slate-100 text-slate-800 dark:bg-slate-900 dark:text-slate-300" },
]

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

interface Role {
  id: number
  name: string
  description: string
}

interface ApiUser {
  user_id: number | string
  user_name?: string
  email: string
  role_name?: string
  role_id?: number
  country?: string
  odoo_name?: string
  gama_name?: string
  gama_code?: string
  sub_module_names?: string[]
}

export default function RolesPage() {
  const [users, setUsers] = useState<User[]>([])
  const [roles, setRoles] = useState<Role[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [open, setOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const { toasts, removeToast, success } = useToast()

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase()
  }

  const getPermissionCount = (permissions: Record<string, boolean>) => {
    return Object.values(permissions).filter(Boolean).length
  }

  // Función para filtrar usuarios basado en el término de búsqueda
  const filteredUsers = users.filter((user) => {
    const searchLower = searchTerm.toLowerCase()
    return (
      user.name.toLowerCase().includes(searchLower) ||
      user.email.toLowerCase().includes(searchLower) ||
      (user.role && user.role.toLowerCase().includes(searchLower)) ||
      (user.country && user.country.toLowerCase().includes(searchLower))
    )
  })

  const getUsers = async () => {
    const response = await fetch('/api/users')
    if (!response.ok) {
      throw new Error('Error al obtener los usuarios')
    }
    return await response.json()
  }

  const fetchRoles = async () => {
    try {
      const response = await fetch("/api/users/roles")
      const result = await response.json()
      if (result.success && Array.isArray(result.data)) {
        setRoles(result.data)
      }
    } catch (err) {
      console.error("Error fetching roles:", err)
    }
  }

  const fetchUsers = useCallback(async () => {
    if (roles.length === 0) return // Don't fetch users until roles are loaded

    try {
      const result = await getUsers()

      if (result.success && Array.isArray(result.data)) {
        const normalize = (str: string) =>
          str
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .replace(/\s+/g, "")

        const permissionMap = PERMISSIONS.reduce(
          (acc, perm) => {
            acc[normalize(perm.label)] = perm.key
            return acc
          },
          {} as Record<string, string>
        )

        const transformedUsers: User[] = result.data.map((apiUser: ApiUser) => {
          const permissions: Record<string, boolean> = {}
          if (apiUser.sub_module_names) {
            apiUser.sub_module_names.forEach((name: string) => {
              const key = permissionMap[normalize(name)]
              if (key) {
                permissions[key] = true
              }
            })
          }

          return {
            id: apiUser.user_id,
            name: apiUser.user_name || apiUser.email,
            email: apiUser.email,
            role: apiUser.role_name,
            role_id: apiUser.role_id,
            country: apiUser.country,
            odoo_name: apiUser.odoo_name,
            gama_name: apiUser.gama_name,
            gama_code: apiUser.gama_code,
            permissions: permissions,
          }
        })
        setUsers(transformedUsers)
      }
    } catch (err) {
      console.error("Error fetching users:", err)
    }
  }, [roles.length])

  useEffect(() => {
    fetchRoles()
  }, [])

  useEffect(() => {
    if (roles.length > 0) {
      fetchUsers()
    }
  }, [roles.length, fetchUsers])

  const handleEditUser = (user: User) => {
    setSelectedUser(user)
    setEditOpen(true)
  }

  const handleDeleteUser = (user: User) => {
    setSelectedUser(user)
    setDeleteOpen(true)
  }




  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 p-6 font-montserrat">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-xl">
              <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white font-montserrat">
                Gestión de Usuarios
              </h1>
              <p className="text-gray-600 dark:text-gray-400 font-montserrat">
                Administra usuarios y sus permisos en la plataforma
              </p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="border-0 shadow-sm bg-white/50 dark:bg-slate-800/50 backdrop-blur">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-montserrat">
                      {searchTerm ? "Usuarios Filtrados" : "Total Usuarios"}
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white font-montserrat">
                      {searchTerm ? `${filteredUsers.length} / ${users.length}` : users.length}
                    </p>
                  </div>
                  <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                    <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-sm bg-white/50 dark:bg-slate-800/50 backdrop-blur">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-montserrat">
                      Roles Activos
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white font-montserrat">
                      {new Set(users.map(u => u.role).filter(Boolean)).size}
                    </p>
                  </div>
                  <div className="p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                    <Shield className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm bg-white/50 dark:bg-slate-800/50 backdrop-blur">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 font-montserrat">
                      Permisos Totales
                    </p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white font-montserrat">
                      {PERMISSIONS.length}
                    </p>
                  </div>
                  <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                    <Shield className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-800/80 backdrop-blur">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-700 border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                <CardTitle className="text-xl text-gray-900 dark:text-white font-montserrat">
                  Lista de Usuarios
                </CardTitle>
              </div>
              <CreateUserDialog
                open={open}
                onOpenChange={setOpen}
                roles={roles}
                onUserCreated={(userName) => {
                  fetchUsers()
                  setOpen(false)
                  success(
                    "Usuario creado exitosamente",
                    `${userName} ha sido agregado al sistema correctamente.`
                  )
                }}
              />
            </div>
            
            {/* Buscador */}
            <div className="mt-4 space-y-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-gray-400" />
                </div>
                <Input
                  type="text"
                  placeholder="Buscar usuarios por nombre, email, rol o país..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-10 w-full bg-white dark:bg-slate-800 border-gray-200 dark:border-slate-600 focus:ring-2 focus:ring-blue-500"
                />
                {searchTerm && (
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="h-auto p-1 text-gray-400 hover:text-gray-600"
                      onClick={() => setSearchTerm("")}
                    >
                      ×
                    </Button>
                  </div>
                )}
              </div>
              {searchTerm && (
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                  <span>
                    {filteredUsers.length === 0 
                      ? "No se encontraron resultados" 
                      : `${filteredUsers.length} de ${users.length} usuarios`
                    }
                  </span>
                  {filteredUsers.length > 0 && (
                    <span className="text-blue-600 dark:text-blue-400">
                      Búsqueda: &ldquo;{searchTerm}&rdquo;
                    </span>
                  )}
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="border-b bg-gray-50/50 dark:bg-slate-800/50">
                  <TableHead className="font-semibold">Usuario</TableHead>
                  <TableHead className="font-semibold">Rol</TableHead>
                  <TableHead className="font-semibold">Permisos</TableHead>
                  <TableHead className="font-semibold text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-gray-500 dark:text-gray-400">
                      {searchTerm ? "No se encontraron usuarios que coincidan con la búsqueda" : "No hay usuarios registrados"}
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredUsers.map((user) => (
                    <TableRow key={user.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-800/50 transition-colors">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-10 w-10">
                            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-semibold">
                              {user.name ? getInitials(user.name) : user.name}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-gray-900 dark:text-white font-montserrat">{user.name}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1 font-montserrat">
                              <Mail className="h-3 w-3" />
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300 dark:border-blue-800 font-montserrat">
                          {user.role || "Sin rol"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {Object.entries(user.permissions)
                            .filter(([, value]) => value)
                            .slice(0, 3)
                            .map(([k]) => {
                              const permission = PERMISSIONS.find((p) => p.key === k)
                              return (
                                <Badge
                                  key={k}
                                  className={`text-xs font-montserrat ${permission?.color || 'bg-gray-100 text-gray-800'}`}
                                >
                                  {permission?.label || k}
                                </Badge>
                              )
                            })}
                          {getPermissionCount(user.permissions) > 3 && (
                            <Badge variant="secondary" className="text-xs font-montserrat">
                              +{getPermissionCount(user.permissions) - 3} más
                            </Badge>
                          )}
                          {getPermissionCount(user.permissions) === 0 && (
                            <span className="text-xs text-gray-500 dark:text-gray-400 font-montserrat">Sin permisos</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0"
                            onClick={() => handleEditUser(user)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-8 w-8 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => handleDeleteUser(user)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Edit User Dialog */}
        <EditUserDialog
          open={editOpen}
          onOpenChange={setEditOpen}
          roles={roles}
          user={selectedUser}
          onUserUpdated={(userName) => {
            fetchUsers()
            setEditOpen(false)
            setSelectedUser(null)
            success(
              "Usuario actualizado exitosamente",
              `Los datos de ${userName} han sido actualizados correctamente.`
            )
          }}
        />

        {/* Delete User Dialog */}
        <DeleteUserDialog
          open={deleteOpen}
          onOpenChange={setDeleteOpen}
          user={selectedUser}
          onUserDeleted={(userName) => {
            fetchUsers()
            setDeleteOpen(false)
            setSelectedUser(null)
            success(
              "Usuario eliminado exitosamente",
              `${userName} ha sido eliminado del sistema.`
            )
          }}
        />

        {/* Toast Container */}
        <ToastContainer toasts={toasts} onRemove={removeToast} />
      </div>
    </div>
  )
}
