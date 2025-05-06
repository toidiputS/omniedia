
import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export interface UserData {
  id: string;
  email: string;
  username: string | null;
  isAdmin: boolean;
}

export function useAdminUsers() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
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
      toast('Error fetching users', {
        description: error.message
      });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  return { users, loading, fetchUsers };
}
