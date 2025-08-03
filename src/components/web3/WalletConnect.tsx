import { useAccount, useConnect, useDisconnect } from 'wagmi'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { shortenAddress } from '@/lib/web3'
import { Wallet, LogOut } from 'lucide-react'

export default function WalletConnect() {
  const { address, isConnected } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-2">
        <Badge variant="secondary" className="font-mono">
          {shortenAddress(address)}
        </Badge>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => disconnect()}
          className="hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="w-4 h-4" />
        </Button>
      </div>
    )
  }

  return (
    <Button 
      variant="blockchain" 
      onClick={() => connect({ connector: connectors[0] })}
      className="gap-2"
    >
      <Wallet className="w-4 h-4" />
      Connect Wallet
    </Button>
  )
}