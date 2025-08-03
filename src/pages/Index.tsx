import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import Globe from '@/components/3d/Globe'
import CampaignCard from '@/components/campaign/CampaignCard'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, TrendingUp, Users, DollarSign } from 'lucide-react'

// Mock data for demonstration
const mockCampaigns = [
  {
    id: '1',
    title: 'Clean Water for Rural Communities',
    description: 'Providing access to clean drinking water for remote villages in developing regions.',
    coordinator: '0x1234567890123456789012345678901234567890',
    goal: BigInt('5000000000000000000'), // 5 ETH
    raised: BigInt('3750000000000000000'), // 3.75 ETH
    deadline: Math.floor(Date.now() / 1000) + 86400 * 30, // 30 days from now
    donorCount: 89,
    position: [1.2, 0.5, 1.5] as [number, number, number]
  },
  {
    id: '2',
    title: 'Education for Underprivileged Children',
    description: 'Building schools and providing educational resources for children in need.',
    coordinator: '0x2345678901234567890123456789012345678901',
    goal: BigInt('8000000000000000000'), // 8 ETH
    raised: BigInt('6400000000000000000'), // 6.4 ETH
    deadline: Math.floor(Date.now() / 1000) + 86400 * 45, // 45 days from now
    donorCount: 156,
    position: [-1.8, -0.3, 0.8] as [number, number, number]
  },
  {
    id: '3',
    title: 'Medical Aid for Disaster Relief',
    description: 'Emergency medical supplies and support for natural disaster victims.',
    coordinator: '0x3456789012345678901234567890123456789012',
    goal: BigInt('10000000000000000000'), // 10 ETH
    raised: BigInt('10000000000000000000'), // 10 ETH (completed)
    deadline: Math.floor(Date.now() / 1000) + 86400 * 15, // 15 days from now
    donorCount: 234,
    position: [0.5, -1.5, -1.2] as [number, number, number]
  }
]

const stats = [
  { label: 'Active Campaigns', value: '127', icon: TrendingUp, change: '+12%' },
  { label: 'Total Donors', value: '2,486', icon: Users, change: '+8%' },
  { label: 'Funds Raised', value: '156.7 ETH', icon: DollarSign, change: '+23%' }
]

export default function Dashboard() {
  const navigate = useNavigate()
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null)

  const handleCampaignClick = (campaignId: string) => {
    setSelectedCampaign(campaignId)
    navigate(`/campaign/${campaignId}`)
  }

  const handleDonate = (campaignId: string) => {
    // Handle donation logic
    console.log('Donate to campaign:', campaignId)
  }

  const handleViewDetails = (campaignId: string) => {
    navigate(`/campaign/${campaignId}`)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              Transparent Charity on Blockchain
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Experience the future of charitable giving with complete transparency, 
              community voting, and immutable proof of impact.
            </p>
            <div className="flex gap-4 justify-center">
              <Button variant="charity" size="xl" onClick={() => navigate('/create')}>
                <Plus className="w-5 h-5 mr-2" />
                Create Campaign
              </Button>
              <Button variant="blockchain" size="xl">
                Explore Campaigns
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat) => {
              const Icon = stat.icon
              return (
                <div 
                  key={stat.label}
                  className="bg-card border border-border rounded-xl p-6 shadow-card-3d hover:shadow-blockchain transition-all duration-300"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-muted-foreground text-sm">{stat.label}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                    <div className="bg-gradient-primary p-3 rounded-lg">
                      <Icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                  </div>
                  <div className="mt-2">
                    <Badge variant="secondary" className="text-xs">
                      {stat.change} this month
                    </Badge>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive Globe */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            Global Impact Map
          </h2>
          <Globe 
            campaigns={mockCampaigns} 
            onCampaignClick={handleCampaignClick}
          />
        </div>
      </section>

      {/* Featured Campaigns */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            Featured Campaigns
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockCampaigns.map((campaign) => (
              <CampaignCard
                key={campaign.id}
                {...campaign}
                onDonate={() => handleDonate(campaign.id)}
                onViewDetails={() => handleViewDetails(campaign.id)}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
