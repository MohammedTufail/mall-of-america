import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { BusinessType } from "../types";

interface BusinessTypeContextValue {
  activeFilter: BusinessType;
  setActiveFilter: (filter: BusinessType) => void;
}

export const BusinessTypeContext = createContext<BusinessTypeContextValue>({
  activeFilter: "all",
  setActiveFilter: () => undefined,
});

export function BusinessTypeProvider({ children }: { children: ReactNode }) {
  const [activeFilter, setActiveFilter] = useState<BusinessType>("all");

  return (
    <BusinessTypeContext.Provider value={{ activeFilter, setActiveFilter }}>
      {children}
    </BusinessTypeContext.Provider>
  );
}

export function useBusinessType() {
  return useContext(BusinessTypeContext);
}
