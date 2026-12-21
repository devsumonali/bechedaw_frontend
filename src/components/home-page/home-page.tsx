"use client";

import { useEffect, useState } from "react";
import { AiShopping } from "@/components/ai-shopping/ai-shopping";
import { BuyingSteps } from "@/components/buying-steps/buying-steps";
import { CommunityStories } from "@/components/community-stories/community-stories";
import { FeaturedListings, starterListings, type Listing } from "@/components/featured-listings/featured-listings";
import { HomeHero } from "@/components/home-hero/home-hero";
import { MarketplaceCategories } from "@/components/marketplace-categories/marketplace-categories";
import { MarketplaceCta } from "@/components/marketplace-cta/marketplace-cta";
import { SellerPromo } from "@/components/seller-promo/seller-promo";
import { TrustIndicators } from "@/components/trust-indicators/trust-indicators";
import { WhyBechedaw } from "@/components/why-bechedaw/why-bechedaw";

export function HomePage() {
  const [listings,setListings]=useState(starterListings);
  useEffect(()=>{
    const apiUrl=process.env.NEXT_PUBLIC_API_URL??"http://localhost:4000";
    fetch(`${apiUrl}/api/home`).then((res)=>{if(!res.ok)throw new Error("Catalog unavailable");return res.json() as Promise<{success:boolean;data:{featuredProducts:Listing[]}}>}).then((result)=>{if(result.success&&result.data.featuredProducts.length)setListings(result.data.featuredProducts)}).catch(()=>undefined);
  },[]);
  const applyFilter=(query:string,category:string)=>{
    const apiUrl=process.env.NEXT_PUBLIC_API_URL??"http://localhost:4000";
    const params=new URLSearchParams();if(query)params.set("search",query);if(category)params.set("category",category);
    fetch(`${apiUrl}/api/products?${params}`).then((res)=>{if(!res.ok)throw new Error("Catalog unavailable");return res.json() as Promise<{success:boolean;data:Listing[]}>}).then((result)=>{if(result.success)setListings(result.data)}).catch(()=>{
      setListings(starterListings.filter((item)=>`${item.name} ${item.category} ${item.location}`.toLowerCase().includes(query.toLowerCase())&&(!category||item.category.toLowerCase()===category.toLowerCase())));
    });
  };
  return <><HomeHero onSearch={applyFilter}/><TrustIndicators/><MarketplaceCategories/><FeaturedListings listings={listings} onFilter={applyFilter}/><SellerPromo/><BuyingSteps/><WhyBechedaw/><AiShopping/><CommunityStories/><MarketplaceCta/></>;
}
