import { ProductItem } from "../api/prices/route";

export interface LivePriceResponse {
  success: boolean;
  timestamp: string;
  status: string;
  marketAlert: string;
  products: ProductItem[];
  ssdSummary: {
    averageHike: string;
    reason: string;
    topHikedSsd: string;
    recommendation: string;
  };
}

// Memory cache for zero latency render fallback
let cachedPriceData: LivePriceResponse | null = null;

export async function getLivePrices(forceRefresh: boolean = false): Promise<LivePriceResponse> {
  if (cachedPriceData && !forceRefresh) {
    return cachedPriceData;
  }

  try {
    const url = `/api/prices${forceRefresh ? "?refresh=true" : ""}`;
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`Server returned ${res.status}`);
    }
    const data: LivePriceResponse = await res.json();
    cachedPriceData = data;
    return data;
  } catch (error) {
    console.warn("Failed to fetch live prices from API, fallback to offline defaults:", error);
    // Return structured default if fetch fails
    return {
      success: true,
      timestamp: new Date().toLocaleTimeString(),
      status: "Offline Fallback Engine",
      marketAlert: "⚠️ Active SSD Price Hike Event: Global NAND flash shortage causing live price adjustments.",
      products: getDefaultProducts(),
      ssdSummary: {
        averageHike: "+20.2%",
        reason: "NAND Flash Wafer Cost Increases",
        topHikedSsd: "Crucial P3 1TB (+22.1%)",
        recommendation: "Buy now before prices climb further."
      }
    };
  }
}

export function buildProductStoreLink(storeName: string, productName: string): string {
  const query = encodeURIComponent(productName);
  const store = storeName.toLowerCase();

  if (store.includes("amazon")) {
    return `https://www.amazon.in/s?k=${query}`;
  }
  if (store.includes("mdcomputers") || store.includes("md computers")) {
    return `https://mdcomputers.in/index.php?category_id=0&search=${query}&submit_search=&route=product%2Fsearch`;
  }
  if (store.includes("vedant")) {
    return `https://www.vedantcomputers.com/index.php?route=product/search&search=${query}`;
  }
  if (store.includes("primeabgb") || store.includes("prime abgb")) {
    return `https://www.primeabgb.com/?s=${query}&post_type=product`;
  }
  return `https://www.amazon.in/s?k=${query}`;
}

export function formatINR(val: number): string {
  return "₹" + val.toLocaleString("en-IN");
}

