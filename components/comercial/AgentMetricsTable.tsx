"use client"

import { useState } from "react"
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ArrowRight, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

// Define the data type for our agent metrics
type AgentMetrics = {
  id: string
  name: string
  email: string
  avatar: string
  region: string
  salesTotal: number
  quota: number
  achievement: number
  dealsWon: number
  dealsPending: number
  avgDealSize: number
  winRate: number
  trend: "up" | "down" | "stable"
}

// Sample data - replace with actual data from your backend
const agentData: AgentMetrics[] = [
  {
    id: "1",
    name: "Carlos Mendez",
    email: "carlos.m@example.com",
    avatar: "/avatars/carlos.jpg",
    region: "Norte",
    salesTotal: 142500,
    quota: 150000,
    achievement: 95,
    dealsWon: 18,
    dealsPending: 7,
    avgDealSize: 7917,
    winRate: 72,
    trend: "up"
  },
  {
    id: "2",
    name: "Lucia Fernandez",
    email: "lucia.f@example.com",
    avatar: "/avatars/lucia.jpg",
    region: "Centro",
    salesTotal: 137800,
    quota: 160000,
    achievement: 16,
    dealsWon: 15,
    dealsPending: 9,
    avgDealSize: 9187,
    winRate: 68,
    trend: "up"
  },
  {
    id: "3",
    name: "Miguel Torres",
    email: "miguel.t@example.com",
    avatar: "/avatars/miguel.jpg",
    region: "Sur",
    salesTotal: 126400,
    quota: 130000,
    achievement: 97,
    dealsWon: 22,
    dealsPending: 5,
    avgDealSize: 5745,
    winRate: 81,
    trend: "stable"
  },
  {
    id: "4",
    name: "Ana Gomez",
    email: "ana.g@example.com",
    avatar: "/avatars/ana.jpg",
    region: "Oeste",
    salesTotal: 118700,
    quota: 125000,
    achievement: 95,
    dealsWon: 17,
    dealsPending: 6,
    avgDealSize: 6982,
    winRate: 74,
    trend: "up"
  },
  {
    id: "5",
    name: "David Ruiz",
    email: "david.r@example.com",
    avatar: "/avatars/david.jpg",
    region: "Este",
    salesTotal: 109200,
    quota: 120000,
    achievement: 91,
    dealsWon: 14,
    dealsPending: 8,
    avgDealSize: 7800,
    winRate: 64,
    trend: "down"
  },
  {
    id: "6",
    name: "Elena Martinez",
    email: "elena.m@example.com",
    avatar: "/avatars/elena.jpg",
    region: "Norte",
    salesTotal: 97500,
    quota: 100000,
    achievement: 98,
    dealsWon: 13,
    dealsPending: 4,
    avgDealSize: 7500,
    winRate: 76,
    trend: "up"
  },
  {
    id: "7",
    name: "Javier Lopez",
    email: "javier.l@example.com",
    avatar: "/avatars/javier.jpg",
    region: "Centro",
    salesTotal: 92300,
    quota: 110000,
    achievement: 84,
    dealsWon: 11,
    dealsPending: 9,
    avgDealSize: 8391,
    winRate: 61,
    trend: "down"
  },
  {
    id: "8",
    name: "Sofia Moreno",
    email: "sofia.m@example.com",
    avatar: "/avatars/sofia.jpg",
    region: "Sur",
    salesTotal: 89600,
    quota: 90000,
    achievement: 100,
    dealsWon: 15,
    dealsPending: 3,
    avgDealSize: 5973,
    winRate: 83,
    trend: "stable"
  },
]

export function AgentMetricsTable() {
  const [sorting, setSorting] = useState<SortingState>([
    { id: "salesTotal", desc: true },
  ])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])

  // Define table columns
  const columns: ColumnDef<AgentMetrics>[] = [
    {
      accessorKey: "name",
      header: "Agente",
      cell: ({ row }) => {
        const agent = row.original
        return (
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={agent.avatar} />
              <AvatarFallback>{agent.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="font-medium">{agent.name}</div>
              <div className="text-xs text-muted-foreground">{agent.email}</div>
            </div>
          </div>
        )
      },
    },
    {
      accessorKey: "region",
      header: "Región",
      cell: ({ row }) => {
        return (
          <Badge variant="outline" className="font-normal">
            {row.original.region}
          </Badge>
        )
      },
    },
    {
      accessorKey: "salesTotal",
      header: "Ventas Totales",
      cell: ({ row }) => {
        return (
          <div className="font-medium">
            ${row.original.salesTotal.toLocaleString()}
          </div>
        )
      },
    },
    {
      accessorKey: "achievement",
      header: "% Meta",
      cell: ({ row }) => {
        const achievement = row.original.achievement
        let className = "text-yellow-600"
        
        if (achievement >= 100) {
          className = "text-green-600"
        } else if (achievement < 70) {
          className = "text-red-600"
        }
        
        return (
          <div className={`font-medium ${className}`}>
            {achievement}%
          </div>
        )
      },
    },
    {
      accessorKey: "dealsWon",
      header: "Negocios Ganados",
      cell: ({ row }) => {
        return (
          <div className="flex items-center">
            <span className="font-medium">{row.original.dealsWon}</span>
            <span className="text-muted-foreground mx-1">/</span>
            <span className="text-muted-foreground">{row.original.dealsWon + row.original.dealsPending}</span>
          </div>
        )
      },
    },
    {
      accessorKey: "avgDealSize",
      header: "Tamaño Promedio",
      cell: ({ row }) => {
        return <div className="font-medium">${row.original.avgDealSize.toLocaleString()}</div>
      },
    },
    {
      accessorKey: "winRate",
      header: "Tasa de Cierre",
      cell: ({ row }) => {
        return <div className="font-medium">{row.original.winRate}%</div>
      },
    },
    {
      accessorKey: "trend",
      header: "Tendencia",
      cell: ({ row }) => {
        const trend = row.original.trend
        let icon = <ArrowRight className="text-yellow-500" />
        
        if (trend === "up") {
          icon = <ArrowUp className="text-green-500" />
        } else if (trend === "down") {
          icon = <ArrowDown className="text-red-500" />
        }
        
        return <div className="flex justify-center">{icon}</div>
      },
    },
  ]

  const table = useReactTable({
    data: agentData,
    columns,
    state: {
      sorting,
      columnFilters,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  })

  return (
    <div>
      <div className="flex items-center py-4">
        <div className="relative max-w-sm">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar agente..."
            value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
            onChange={(event) =>
              table.getColumn("name")?.setFilterValue(event.target.value)
            }
            className="pl-8"
          />
        </div>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  )
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No se encontraron resultados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Anterior
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Siguiente
        </Button>
      </div>
    </div>
  )
}