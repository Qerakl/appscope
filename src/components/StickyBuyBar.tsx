"use client";

import { BuyButton } from "@/components/BuyButton";
import { PriceTag } from "@/components/PriceTag";
import { site } from "@/config/site";

export function StickyBuyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface/95 p-3 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold">{site.productName}</p>
          <PriceTag size="sm" className="mt-0.5" />
        </div>
        <BuyButton source="seo_budget_sticky" className="px-4 py-2.5 text-sm">
          Купить
        </BuyButton>
      </div>
    </div>
  );
}
