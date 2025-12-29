import { useContext } from 'react';
import { ConnectionContext } from '@/contexts/ConnectionContext';

export function useConnections() {
  const context = useContext(ConnectionContext);
  if (context === undefined) {
    throw new Error('useConnections must be used within a ConnectionProvider');
  }
  return context;
}
