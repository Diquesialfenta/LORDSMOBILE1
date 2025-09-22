import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Crown, 
  Clock, 
  TrendingUp, 
  CheckCircle,
  Users,
  Shield,
  Zap,
  Star,
  DollarSign,
  Calculator,
  MessageCircle
} from "lucide-react";
import { Link } from "react-router-dom";
import AccountSection from "@/components/AccountSection";

// Mock data for accounts
const featuredAccounts = [
  {
    id: "1",
    title: "Emperor Account - 2.8B Power - K789 - Full Champion Gear",
    category: "Emperor",
    power: "2.8B",
    realm: "789",
    price: "3,500",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    isFeatured: true,
    intermediary: "TrustedGaming"
  },
  {
    id: "2", 
    title: "Full Champion - 1.2B Power - Migration Ready - Premium Heroes",
    category: "Full Champion",
    power: "1.2B",
    realm: "456",
    price: "1,800",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    isFeatured: true,
    intermediary: "EliteTraders"
  },
  {
    id: "3",
    title: "Semi Champ - 850M Power - Great Investment - Active Guild",
    category: "Semi Champion", 
    power: "850M",
    realm: "234",
    price: "950",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    isFeatured: true,
    intermediary: "SafeGaming"
  },
  {
    id: "4",
    title: "Low Might Grower - 120M Power - Perfect for Building",
    category: "Low Might",
    power: "120M", 
    realm: "567",
    price: "250",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: false,
    isFeatured: true,
    intermediary: "StartGaming"
  }
];

const latestAccounts = [
  {
    id: "5",
    title: "Fresh Emperor - 1.8B Power - Recently Built - K890",
    category: "Emperor",
    power: "1.8B",
    realm: "890",
    price: "2,200",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    intermediary: "NewTrade"
  },
  {
    id: "6",
    title: "Champion Ready - 900M Power - All Research Done",
    category: "Full Champion",
    power: "900M", 
    realm: "345",
    price: "1,200",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    intermediary: "QuickSale"
  },
  {
    id: "7",
    title: "Builder Special - 650M Power - Max Buildings",
    category: "Semi Champion",
    power: "650M",
    realm: "678",
    price: "750",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: false,
    intermediary: "BuildTrade"
  },
  {
    id: "8",
    title: "Starter Package - 45M Power - Clean Account",
    category: "Low Might",
    power: "45M",
    realm: "123",
    price: "80",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: false,
    intermediary: "FreshStart"
  }
];

const popularAccounts = [
  {
    id: "9",
    title: "Most Viewed - 2.1B Emperor - Championship Ready",
    category: "Emperor",
    power: "2.1B",
    realm: "999",
    price: "2,800",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    isFeatured: false,
    intermediary: "PopularChoice"
  },
  {
    id: "10",
    title: "Hot Deal - 1.5B Full Champ - Limited Time",
    category: "Full Champion",
    power: "1.5B",
    realm: "777",
    price: "1,600",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    intermediary: "HotDeals"
  },
  {
    id: "11",
    title: "Trending - 800M Semi Champ - Great Value",
    category: "Semi Champion",
    power: "800M",
    realm: "444",
    price: "850",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    intermediary: "TrendSetters"
  },
  {
    id: "12",
    title: "Beginner Favorite - 180M Power - Easy Start",
    category: "Low Might",
    power: "180M",
    realm: "111",
    price: "320",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: false,
    intermediary: "BeginnerFriend"
  }
];

const recentlySold = [
  {
    id: "13",
    title: "SOLD - Emperor 3.2B Power - Record Sale",
    category: "Emperor",
    power: "3.2B",
    realm: "888",
    price: "4,200",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    intermediary: "RecordSales"
  },
  {
    id: "14",
    title: "SOLD - Champion 1.1B - Quick Transaction",
    category: "Full Champion",
    power: "1.1B",
    realm: "666",
    price: "1,450",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    intermediary: "QuickTrade"
  },
  {
    id: "15",
    title: "SOLD - Semi Champ 750M - Satisfied Customer",
    category: "Semi Champion",
    power: "750M",
    realm: "333",
    price: "680",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: true,
    intermediary: "HappyBuyer"
  },
  {
    id: "16",
    title: "SOLD - Starter 95M - Perfect for New Player",
    category: "Low Might",
    power: "95M",
    realm: "222",
    price: "150",
    priceType: "USD" as const,
    images: ["/placeholder.svg"],
    isVerified: false,
    intermediary: "NewPlayerHelp"
  }
];

