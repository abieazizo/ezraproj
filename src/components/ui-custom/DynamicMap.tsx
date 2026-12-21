"use client";

import dynamic from "next/dynamic";

const DynamicMap = dynamic(() => import("./LeafletMap"), {
  ssr: false,
  loading: () => (
    <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-100 flex items-center justify-center h-[300px]">
      <div className="text-brand-slate text-sm">Loading map&hellip;</div>
    </div>
  ),
});

export default DynamicMap;
