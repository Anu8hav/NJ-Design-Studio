import React from 'react'
import { TableHead, TableRow, TableHeader, TableCell, TableBody, Table } from "@/components/ui/table"
const Admin = () => {
  return (
    <div className="flex flex-col w-full gap-4">
      <div className="overflow-auto border rounded-lg shadow-sm">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>First Name</TableHead>
              <TableHead>Last Name</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Message</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>John</TableCell>
              <TableCell>Doe</TableCell>
              <TableCell>Acme Inc</TableCell>
              <TableCell>john@example.com</TableCell>
              <TableCell>555-1234</TableCell>
              <TableCell>Interested in your products</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Jane</TableCell>
              <TableCell>Smith</TableCell>
              <TableCell>Widgets Co</TableCell>
              <TableCell>jane@example.com</TableCell>
              <TableCell>555-5678</TableCell>
              <TableCell>Looking for a quote</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Mike</TableCell>
              <TableCell>Johnson</TableCell>
              <TableCell>Gizmos Ltd</TableCell>
              <TableCell>mike@example.com</TableCell>
              <TableCell>555-9876</TableCell>
              <TableCell>Customer support issue</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Amy</TableCell>
              <TableCell>Lee</TableCell>
              <TableCell>Techno Co</TableCell>
              <TableCell>amy@example.com</TableCell>
              <TableCell>555-4321</TableCell>
              <TableCell>Question about your services</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Chris</TableCell>
              <TableCell>Roberts</TableCell>
              <TableCell>Robots Inc</TableCell>
              <TableCell>chris@example.com</TableCell>
              <TableCell>555-8765</TableCell>
              <TableCell>Interested in partnership</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default Admin
