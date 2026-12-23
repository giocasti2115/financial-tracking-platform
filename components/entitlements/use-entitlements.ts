"use client"

import { useEffect, useState } from "react"
import { PLAN_CHANGED_EVENT, canAccess, getEntitlementMode, isPremium, type FeatureId } from "@/lib/entitlements"

export function useEntitlements() {
  const [includeStored, setIncludeStored] = useState(false)
  const [planVersion, setPlanVersion] = useState(0)

  useEffect(() => {
    if (getEntitlementMode() === "enforce") {
      setIncludeStored(true)
    }

    const handlePlanChanged = () => setPlanVersion((version) => version + 1)
    window.addEventListener(PLAN_CHANGED_EVENT, handlePlanChanged)
    return () => window.removeEventListener(PLAN_CHANGED_EVENT, handlePlanChanged)
  }, [])

  return {
    mode: getEntitlementMode(),
    isPremium: isPremium({ includeStored }),
    canAccess: (feature: FeatureId) => {
      void planVersion
      return canAccess(feature, { includeStored })
    },
  }
}