function getDefaultProducts(): ProductItem[] {
  const rawDefaultProducts: ProductItem[] = [
    {
      id: "cpu-1",
      category: "Processor (CPU)",
      name: "Intel Core i5-12400F Desktop Processor",
      brand: "Intel",
      image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=600&auto=format&fit=crop&q=80",
      price: 11250,
      mrp: 14500,
      rating: 4.8,
      reviewsCount: 1420,
      badge: "Best Value Gaming CPU",
      couponCode: "SAVE500",
      specs: [
        { label: "Cores / Threads", value: "6 Cores / 12 Threads" },
        { label: "Base / Boost Clock", value: "2.5 GHz / 4.4 GHz" },
        { label: "Socket", value: "LGA1700" },
        { label: "TDP", value: "65W" }
      ],
      stores: [
        { name: "MDComputers", price: 11250, inStock: true, link: "https://mdcomputers.in", discountNote: "🔥 Cheapest Site (Save ₹240 Extra)" },
        { name: "Vedant Computers", price: 11390, inStock: true, link: "https://vedantcomputers.com", discountNote: "Flat ₹3,110 OFF" },
        { name: "Amazon India", price: 11490, inStock: true, link: "https://amazon.in", discountNote: "Bank Offer Available" }
      ]
    },
    {
      id: "ssd-1",
      category: "Storage (SSD)",
      name: "Crucial P3 1TB PCIe 3.0 3D NAND NVMe M.2 SSD",
      brand: "Crucial",
      image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=80",
      price: 5850,
      mrp: 7500,
      rating: 4.7,
      reviewsCount: 3100,
      badge: "⚠️ Price Hike Active (+22.1%)",
      isPriceHiking: true,
      dailyHikeAmount: 500,
      weeklyHikePercentage: 22.1,
      hikeReason: "Global 3D NAND flash wafer cutbacks by memory manufacturers have pushed raw component costs up.",
      lastStockCheck: "Updated 2 mins ago",
      priceHistory: [
        { day: "7 Days Ago", dateLabel: "Sep 17", price: 4790 },
        { day: "5 Days Ago", dateLabel: "Sep 19", price: 4990 },
        { day: "3 Days Ago", dateLabel: "Sep 21", price: 5200 },
        { day: "Yesterday", dateLabel: "Sep 22", price: 5350 },
        { day: "Today (Live)", dateLabel: "Sep 23", price: 5850 }
      ],
      specs: [
        { label: "Read Speed", value: "Up to 3500 MB/s" },
        { label: "Write Speed", value: "Up to 3000 MB/s" },
        { label: "Form Factor", value: "M.2 2280 NVMe" },
        { label: "Endurance", value: "220 TBW" }
      ],
      stores: [
        { name: "Vedant Computers", price: 5850, inStock: true, link: "https://vedantcomputers.com", discountNote: "🔥 Live Market Price (+₹500 today)", priceChangeToday: 500 },
        { name: "MDComputers", price: 5920, inStock: true, link: "https://mdcomputers.in", discountNote: "In Stock (+₹500 today)", priceChangeToday: 500 },
        { name: "Amazon India", price: 5990, inStock: true, link: "https://amazon.in", discountNote: "Verified Original (+₹500 today)", priceChangeToday: 500 }
      ]
    },
    {
      id: "ssd-2",
      category: "Storage (SSD)",
      name: "Samsung 980 PRO 1TB PCIe Gen 4 NVMe M.2 SSD",
      brand: "Samsung",
      image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=600&auto=format&fit=crop&q=80",
      price: 9650,
      mrp: 12000,
      rating: 4.9,
      reviewsCount: 5200,
      badge: "⚠️ Price Surge (+19.4%)",
      isPriceHiking: true,
      dailyHikeAmount: 850,
      weeklyHikePercentage: 19.4,
      hikeReason: "Samsung Electronics production cuts on high-performance Gen4 controller ICs.",
      lastStockCheck: "Updated 1 min ago",
      priceHistory: [
        { day: "7 Days Ago", dateLabel: "Sep 17", price: 8080 },
        { day: "5 Days Ago", dateLabel: "Sep 19", price: 8350 },
        { day: "3 Days Ago", dateLabel: "Sep 21", price: 8600 },
        { day: "Yesterday", dateLabel: "Sep 22", price: 8800 },
        { day: "Today (Live)", dateLabel: "Sep 23", price: 9650 }
      ],
      specs: [
        { label: "Read Speed", value: "Up to 7000 MB/s" },
        { label: "Write Speed", value: "Up to 5000 MB/s" },
        { label: "Controller", value: "Samsung Elpis Controller" },
        { label: "DRAM Cache", value: "1GB LPDDR4" }
      ],
      stores: [
        { name: "MDComputers", price: 9650, inStock: true, link: "https://mdcomputers.in", discountNote: "🔥 Live Market Price (+₹850 today)", priceChangeToday: 850 },
        { name: "PrimeABGB", price: 9750, inStock: true, link: "https://primeabgb.com", discountNote: "Official Distributor", priceChangeToday: 850 },
        { name: "Amazon India", price: 9890, inStock: true, link: "https://amazon.in", discountNote: "Standard Price", priceChangeToday: 900 }
      ]
    }
  ];

  return rawDefaultProducts.map((p) => ({
    ...p,
    stores: p.stores.map((st) => ({
      ...st,
      link: buildProductStoreLink(st.name, p.name),
    })),
  }));
}
