"use client"

import { Settings2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuItem
} from "@/components/ui/dropdown-menu"

const DataTableViewOptions = ({ table, onClickExcel, onClickJson }) => {
  console.log('onClickExcel', onClickExcel);
  console.log('onClickJson', onClickJson);
  return (
    <>
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="ml-auto hidden h-8 lg:flex mx-1 bg-tertiary-container"
        >
          <Settings2 />
          <p className="text-on-tertiary-container">View</p>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[150px]">
        <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {table
          .getAllColumns()
          .filter(
            (column) =>
              typeof column.accessorFn !== "undefined" && column.getCanHide()
          )
          .map((column) => {
            return (
              <DropdownMenuCheckboxItem
                key={column.id}
                className="capitalize"
                checked={column.getIsVisible()}
                onCheckedChange={(value) => column.toggleVisibility(!!value)}
              >
                {column.id}
              </DropdownMenuCheckboxItem>
            )
          })}
      </DropdownMenuContent>
          
    </DropdownMenu>
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="ml-auto bg-primary hidden h-8 lg:flex mx-1"
        >
          <Settings2 className="text-on-primary" />
          <p className="text-on-primary">Download</p>
        </Button>
      </DropdownMenuTrigger>
    <DropdownMenuContent>
        <DropdownMenuItem onClick={onClickExcel}>
          Download Excel
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onClickJson}>
          Download JSON
      </DropdownMenuItem>
    </DropdownMenuContent>
    </DropdownMenu>
    </>
  )
}

export default DataTableViewOptions