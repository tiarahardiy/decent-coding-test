/** @format */

"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Check,
  Trash2,
  Plus,
  Monitor,
  Armchair,
  Table,
  Lamp,
  Coffee,
  Leaf,
  ChevronRight,
  Info,
  DollarSign,
  X,
  CreditCard,
  ShoppingBag,
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- Types ---

type MainCategory = "desks" | "chairs" | "accessories";
type ExtraCategory = "coffee" | "outdoor" | "relax" | "garage";
type Category = MainCategory | ExtraCategory;

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: Category;
  visualType: string;
}

// --- Data ---

const PRODUCTS: Product[] = [
  // Desks
  {
    id: "desk-1",
    name: "Minimalist Wooden Desk",
    price: 25,
    description: "Solid oak with a natural finish. Perfect for deep work.",
    category: "desks",
    visualType: "wood",
  },
  {
    id: "desk-2",
    name: "Ergonomic Standing Desk",
    price: 45,
    description: "Adjustable height with memory settings. Stay active.",
    category: "desks",
    visualType: "standing",
  },

  // Chairs
  {
    id: "chair-1",
    name: "Classic Mesh Task Chair",
    price: 15,
    description: "Breathable mesh back with lumbar support.",
    category: "chairs",
    visualType: "mesh",
  },
  {
    id: "chair-2",
    name: "Premium Executive Chair",
    price: 35,
    description: "High-back vegan leather with 4D armrests.",
    category: "chairs",
    visualType: "executive",
  },

  // Accessories (Workspace)
  {
    id: "acc-dual-monitor",
    name: 'Dual 27" 4K Monitors',
    price: 20,
    description: "Double the screen real estate.",
    category: "accessories",
    visualType: "monitor-dual",
  },
  {
    id: "acc-triple-monitor",
    name: 'Triple 27" 4K Monitors',
    price: 35,
    description: "The ultimate panoramic viewing experience.",
    category: "accessories",
    visualType: "monitor-triple",
  },
  {
    id: "acc-lamp",
    name: "Designer Desk Lamp",
    price: 5,
    description: "Warm LED lighting with dimmable control.",
    category: "accessories",
    visualType: "lamp",
  },
  {
    id: "acc-plant",
    name: "Tropical Indoor Plant",
    price: 3,
    description: "A touch of Bali nature for your home office.",
    category: "accessories",
    visualType: "plant",
  },

  // Perks / Extra Slots
  {
    id: "perk-espresso",
    name: "Espresso Machine",
    price: 15,
    description: "Professional grade extraction.",
    category: "coffee",
    visualType: "perk-coffee",
  },
  {
    id: "perk-surf",
    name: "Custom Surfboard",
    price: 12,
    description: "Shaped in Canggu. Any size.",
    category: "outdoor",
    visualType: "perk-surf",
  },
  {
    id: "perk-moto",
    name: "NMax 155cc Scooter",
    price: 45,
    description: "The local nomad transport.",
    category: "outdoor",
    visualType: "perk-moto",
  },
  {
    id: "perk-beanbag",
    name: "Oversized Bean Bag",
    price: 8,
    description: "Perfect for reading/chilling.",
    category: "relax",
    visualType: "perk-beanbag",
  },
  {
    id: "perk-tools",
    name: "Tech Tool Shelf",
    price: 10,
    description: "Handy storage for cables & tools.",
    category: "garage",
    visualType: "perk-tools",
  },
];

// --- Sub-components (Visuals) ---

