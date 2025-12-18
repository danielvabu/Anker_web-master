"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { AlertTriangle, Trash2 } from "lucide-react"

interface User {
  id: number | string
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

interface DeleteUserDialogProps {
  user: User | null
  onUserDeleted: (userName: string) => void
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function DeleteUserDialog({ user, onUserDeleted, open, onOpenChange }: DeleteUserDialogProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleDelete = async () => {
    if (!user) return
    
    setLoading(true)
    setError(null)
    
    try {
      const response = await fetch(`/api/users`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user.id),
      })
      
      const result = await response.json()
      
      if (result.success) {
        const userName = user.name
        onUserDeleted(userName)
        onOpenChange(false)
      } else {
        setError(result.error || "Error al eliminar el usuario")
      }
    } catch {
      setError("Error al conectar con el servidor")
    }
    setLoading(false)
  }

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      setError(null)
    }
    onOpenChange(isOpen)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/20">
            <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
          </div>
          <DialogTitle className="text-lg font-semibold text-gray-900 dark:text-white font-montserrat">
            Eliminar Usuario
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-500 dark:text-gray-400 font-montserrat">
            Esta acción no se puede deshacer. Se eliminará permanentemente el usuario y todos sus datos asociados.
          </DialogDescription>
        </DialogHeader>
        
        {user && (
          <div className="mt-4 p-4 bg-gray-50 dark:bg-slate-800 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <p className="font-medium text-gray-900 dark:text-white font-montserrat">
                  {user.name}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-montserrat">
                  {user.email}
                </p>
                {user.role && (
                  <p className="text-sm text-blue-600 dark:text-blue-400 font-montserrat">
                    Rol: {user.role}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="mt-4 text-red-600 text-sm text-center bg-red-50 dark:bg-red-900/20 p-3 rounded-lg">
            ❌ {error}
          </div>
        )}

        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          <Button 
            variant="outline" 
            onClick={() => onOpenChange(false)}
            disabled={loading}
            className="w-full sm:w-auto"
          >
            Cancelar
          </Button>
          <Button 
            variant="destructive"
            onClick={handleDelete}
            disabled={loading}
            className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                Eliminando...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Trash2 className="h-4 w-4" />
                Eliminar Usuario
              </div>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
