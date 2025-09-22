import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Calculator, 
  Zap, 
  Sword, 
  TrendingUp, 
  Package, 
  Gift, 
  Building, 
  Heart, 
  Target,
  MessageCircle,
  Download,
  Plus,
  Minus
} from "lucide-react";

interface CalculatorItem {
  id: string;
  name: string;
  cost: number;
  quantity: number;
}

interface CalculatorSection {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  items: CalculatorItem[];
}

const gemsCalculatorData: CalculatorSection[] = [
  {
    id: "speedups",
    name: "Speed Ups",
    icon: Zap,
    items: [
      { id: "research_1m", name: "Research 1min", cost: 1, quantity: 0 },
      { id: "research_5m", name: "Research 5min", cost: 3, quantity: 0 },
      { id: "research_15m", name: "Research 15min", cost: 8, quantity: 0 },
      { id: "research_1h", name: "Research 1h", cost: 20, quantity: 0 },
      { id: "research_3h", name: "Research 3h", cost: 50, quantity: 0 },
      { id: "research_8h", name: "Research 8h", cost: 120, quantity: 0 },
      { id: "research_24h", name: "Research 24h", cost: 300, quantity: 0 },
      { id: "construction_1m", name: "Construction 1min", cost: 1, quantity: 0 },
      { id: "construction_5m", name: "Construction 5min", cost: 3, quantity: 0 },
      { id: "construction_15m", name: "Construction 15min", cost: 8, quantity: 0 },
      { id: "construction_1h", name: "Construction 1h", cost: 20, quantity: 0 },
      { id: "construction_3h", name: "Construction 3h", cost: 50, quantity: 0 },
      { id: "construction_8h", name: "Construction 8h", cost: 120, quantity: 0 },
      { id: "construction_24h", name: "Construction 24h", cost: 300, quantity: 0 },
      { id: "training_1m", name: "Training 1min", cost: 1, quantity: 0 },
      { id: "training_5m", name: "Training 5min", cost: 3, quantity: 0 },
      { id: "training_15m", name: "Training 15min", cost: 8, quantity: 0 },
      { id: "training_1h", name: "Training 1h", cost: 20, quantity: 0 },
      { id: "training_3h", name: "Training 3h", cost: 50, quantity: 0 },
      { id: "training_8h", name: "Training 8h", cost: 120, quantity: 0 },
      { id: "training_24h", name: "Training 24h", cost: 300, quantity: 0 },
    ]
  },
  {
    id: "combat",
    name: "Combat",
    icon: Sword,
    items: [
      { id: "army_atk_boost_25", name: "Army ATK Boost 25%", cost: 500, quantity: 0 },
      { id: "army_atk_boost_50", name: "Army ATK Boost 50%", cost: 1000, quantity: 0 },
      { id: "army_def_boost_25", name: "Army DEF Boost 25%", cost: 500, quantity: 0 },
      { id: "army_def_boost_50", name: "Army DEF Boost 50%", cost: 1000, quantity: 0 },
      { id: "army_hp_boost_25", name: "Army HP Boost 25%", cost: 500, quantity: 0 },
      { id: "army_hp_boost_50", name: "Army HP Boost 50%", cost: 1000, quantity: 0 },
      { id: "inf_atk_boost_25", name: "Infantry ATK 25%", cost: 200, quantity: 0 },
      { id: "inf_atk_boost_50", name: "Infantry ATK 50%", cost: 400, quantity: 0 },
      { id: "ran_atk_boost_25", name: "Ranged ATK 25%", cost: 200, quantity: 0 },
      { id: "ran_atk_boost_50", name: "Ranged ATK 50%", cost: 400, quantity: 0 },
      { id: "cav_atk_boost_25", name: "Cavalry ATK 25%", cost: 200, quantity: 0 },
      { id: "cav_atk_boost_50", name: "Cavalry ATK 50%", cost: 400, quantity: 0 },
      { id: "siege_atk_boost_25", name: "Siege ATK 25%", cost: 200, quantity: 0 },
      { id: "siege_atk_boost_50", name: "Siege ATK 50%", cost: 400, quantity: 0 },
    ]
  },
  {
    id: "boosts",
    name: "Boosts",
    icon: TrendingUp,
    items: [
      { id: "research_boost_25", name: "Research Boost 25%", cost: 100, quantity: 0 },
      { id: "research_boost_50", name: "Research Boost 50%", cost: 200, quantity: 0 },
      { id: "construction_boost_25", name: "Construction Boost 25%", cost: 100, quantity: 0 },
      { id: "construction_boost_50", name: "Construction Boost 50%", cost: 200, quantity: 0 },
      { id: "training_boost_25", name: "Training Boost 25%", cost: 100, quantity: 0 },
      { id: "training_boost_50", name: "Training Boost 50%", cost: 200, quantity: 0 },
      { id: "gathering_boost_25", name: "Gathering Boost 25%", cost: 50, quantity: 0 },
      { id: "gathering_boost_50", name: "Gathering Boost 50%", cost: 100, quantity: 0 },
      { id: "gold_boost_25", name: "Gold Boost 25%", cost: 50, quantity: 0 },
      { id: "gold_boost_50", name: "Gold Boost 50%", cost: 100, quantity: 0 },
    ]
  },
  {
    id: "resources",
    name: "Resources",
    icon: Package,
    items: [
      { id: "food_1k", name: "Food 1K", cost: 1, quantity: 0 },
      { id: "food_5k", name: "Food 5K", cost: 3, quantity: 0 },
      { id: "food_25k", name: "Food 25K", cost: 10, quantity: 0 },
      { id: "food_150k", name: "Food 150K", cost: 50, quantity: 0 },
      { id: "stone_1k", name: "Stone 1K", cost: 1, quantity: 0 },
      { id: "stone_5k", name: "Stone 5K", cost: 3, quantity: 0 },
      { id: "stone_25k", name: "Stone 25K", cost: 10, quantity: 0 },
      { id: "stone_150k", name: "Stone 150K", cost: 50, quantity: 0 },
      { id: "wood_1k", name: "Wood 1K", cost: 1, quantity: 0 },
      { id: "wood_5k", name: "Wood 5K", cost: 3, quantity: 0 },
      { id: "wood_25k", name: "Wood 25K", cost: 10, quantity: 0 },
      { id: "wood_150k", name: "Wood 150K", cost: 50, quantity: 0 },
      { id: "ore_1k", name: "Ore 1K", cost: 1, quantity: 0 },
      { id: "ore_5k", name: "Ore 5K", cost: 3, quantity: 0 },
      { id: "ore_25k", name: "Ore 25K", cost: 10, quantity: 0 },
      { id: "ore_150k", name: "Ore 150K", cost: 50, quantity: 0 },
      { id: "gold_10k", name: "Gold 10K", cost: 5, quantity: 0 },
      { id: "gold_50k", name: "Gold 50K", cost: 20, quantity: 0 },
      { id: "gold_250k", name: "Gold 250K", cost: 100, quantity: 0 },
      { id: "gold_1m", name: "Gold 1M", cost: 350, quantity: 0 },
    ]
  },
  {
    id: "chests",
    name: "Chests",
    icon: Gift,
    items: [
      { id: "admin_chest", name: "Admin Chest", cost: 675, quantity: 0 },
      { id: "war_chest", name: "War Chest", cost: 2000, quantity: 0 },
      { id: "monster_chest", name: "Monster Chest", cost: 1350, quantity: 0 },
      { id: "guild_chest", name: "Guild Chest", cost: 900, quantity: 0 },
      { id: "resource_chest", name: "Resource Chest", cost: 450, quantity: 0 },
      { id: "speed_chest", name: "Speed Chest", cost: 900, quantity: 0 },
      { id: "treasure_chest", name: "Treasure Chest", cost: 3000, quantity: 0 },
      { id: "cargo_ship", name: "Cargo Ship", cost: 27000, quantity: 0 },
    ]
  },
  {
    id: "buildings",
    name: "Buildings",
    icon: Building,
    items: [
      { id: "castle_upgrade", name: "Castle Upgrade", cost: 50000, quantity: 0 },
      { id: "academy_upgrade", name: "Academy Upgrade", cost: 25000, quantity: 0 },
      { id: "barracks_upgrade", name: "Barracks Upgrade", cost: 15000, quantity: 0 },
      { id: "infirmary_upgrade", name: "Infirmary Upgrade", cost: 10000, quantity: 0 },
      { id: "wall_upgrade", name: "Wall Upgrade", cost: 20000, quantity: 0 },
      { id: "watchtower_upgrade", name: "Watchtower Upgrade", cost: 8000, quantity: 0 },
      { id: "prison_upgrade", name: "Prison Upgrade", cost: 5000, quantity: 0 },
      { id: "altar_upgrade", name: "Altar Upgrade", cost: 12000, quantity: 0 },
    ]
  },
  {
    id: "familiar",
    name: "Familiar",
    icon: Heart,
    items: [
      { id: "familiar_exp_s", name: "Familiar EXP (S)", cost: 10, quantity: 0 },
      { id: "familiar_exp_m", name: "Familiar EXP (M)", cost: 25, quantity: 0 },
      { id: "familiar_exp_l", name: "Familiar EXP (L)", cost: 50, quantity: 0 },
      { id: "familiar_exp_xl", name: "Familiar EXP (XL)", cost: 100, quantity: 0 },
      { id: "anima", name: "Anima", cost: 200, quantity: 0 },
      { id: "familiar_pack", name: "Familiar Pack", cost: 675, quantity: 0 },
      { id: "elder_pack", name: "Elder Pack", cost: 2700, quantity: 0 },
    ]
  },
  {
    id: "monster_hunt",
    name: "Monster Hunt",
    icon: Target,
    items: [
      { id: "energy_5", name: "Energy 5", cost: 25, quantity: 0 },
      { id: "energy_10", name: "Energy 10", cost: 45, quantity: 0 },
      { id: "energy_20", name: "Energy 20", cost: 80, quantity: 0 },
      { id: "energy_50", name: "Energy 50", cost: 180, quantity: 0 },
      { id: "energy_100", name: "Energy 100", cost: 320, quantity: 0 },
      { id: "hunt_boost", name: "Hunt Boost", cost: 100, quantity: 0 },
      { id: "monster_box", name: "Monster Box", cost: 900, quantity: 0 },
    ]
  }
];

