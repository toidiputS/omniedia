
import React, { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/components/ui/sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface UserData {
  id: string;
  email: string;
  username: string | null;
  isAdmin: boolean;
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      
      // Get all users from auth.users (via Supabase admin functions)
      const { data: authUsers, error: authError } = await supabase.auth.admin.listUsers();
      
      if (authError) {
        throw authError;
      }
      
      // Get user roles
      const { data: userRoles, error: rolesError } = await supabase
        .from('user_roles')
        .select('user_id, role')
        .eq('role', 'admin');
        
      if (rolesError) {
        throw rolesError;
      }
      
      // Map admin role to users
      const adminUserIds = new Set(userRoles?.map(role => role.user_id) || []);
      
      const formattedUsers = authUsers?.users.map(user => ({
        id: user.id,
        email: user.email || '',
        username: user.user_metadata?.username || null,
        isAdmin: adminUserIds.has(user.id)
      })) || [];
      
      setUsers(formattedUsers);
    } catch (error: any) {
      console.error('Error fetching users:', error);
      toast({
        title: 'Error fetching users',
        description: error.message,
        variant: 'destructive'
      });
    } finally {
      setLoading(false);
    }
  };

  const makeUserAdmin = async () => {
    if (!email) {
      toast({
        title: 'Error',
        description: 'Please enter an email address',
        variant: 'destructive'
      });
      return;
    }
    
    try {
      // Find user by email
      const { data: userData, error: userError } = await supabase.auth.admin.getUserByEmail(email);
      
      if (userError || !userData?.user) {
        throw new Error(userError?.message || 'User not found');
      }
      
      // Check if user is already admin
      const { data: existingRole, error: roleCheckError } = await supabase
        .from('user_roles')
        .select('*')
        .eq('user_id', userData.user.id)
        .eq('role', 'admin')
        .maybeSingle();
      
      if (roleCheckError && roleCheckError.code !== 'PGRST116') {
        throw roleCheckError;
      }
      
      if (existingRole) {
        toast({
          title: 'Info',
          description: 'This user is already an admin'
        });
        return;
      }
      
      // Add admin role to user
      const { error: insertError } = await supabase
        .from('user_roles')
        .insert({
          user_id: userData.user.id,
          role: 'admin'
        });
      
      if (insertError) {
        throw insertError;
      }
      
      toast({
        title: 'Success',
        description: `${email} is now an admin`
      });
      
      // Refresh user list
      fetchUsers();
      setEmail('');
      
    } catch (error: any) {
      console.error('Error making user admin:', error);
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive'
      });
    }
  };

  const removeAdminRole = async (userId: string) => {
    try {
      const { error } = await supabase
        .from('user_roles')
        .delete()
        .eq('user_id', userId)
        .eq('role', 'admin');
        
      if (error) {
        throw error;
      }
      
      toast({
        title: 'Success',
        description: 'Admin role removed'
      });
      
      // Refresh user list
      fetchUsers();
      
    } catch (error: any) {
      console.error('Error removing admin role:', error);
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive'
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Make User Admin</CardTitle>
          <CardDescription>
            Enter the email address of the user you want to make an admin
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex space-x-2">
            <Input 
              type="email" 
              placeholder="user@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Button onClick={makeUserAdmin}>Make Admin</Button>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Users</CardTitle>
          <CardDescription>
            Manage user roles and permissions
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-4">Loading users...</div>
          ) : (
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted">
                  <tr>
                    <th className="px-4 py-2 text-left">User</th>
                    <th className="px-4 py-2 text-left">Email</th>
                    <th className="px-4 py-2 text-left">Role</th>
                    <th className="px-4 py-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-4 text-center text-muted-foreground">
                        No users found
                      </td>
                    </tr>
                  ) : (
                    users.map((user) => (
                      <tr key={user.id} className="border-t">
                        <td className="px-4 py-2">{user.username || '—'}</td>
                        <td className="px-4 py-2">{user.email}</td>
                        <td className="px-4 py-2">
                          {user.isAdmin ? (
                            <span className="text-primary font-medium">Admin</span>
                          ) : (
                            <span>User</span>
                          )}
                        </td>
                        <td className="px-4 py-2 text-right">
                          {user.isAdmin ? (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => removeAdminRole(user.id)}
                            >
                              Remove Admin
                            </Button>
                          ) : (
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => {
                                setEmail(user.email);
                                makeUserAdmin();
                              }}
                            >
                              Make Admin
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
