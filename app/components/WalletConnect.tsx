'use client';

import { useState } from 'react';
import { useWallet } from '@/lib/hooks/useWallet';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wallet, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { base } from 'wagmi/chains';

export function WalletConnect() {
  const {
    address,
    isConnected,
    isConnecting,
    isOnBaseNetwork,
    connectWallet,
    disconnectWallet,
    switchToBaseNetwork,
    connectors,
  } = useWallet();

  const [showConnectorList, setShowConnectorList] = useState(false);

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  const handleConnect = async (connectorId?: string) => {
    try {
      await connectWallet(connectorId);
      setShowConnectorList(false);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  };

  if (isConnected && address) {
    return (
      <Card className="glass-card">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg flex items-center gap-2">
              <Wallet className="w-5 h-5" />
              Wallet Connected
            </CardTitle>
            <Badge variant={isOnBaseNetwork ? "default" : "destructive"}>
              {isOnBaseNetwork ? (
                <>
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Base Network
                </>
              ) : (
                <>
                  <AlertCircle className="w-3 h-3 mr-1" />
                  Wrong Network
                </>
              )}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted">Address</p>
              <p className="font-mono text-sm">{formatAddress(address)}</p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigator.clipboard.writeText(address)}
            >
              Copy
            </Button>
          </div>

          {!isOnBaseNetwork && (
            <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
              <div className="flex items-center gap-2 text-warning">
                <AlertCircle className="w-4 h-4" />
                <span className="text-sm font-medium">Wrong Network</span>
              </div>
              <p className="text-sm text-muted mt-1">
                Please switch to Base network to use EduChain.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-2"
                onClick={switchToBaseNetwork}
              >
                Switch to Base
              </Button>
            </div>
          )}

          <Button
            variant="outline"
            onClick={disconnectWallet}
            className="w-full"
          >
            Disconnect Wallet
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Wallet className="w-5 h-5" />
          Connect Wallet
        </CardTitle>
        <CardDescription>
          Connect your wallet to access EduChain and start your Web3 learning journey.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!showConnectorList ? (
          <Button
            onClick={() => setShowConnectorList(true)}
            className="w-full btn-primary"
            disabled={isConnecting}
          >
            {isConnecting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Connecting...
              </>
            ) : (
              <>
                <Wallet className="w-4 h-4 mr-2" />
                Connect Wallet
              </>
            )}
          </Button>
        ) : (
          <div className="space-y-2">
            <p className="text-sm text-muted">Choose your wallet:</p>
            {connectors.map((connector) => (
              <Button
                key={connector.id}
                variant="outline"
                className="w-full justify-start"
                onClick={() => handleConnect(connector.id)}
                disabled={isConnecting}
              >
                <Wallet className="w-4 h-4 mr-2" />
                {connector.name}
              </Button>
            ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowConnectorList(false)}
              className="w-full"
            >
              Cancel
            </Button>
          </div>
        )}

        <div className="text-xs text-muted space-y-1">
          <p>• Connect to Base network for optimal experience</p>
          <p>• Your wallet address will be used as your account ID</p>
          <p>• No transaction required to connect</p>
        </div>
      </CardContent>
    </Card>
  );
}