export default function GemsCalculatorPage() {
  const [sections, setSections] = useState<CalculatorSection[]>(gemsCalculatorData);

  const updateQuantity = (sectionId: string, itemId: string, newQuantity: number) => {
    setSections(prev => prev.map(section => 
      section.id === sectionId 
        ? {
            ...section,
            items: section.items.map(item =>
              item.id === itemId 
                ? { ...item, quantity: Math.max(0, newQuantity) }
                : item
            )
          }
        : section
    ));
  };

  const totalGems = useMemo(() => {
    return sections.reduce((total, section) => 
      total + section.items.reduce((sectionTotal, item) => 
        sectionTotal + (item.cost * item.quantity), 0
      ), 0
    );
  }, [sections]);

  const selectedItems = useMemo(() => {
    return sections.flatMap(section => 
      section.items
        .filter(item => item.quantity > 0)
        .map(item => ({
          ...item,
          sectionName: section.name,
          totalCost: item.cost * item.quantity
        }))
    );
  }, [sections]);

  const clearAll = () => {
    setSections(prev => prev.map(section => ({
      ...section,
      items: section.items.map(item => ({ ...item, quantity: 0 }))
    })));
  };

  const handleWhatsAppQuote = () => {
    const itemsText = selectedItems.map(item => 
      `${item.name}: ${item.quantity}x (${item.totalCost.toLocaleString()} gems)`
    ).join('\n');
    
    const message = encodeURIComponent(`
🎮 Lords Mobile Gems Calculator Quote

📊 Order Summary:
${itemsText}

💎 Total Gems Required: ${totalGems.toLocaleString()}

Generated from LordsTrade Calculator
    `.trim());

    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 bg-gradient-royal rounded-lg">
            <Calculator className="h-6 w-6 text-gold" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-cinzel">Gems Calculator</h1>
            <p className="text-muted-foreground">
              Calculate exact gem costs for all Lords Mobile activities and purchases
            </p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calculator Sections */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="speedups" className="w-full">
            <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 mb-6">
              {sections.map((section) => {
                const Icon = section.icon;
                const itemCount = section.items.filter(item => item.quantity > 0).length;
                return (
                  <TabsTrigger 
                    key={section.id} 
                    value={section.id}
                    className="relative flex flex-col items-center gap-1 h-16"
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-xs">{section.name}</span>
                    {itemCount > 0 && (
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-gold">
                        {itemCount}
                      </Badge>
                    )}
                  </TabsTrigger>
                );
              })}
            </TabsList>

            {sections.map((section) => (
              <TabsContent key={section.id} value={section.id} className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <section.icon className="h-5 w-5" />
                      {section.name}
                    </CardTitle>
                    <CardDescription>
                      Select quantities for {section.name.toLowerCase()} items
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {section.items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex-1">
                            <div className="font-medium">{item.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {item.cost.toLocaleString()} gems each
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(section.id, item.id, item.quantity - 1)}
                              disabled={item.quantity === 0}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <Input
                              type="number"
                              min="0"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(section.id, item.id, parseInt(e.target.value) || 0)}
                              className="w-16 text-center"
                            />
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(section.id, item.id, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                Order Summary
              </CardTitle>
              <CardDescription>
                Your selected items and total cost
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedItems.length > 0 ? (
                <>
                  <div className="max-h-60 overflow-y-auto space-y-2">
                    {selectedItems.map((item, index) => (
                      <div key={index} className="flex justify-between items-center text-sm">
                        <div className="flex-1">
                          <div className="font-medium truncate">{item.name}</div>
                          <div className="text-muted-foreground">
                            {item.quantity}x × {item.cost.toLocaleString()}
                          </div>
                        </div>
                        <div className="font-medium">
                          {item.totalCost.toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Total Gems:</span>
                      <span className="text-gold">{totalGems.toLocaleString()}</span>
                    </div>
                    
                    <div className="space-y-2">
                      <Button 
                        onClick={handleWhatsAppQuote}
                        className="w-full bg-green-600 hover:bg-green-700"
                      >
                        <MessageCircle className="mr-2 h-4 w-4" />
                        Quote via WhatsApp
                      </Button>
                      
                      <Button 
                        variant="outline" 
                        onClick={clearAll}
                        className="w-full"
                      >
                        Clear All
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    No items selected yet. Choose items from the tabs above to see your total cost.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
