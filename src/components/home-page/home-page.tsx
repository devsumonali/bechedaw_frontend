"use client";

import { useEffect, useState } from "react";
import { AiShopping } from "@/components/ai-shopping/ai-shopping";
import { BuyingSteps } from "@/components/buying-steps/buying-steps";
import { CommunityStories, type CommunityStory } from "@/components/community-stories/community-stories";
import { FeaturedListings, starterListings, type Listing } from "@/components/featured-listings/featured-listings";
import { HomeHero } from "@/components/home-hero/home-hero";
import { MarketplaceCategories, starterCategories, type MarketplaceCategory } from "@/components/marketplace-categories/marketplace-categories";
import { MarketplaceCta } from "@/components/marketplace-cta/marketplace-cta";
import { SellerPromo } from "@/components/seller-promo/seller-promo";
import { TrustIndicators } from "@/components/trust-indicators/trust-indicators";
import { WhyBechedaw } from "@/components/why-bechedaw/why-bechedaw";

export function HomePage() {
  const [listings,setListings]=useState(starterListings);
  const [categories,setCategories]=useState(starterCategories);
  const [loading,setLoading]=useState(true);
  const [stories,setStories]=useState<CommunityStory[]>([]);
  useEffect(()=>{
    const apiUrl=process.env.NEXT_PUBLIC_API_URL??"http://localhost:4000";
    fetch(`${apiUrl}/api/home`).then((res)=>{if(!res.ok)throw new Error("Catalog unavailable");return res.json() as Promise<{success:boolean;data:{categories:MarketplaceCategory[];featuredProducts:Listing[];testimonials:CommunityStory[]}}>}).then((result)=>{if(result.success){setCategories(result.data.categories);setListings(result.data.featuredProducts);setStories(result.data.testimonials)}}).catch(()=>undefined).finally(()=>setLoading(false));
  },[]);
  const applyFilter=(query:string,category:string)=>{
    setLoading(true);
    const apiUrl=process.env.NEXT_PUBLIC_API_URL??"http://localhost:4000";
    const params=new URLSearchParams();if(query)params.set("search",query);if(category)params.set("category",category);
    fetch(`${apiUrl}/api/products?${params}`).then((res)=>{if(!res.ok)throw new Error("Catalog unavailable");return res.json() as Promise<{success:boolean;data:Listing[]}>}).then((result)=>{if(result.success)setListings(result.data)}).catch(()=>{
      setListings(starterListings.filter((item)=>`${item.name} ${item.category} ${item.location}`.toLowerCase().includes(query.toLowerCase())&&(!category||item.category.toLowerCase()===category.toLowerCase())));
    }).finally(()=>setLoading(false));
  };
  return <><HomeHero onSearch={applyFilter}/><TrustIndicators/><MarketplaceCategories categories={categories}/><FeaturedListings listings={listings} loading={loading} onFilter={applyFilter}/><SellerPromo/><BuyingSteps/><WhyBechedaw/><AiShopping/><CommunityStories stories={stories}/><MarketplaceCta/></>;
}
