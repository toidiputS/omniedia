
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';

interface UserData {
  id: string;
  email: string;
  username: string | null;
  isAdmin: boolean;
}

interface UsersTableProps {
  users: UserData[];
  loading: boolean;
  onSuccess: () => void;
}

export default function UsersTable({ users, loading, onSuccess }: UsersTableProps) {
  const [processingUserId, setProcessingUserId] = useState<string | null>(null);

  const removeAdminRole = async (userId: string) => {
    try {
      setProcessingUserId(userId);
      
      const { error } = await supabase
        .from('user_roles')
        .delete()
        .eq('user_id', userId)
        .eq('role', 'admin');
        
      if (error) {
        throw error;
      }
      
      toast('Success', {
        description: 'Admin role removed'
      });
      
      // Refresh user list
      onSuccess();
      
    } catch (error: any) {
      console.error('Error removing admin role:', error);
      toast('Error', {
        description: error.message
      });
    } finally {
      setProcessingUserId(null);
    }
  };

  const makeUserAdmin = async (userEmail: string) => {
    try {
      setProcessingUserId(userEmail);
      
      // Find user by ID - first get user list and find matching email
      const { data: authUsers, error: userError } = await supabase.auth.admin.listUsers();
      
      if (userError) {
        throw userError;
      }
      
      const userData = authUsers?.users.find(user => user.email?.toLowerCase() === userEmail.toLowerCase());
      
      if (!userData) {
        throw new Error('User not found');
      }
      
      // Add admin role to user
      const { error: insertError } = await supabase
        .from('user_roles')
        .insert({
          user_id: userData.id,
          role: 'admin'
        });
      
      if (insertError) {
        throw insertError;
      }
      
      toast('Success', {
        description: `${userEmail} is now an admin`
      });
      
      // Refresh user list
      onSuccess();
    } catch (error: any) {
      console.error('Error making user admin:', error);
      toast('Error', {
        description: error.message
      });
    } finally {
      setProcessingUserId(null);
    }
  };

  return (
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
          {loading ? (
            <tr>
              <td colSpan={4} className="px-4 py-4 text-center text-muted-foreground">
                Loading users...
              </td>
            </tr>
          ) : users.length === 0 ? (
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
                      disabled={processingUserId === user.id}
                    >
                      {processingUserId === user.id ? 'Processing...' : 'Remove Admin'}
                    </Button>
                  ) : (
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => makeUserAdmin(user.email)}
                      disabled={processingUserId === user.id}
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
  );
}