const stats = [
  {
    icon: Users,
    label: "Active Traders",
    value: "12,500+",
    description: "Verified buyers and sellers"
  },
  {
    icon: Shield,
    label: "Safe Transactions",
    value: "98.7%",
    description: "Success rate with intermediaries"
  },
  {
    icon: DollarSign,
    label: "Total Traded",
    value: "$2.8M+",
    description: "In account values"
  },
  {
    icon: CheckCircle,
    label: "Accounts Sold",
    value: "8,400+",
    description: "Successfully completed trades"
  }
];

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative min-h-[70vh] py-24 md:py-32 bg-center bg-cover"
        style={{
          backgroundImage:
            'url("https://cdn.builder.io/api/v1/image/assets%2F7419dc2aa296452c903e11d1bbcb25ef%2F2a5dfde84a3f4ad585d231d45c1e7e76?format=webp&width=1600")',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/50 to-background/80" />
        <div className="absolute inset-0 bg-grid-pattern opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <Badge className="bg-gold text-gold-foreground text-sm px-4 py-2">
                #1 Lords Mobile Marketplace
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold font-cinzel bg-gradient-to-r from-gold via-gold-light to-gold bg-clip-text text-transparent">
                Trade Lords Mobile Accounts Safely
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Buy and sell premium Lords Mobile accounts with verified intermediaries.
                From Emperor accounts to starter builds, find your perfect match.
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                  <Input
                    placeholder="Search by power, realm, category..."
                    className="pl-10 h-12 text-lg"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <Link to={`/accounts${searchQuery ? `?search=${encodeURIComponent(searchQuery)}` : ''}`}>
                  <Button size="lg" className="h-12 bg-gradient-gold">
                    Search Accounts
                  </Button>
                </Link>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/calculators/gems">
                <Button variant="outline" size="lg" className="group">
                  <Calculator className="mr-2 h-5 w-5 group-hover:text-gold transition-colors" />
                  Gems Calculator
                </Button>
              </Link>
              <Link to="/calculators/troops">
                <Button variant="outline" size="lg" className="group">
                  <Zap className="mr-2 h-5 w-5 group-hover:text-gold transition-colors" />
                  Troops Calculator
                </Button>
              </Link>
              <Link to="/publish">
                <Button variant="outline" size="lg" className="group">
                  <MessageCircle className="mr-2 h-5 w-5 group-hover:text-gold transition-colors" />
                  Sell Your Account
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center space-y-2">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-royal rounded-lg mb-3">
                    <Icon className="h-6 w-6 text-gold" />
                  </div>
                  <div className="text-2xl font-bold text-gold">{stat.value}</div>
                  <div className="font-medium">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.description}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Accounts */}
      <AccountSection
        title="Featured Accounts"
        description="Premium listings handpicked by our team"
        accounts={featuredAccounts}
        viewAllLink="/accounts?filter=featured"
        icon={Crown}
      />

      {/* Latest Accounts */}
      <div className="bg-card/30">
        <AccountSection
          title="Latest Accounts"
          description="Recently listed accounts from verified sellers"
          accounts={latestAccounts}
          viewAllLink="/accounts?sort=latest"
          icon={Clock}
        />
      </div>

      {/* Most Popular */}
      <AccountSection
        title="Most Popular"
        description="Trending accounts with high buyer interest"
        accounts={popularAccounts}
        viewAllLink="/accounts?sort=popular"
        icon={TrendingUp}
      />

      {/* Recently Sold */}
      <div className="bg-card/30">
        <AccountSection
          title="Recently Sold"
          description="Successful transactions completed this week"
          accounts={recentlySold}
          viewAllLink="/accounts?filter=sold"
          icon={CheckCircle}
        />
      </div>

      {/* Trust & Safety Section */}
      <section className="py-16 bg-gradient-royal">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold font-cinzel text-white">
                Trade with Confidence
              </h2>
              <p className="text-royal-foreground/80 text-lg">
                Our verified intermediaries and secure processes ensure safe transactions for all parties.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-background/10 border-royal-foreground/20">
                <CardHeader className="text-center">
                  <Shield className="h-12 w-12 text-gold mx-auto mb-4" />
                  <CardTitle className="text-royal-foreground">Verified Intermediaries</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-royal-foreground/80">
                    All intermediaries are vetted and verified to ensure secure transactions and buyer protection.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-background/10 border-royal-foreground/20">
                <CardHeader className="text-center">
                  <MessageCircle className="h-12 w-12 text-gold mx-auto mb-4" />
                  <CardTitle className="text-royal-foreground">24/7 Support</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-royal-foreground/80">
                    Our support team is available around the clock to help with any questions or issues.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="bg-background/10 border-royal-foreground/20">
                <CardHeader className="text-center">
                  <Star className="h-12 w-12 text-gold mx-auto mb-4" />
                  <CardTitle className="text-royal-foreground">Quality Guarantee</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-royal-foreground/80">
                    All accounts are verified for accuracy and quality before being listed on our platform.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