const OrderSummary = ({
  isOpen,
  onClose,
  desk,
  chair,
  accessories,
  total,
}: {
  isOpen: boolean;
  onClose: () => void;
  desk: Product;
  chair: Product;
  accessories: Product[];
  total: number;
}) => (
  <AnimatePresence>
    {isOpen && (
      <>
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
        />

        {/* Sidebar */}
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white z-[101] shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="p-8 border-b border-neutral-100 flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-medium tracking-tight">
                Your Custom Setup
              </h2>
              <p className="text-xs text-neutral-400 font-bold uppercase tracking-widest">
                Order Summary
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full hover:bg-neutral-100 flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5 text-neutral-400" />
            </button>
          </div>

          {/* Item List */}
          <div className="flex-1 overflow-y-auto p-8 space-y-8">
            {/* Main Gear */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                Core Equipment
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center bg-neutral-50 p-4 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm">
                      <Table className="w-4 h-4 text-neutral-400" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">{desk.name}</div>
                      <div className="text-[10px] text-neutral-400 font-medium">
                        Monthly Rental
                      </div>
                    </div>
                  </div>
                  <div className="font-mono font-bold text-sm">
                    ${desk.price}
                  </div>
                </div>

                <div className="flex justify-between items-center bg-neutral-50 p-4 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm">
                      <Armchair className="w-4 h-4 text-neutral-400" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">{chair.name}</div>
                      <div className="text-[10px] text-neutral-400 font-medium">
                        Monthly Rental
                      </div>
                    </div>
                  </div>
                  <div className="font-mono font-bold text-sm">
                    ${chair.price}
                  </div>
                </div>
              </div>
            </div>

            {/* Accessories & Perks */}
            {accessories.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                  Add-ons & Perks
                </h3>
                <div className="space-y-3">
                  {accessories.map((acc) => (
                    <div
                      key={acc.id}
                      className="flex justify-between items-center border-b border-neutral-100 pb-3 last:border-0"
                    >
                      <div className="text-sm text-neutral-600">{acc.name}</div>
                      <div className="font-mono font-bold text-sm">
                        ${acc.price}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bali Tax / Fees (Fake but adds flavor) */}
            <div className="p-6 bg-teal-500/5 rounded-2xl space-y-3 border border-teal-500/10">
              <div className="flex justify-between text-xs font-medium">
                <span className="text-neutral-500">Service Fee</span>
                <span className="text-teal-600">INCLUDED</span>
              </div>
              <div className="flex justify-between text-xs font-medium">
                <span className="text-neutral-500">Delivery & Setup</span>
                <span className="text-teal-600">FREE</span>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-8 border-t border-neutral-100 bg-[#FAFAFA] space-y-6">
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                  Total Monthly Investment
                </div>
                <div className="text-4xl font-medium tracking-tighter">
                  ${total}
                </div>
              </div>
              <div className="text-right pb-1">
                <div className="text-[10px] font-bold uppercase tracking-widest text-teal-600">
                  Bali ID Included
                </div>
              </div>
            </div>

            <button className="w-full py-5 bg-teal-500 hover:bg-teal-600 text-white rounded-2xl font-bold uppercase tracking-widest text-sm transition-all flex items-center justify-center gap-3 shadow-xl shadow-teal-500/20 group">
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Confirm Rental Setup
            </button>
            <p className="text-[10px] text-center text-neutral-400">
              By clicking &quot;Confirm&quot;, we&apos;ll schedule a delivery
              slot within 24 hours. No payment taken today.
            </p>
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

const Hotspot = ({
  label,
  active,
  onClick,
  className,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
  className?: string;
}) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={cn(
      "absolute flex items-center gap-1.5 px-3 py-1.5 rounded-full border shadow-sm transition-all text-[10px] font-bold uppercase tracking-wider z-40 backdrop-blur-md",
      active
        ? "bg-teal-500 border-teal-400 text-white shadow-teal-500/20"
        : "bg-white/80 border-neutral-200 text-neutral-500 hover:border-neutral-400",
      className,
    )}
  >
    {active ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
    {active ? label.replace("+ ", "") : label}
  </motion.button>
);

const WorkspacePreview = ({
  desk,
  chair,
  accessories,
  onHotspotClick,
}: {
  desk: Product;
  chair: Product;
  accessories: Product[];
  onHotspotClick: (cat: Category) => void;
}) => {
  const hasDualMonitors = accessories.some(
    (a) => a.visualType === "monitor-dual",
  );
  const hasTripleMonitors = accessories.some(
    (a) => a.visualType === "monitor-triple",
  );
  const hasLamp = accessories.some((a) => a.visualType === "lamp");
  const hasPlant = accessories.some((a) => a.visualType === "plant");

  const monitorText = hasTripleMonitors
    ? "Triple Monitor"
    : hasDualMonitors
      ? "Dual Monitor"
      : "Monitor Setup";

  return (
    <div className="relative w-full aspect-[2/1] bg-white rounded-[40px] overflow-hidden shadow-2xl border border-neutral-100 flex items-center justify-center group/canvas">
      {/* Blueprint Grid Lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]" />

      {/* Background Decor */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-teal-50 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-amber-50 rounded-full blur-[120px]" />
      </div>

      <div className="relative w-[90%] h-[80%] mt-8">
        {/* Interaction Hotspots */}
        <Hotspot
          label="+ Add Monitor!"
          active={hasDualMonitors || hasTripleMonitors}
          onClick={() => onHotspotClick("accessories")}
          className="top-[10%] left-1/2 -translate-x-1/2"
        />
        <Hotspot
          label="+ Place a Plant!"
          active={hasPlant}
          onClick={() => onHotspotClick("accessories")}
          className="top-[30%] right-[15%]"
        />
        <Hotspot
          label="+ Desk Light"
          active={hasLamp}
          onClick={() => onHotspotClick("accessories")}
          className="top-[35%] left-[15%]"
        />

        {/* Floor Line */}
        <div className="absolute bottom-4 left-[5%] right-[5%] h-px bg-neutral-200" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[110%] h-32 bg-gradient-to-t from-neutral-50/50 to-transparent pointer-events-none" />

        {/* Chair */}
        <motion.div
          key={chair.id}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 drop-shadow-2xl"
        >
          {chair.visualType === "mesh" ? (
            <div className="w-56 h-72 relative flex flex-col items-center">
              <div className="w-48 h-56 bg-neutral-800 rounded-t-[3rem] border-4 border-neutral-700 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,rgba(255,255,255,0.2)_1px,transparent_1px)] bg-[size:12px_12px]" />
              </div>
              <div className="w-52 h-14 bg-neutral-900 rounded-b-2xl -mt-4 z-10" />
              <div className="w-10 h-24 bg-neutral-800 -mt-2" />
              <div className="w-40 h-5 bg-neutral-900 rounded-full" />
            </div>
          ) : (
            <div className="w-60 h-80 relative flex flex-col items-center">
              <div className="w-52 h-64 bg-neutral-900 rounded-t-3xl border-x-[10px] border-t-[10px] border-neutral-800 shadow-inner" />
              <div className="w-56 h-16 bg-neutral-900 rounded-b-xl -mt-4 z-10" />
              <div className="w-12 h-28 bg-neutral-800 -mt-2" />
              <div className="w-44 h-6 bg-neutral-900 rounded-full" />
            </div>
          )}
        </motion.div>

        {/* Desk */}
        <motion.div
          key={desk.id}
          initial={{ scaleX: 0.8, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          className="absolute bottom-12 left-0 right-0 z-20 flex flex-col items-center"
        >
          <div
            className={cn(
              "h-10 rounded-xl shadow-xl w-full relative z-10",
              desk.visualType === "wood"
                ? "bg-orange-100 border-2 border-orange-200"
                : "bg-neutral-100 border-2 border-neutral-300",
            )}
          >
            <div className="absolute inset-0 opacity-10 bg-[linear-gradient(90deg,transparent,rgba(0,0,0,0.1),transparent)]" />
          </div>

          <div className="flex justify-between w-[95%] -mt-2 h-56">
            <div
              className={cn(
                "w-8 rounded-b-xl shadow-inner",
                desk.visualType === "wood" ? "bg-orange-200" : "bg-neutral-300",
              )}
            />
            <div
              className={cn(
                "w-8 rounded-b-xl shadow-inner",
                desk.visualType === "wood" ? "bg-orange-200" : "bg-neutral-300",
              )}
            />
          </div>

          {/* Monitors */}
          <AnimatePresence>
            {(hasDualMonitors || hasTripleMonitors) && (
              <motion.div
                initial={{ y: -30, opacity: 0, scale: 0.95 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: -30, opacity: 0, scale: 0.95 }}
                className="absolute top-[-110px] left-1/2 -translate-x-1/2 flex gap-3 z-20"
              >
                {[...Array(hasTripleMonitors ? 3 : 2)].map((_, i) => (
                  <div
                    key={i}
                    className="w-48 h-28 bg-neutral-900 rounded-lg border-4 border-neutral-800 flex items-center justify-center relative shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
                  >
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-5 h-8 bg-neutral-800" />
                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-16 h-2 bg-neutral-900 rounded-full" />
                    <div className="w-full h-full opacity-5 bg-gradient-to-tr from-white to-transparent" />
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Lamp */}
          <AnimatePresence>
            {hasLamp && (
              <motion.div
                initial={{ x: -20, opacity: 0, rotate: -5 }}
                animate={{ x: 0, opacity: 1, rotate: 0 }}
                exit={{ x: -20, opacity: 0 }}
                className="absolute top-[-100px] left-[12%] z-20"
              >
                <div className="w-24 h-28 relative">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-16 h-3 bg-neutral-300 rounded-full" />
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-1.5 h-20 bg-neutral-400 rotate-[15deg] origin-bottom" />
                  <div className="absolute top-0 right-0 w-20 h-12 bg-teal-500 rounded-full flex items-center justify-center shadow-lg">
                    <div className="w-16 h-8 bg-teal-100/30 rounded-full blur-md" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Plant */}
          <AnimatePresence>
            {hasPlant && (
              <motion.div
                initial={{ x: 20, opacity: 0, scale: 0.8 }}
                animate={{ x: 0, opacity: 1, scale: 1 }}
                exit={{ x: 20, opacity: 0 }}
                className="absolute top-[-90px] right-[8%] z-20"
              >
                <div className="relative flex flex-col items-center">
                  <div className="flex gap-[-5px]">
                    <div className="w-8 h-20 bg-emerald-500 rounded-full rotate-[-20deg] -translate-x-2" />
                    <div className="w-10 h-24 bg-emerald-600 rounded-full -translate-y-4" />
                    <div className="w-8 h-20 bg-emerald-500 rounded-full rotate-[20deg] translate-x-2" />
                  </div>
                  <div className="w-14 h-14 bg-orange-200 border-2 border-orange-300 rounded-b-2xl rounded-t-sm -mt-4 shadow-md" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

// --- Main Page ---

export default function WorkspaceBuilderPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("desks");
  const [isSummaryOpen, setIsSummaryOpen] = useState(false);
  const [selectedDesk, setSelectedDesk] = useState<Product>(
    PRODUCTS.find((p) => p.id === "desk-1")!,
  );
  const [selectedChair, setSelectedChair] = useState<Product>(
    PRODUCTS.find((p) => p.id === "chair-1")!,
  );
  const [selectedAccessories, setSelectedAccessories] = useState<Product[]>([]);

  const toggleProduct = (item: Product) => {
    if (item.category === "desks") {
      setSelectedDesk(item);
      return;
    }
    if (item.category === "chairs") {
      setSelectedChair(item);
      return;
    }

    setSelectedAccessories((prev) => {
      // Mutually exclusive logic for monitors
      if (item.visualType.includes("monitor")) {
        const others = prev.filter((a) => !a.visualType.includes("monitor"));
        const exists = prev.find((a) => a.id === item.id);
        return exists ? others : [...others, item];
      }

      const exists = prev.find((a) => a.id === item.id);
      if (exists) {
        return prev.filter((a) => a.id !== item.id);
      } else {
        return [...prev, item];
      }
    });
  };

  const totalMonthly = useMemo(() => {
    const accTotal = selectedAccessories.reduce((sum, a) => sum + a.price, 0);
    return selectedDesk.price + selectedChair.price + accTotal;
  }, [selectedDesk, selectedChair, selectedAccessories]);

  const mainCategories = ["desks", "chairs", "accessories"] as MainCategory[];
  const extraCategories: {
    id: ExtraCategory;
    label: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: "coffee",
      label: "Coffee Station",
      icon: <Coffee className="w-4 h-4" />,
    },
    {
      id: "outdoor",
      label: "Outdoor Gear",
      icon: <DollarSign className="w-4 h-4" />,
    }, // Swapping for better visual
    { id: "relax", label: "Relax Zone", icon: <Leaf className="w-4 h-4" /> },
    {
      id: "garage",
      label: "Garage Space",
      icon: <Table className="w-4 h-4" />,
    },
  ];

  return (
    <main className="min-h-screen bg-[#FDFDFD] text-neutral-900 font-sans p-6 md:p-12">
      <div className="max-w-[1440px] mx-auto space-y-16">
        {/* Header Section */}
        <header className="text-center space-y-6 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1.5 bg-teal-500/10 text-teal-700 rounded-full text-xs font-bold uppercase tracking-widest"
          >
            Create Your Perfect Setup
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-7xl font-medium tracking-tight"
          >
            Design Your{" "}
            <span className="font-serif italic border-b-4 border-teal-500/20">
              Workspace!
            </span>
          </motion.h1>
        </header>

        {/* Global Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Controls - Following the Sketch Style Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white rounded-[32px] border border-neutral-100 shadow-sm overflow-hidden">
              {/* Tabs Sidebar style */}
              <div className="flex border-b border-neutral-50 overflow-x-auto no-scrollbar">
                {mainCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                      "flex-1 py-4 px-6 text-sm capitalize font-bold transition-colors whitespace-nowrap",
                      activeCategory === cat
                        ? "bg-white text-teal-600"
                        : "bg-neutral-50 text-neutral-400",
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="p-4 space-y-2">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="space-y-2"
                  >
                    {PRODUCTS.filter((p) => p.category === activeCategory).map(
                      (item) => {
                        const isSelected =
                          activeCategory === "accessories"
                            ? selectedAccessories.some((a) => a.id === item.id)
                            : activeCategory === "desks"
                              ? selectedDesk.id === item.id
                              : selectedChair.id === item.id;

                        return (
                          <button
                            key={item.id}
                            onClick={() => toggleProduct(item)}
                            className={cn(
                              "w-full flex items-center gap-3 p-4 rounded-2xl border transition-all text-left group",
                              isSelected
                                ? "bg-teal-500 text-white border-teal-400 shadow-lg shadow-teal-500/20"
                                : "bg-white border-neutral-100 hover:border-neutral-200",
                            )}
                          >
                            <div
                              className={cn(
                                "w-8 h-8 rounded-lg flex items-center justify-center transition-colors shadow-sm",
                                isSelected
                                  ? "bg-white/20"
                                  : "bg-neutral-50 group-hover:bg-neutral-100",
                              )}
                            >
                              {activeCategory === "desks" ? (
                                <Table className="w-4 h-4" />
                              ) : (
                                <Armchair className="w-4 h-4" />
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="text-[13px] font-bold leading-tight">
                                {item.name}
                              </div>
                              <div
                                className={cn(
                                  "text-[10px] font-medium",
                                  isSelected
                                    ? "text-teal-50"
                                    : "text-neutral-400",
                                )}
                              >
                                ${item.price}/mo
                              </div>
                            </div>
                            {isSelected && (
                              <Check className="w-4 h-4 shrink-0" />
                            )}
                          </button>
                        );
                      },
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Ready to Rent Section */}
            <div className="bg-neutral-900 rounded-[32px] p-8 text-center space-y-6 shadow-2xl relative overflow-hidden group">
              <div className="relative z-10 space-y-2">
                <div className="text-neutral-400 text-[10px] font-bold uppercase tracking-[0.3em]">
                  Ready to Rent?
                </div>
                <div className="text-3xl font-medium text-white tracking-tighter tabular-nums">
                  ${totalMonthly}
                  <span className="text-lg opacity-50">/mo</span>
                </div>
                <button
                  onClick={() => setIsSummaryOpen(true)}
                  className="w-full py-4 bg-teal-500 hover:bg-teal-400 text-white rounded-2xl font-bold uppercase tracking-widest text-xs transition-transform active:scale-95 shadow-lg shadow-teal-500/20"
                >
                  Rent Your Setup!
                </button>
              </div>
              {/* Animated Background Pulse */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-teal-500/10 blur-[80px] rounded-full animate-pulse pointer-events-none" />
            </div>
          </div>

          {/* Center Column: The Visual Canvas */}
          <div className="lg:col-span-8">
            <WorkspacePreview
              desk={selectedDesk}
              chair={selectedChair}
              accessories={selectedAccessories}
              onHotspotClick={(cat) => setActiveCategory(cat as MainCategory)}
            />
          </div>
        </div>

        {/* Bottom Perk Sections (The Grid from the Sketch) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {extraCategories.map((extra) => (
            <div
              key={extra.id}
              className="bg-white rounded-[32px] p-6 border border-neutral-100 shadow-sm space-y-6"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-neutral-50 flex items-center justify-center text-neutral-400">
                  {extra.icon}
                </div>
                <h3 className="text-lg font-medium tracking-tight">
                  {extra.label}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {PRODUCTS.filter((p) => p.category === extra.id).map((item) => {
                  const isSelected = selectedAccessories.some(
                    (a) => a.id === item.id,
                  );
                  return (
                    <button
                      key={item.id}
                      onClick={() => toggleProduct(item)}
                      className={cn(
                        "flex items-center justify-between p-4 rounded-2xl border transition-all text-left",
                        isSelected
                          ? "bg-teal-50 border-teal-200 ring-1 ring-teal-200"
                          : "bg-white border-neutral-50 hover:border-neutral-200",
                      )}
                    >
                      <span className="text-xs font-bold text-neutral-700">
                        {item.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold text-neutral-400">
                          ${item.price}
                        </span>
                        <div
                          className={cn(
                            "w-5 h-5 rounded-full flex items-center justify-center transition-colors",
                            isSelected
                              ? "bg-teal-500 text-white"
                              : "bg-neutral-100 text-neutral-400",
                          )}
                        >
                          {isSelected ? (
                            <Check className="w-3 h-3" />
                          ) : (
                            <Plus className="w-3 h-3" />
                          )}
                        </div>
                      </div>
                    </button>
                  );
                })}
                {PRODUCTS.filter((p) => p.category === extra.id).length ===
                  0 && (
                  <div className="h-20 border-2 border-dashed border-neutral-50 rounded-2xl flex items-center justify-center text-[10px] text-neutral-300 font-bold uppercase tracking-widest">
                    Coming Soon
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Order Summary Modal */}
      <OrderSummary
        isOpen={isSummaryOpen}
        onClose={() => setIsSummaryOpen(false)}
        desk={selectedDesk}
        chair={selectedChair}
        accessories={selectedAccessories}
        total={totalMonthly}
      />
    </main>
  );
}
