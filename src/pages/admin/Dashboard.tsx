
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import MakeUserAdminForm from '@/components/admin/MakeUserAdminForm';
import UsersTable from '@/components/admin/UsersTable';
import { useAdminUsers } from '@/hooks/useAdminUsers';

export default function AdminDashboard() {
  const { users, loading, fetchUsers } = useAdminUsers();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      </div>
      
      <MakeUserAdminForm onSuccess={fetchUsers} />
      
      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
          <CardDescription>
            Manage user roles and permissions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UsersTable 
            users={users} 
            loading={loading} 
            onSuccess={fetchUsers} 
          />
        </CardContent>
      </Card>
    </div>
  );
}
