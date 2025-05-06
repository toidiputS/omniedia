
import React, { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface MakeUserAdminFormProps {
  onSuccess: () => void;
}

export default function MakeUserAdminForm({ onSuccess }: MakeUserAdminFormProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const makeUserAdmin = async () => {
    if (!email) {
      toast('Please enter an email address', {
        description: 'An email address is required'
      });
      return;
    }
    
    try {
      setIsLoading(true);
      
      // Find user by ID - first get user list and find matching email
      const { data: authUsers, error: userError } = await supabase.auth.admin.listUsers();
      
      if (userError) {
        throw userError;
      }
      
      const userData = authUsers?.users.find(user => user.email?.toLowerCase() === email.toLowerCase());
      
      if (!userData) {
        throw new Error('User not found');
      }
      
      // Check if user is already admin
      const { data: existingRole, error: roleCheckError } = await supabase
        .from('user_roles')
        .select('*')
        .eq('user_id', userData.id)
        .eq('role', 'admin')
        .maybeSingle();
      
      if (roleCheckError && roleCheckError.code !== 'PGRST116') {
        throw roleCheckError;
      }
      
      if (existingRole) {
        toast('This user is already an admin', {
          description: 'No changes were made'
        });
        return;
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
        description: `${email} is now an admin`
      });
      
      // Refresh user list
      onSuccess();
      setEmail('');
      
    } catch (error: any) {
      console.error('Error making user admin:', error);
      toast('Error', {
        description: error.message
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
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
            disabled={isLoading}
          />
          <Button onClick={makeUserAdmin} disabled={isLoading}>
            {isLoading ? 'Processing...' : 'Make Admin'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
