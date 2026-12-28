"use client";

import { useEffect, useRef } from "react";
import {
  trackEvent,
  type AnalyticsParams,
  type GA4EventName,
} from "@/lib/analytics/ga4";

interface PageViewTrackerProps {
  event: GA4EventName;
  params?: AnalyticsParams;
}

export function PageViewTracker({ event, params }: PageViewTrackerProps) {
  const firedRef = useRef(false);

  useEffect(() => {
    if (firedRef.current) return;
    firedRef.current = true;
    trackEvent(event, params);
  }, [event, params]);

  return null;
}
