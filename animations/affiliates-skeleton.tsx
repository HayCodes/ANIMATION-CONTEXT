import React from "react";
import { Card, CardContent } from "@/components/ui/card";

const AffiliatesListSkeleton = ({ count = 5 }: { count?: number }) => {
  return (
    <Card className="bg-white rounded-[20px] border border-gray-200 mt-4">
      <CardContent className="p-0">
        <div className="divide-y divide-gray-100">
          {Array.from({ length: count }).map((_, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between px-5 py-4 animate-pulse"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                {/* Avatar skeleton */}
                <div className="h-8 w-8 bg-gray-200 rounded-full flex-shrink-0" />

                <div className="min-w-0 flex-1">
                  {/* Name skeleton */}
                  <div className="h-4 bg-gray-200 rounded w-24 mb-1" />
                  {/* Joined date skeleton */}
                  <div className="h-3 bg-gray-100 rounded w-20" />
                </div>
              </div>

              {/* Amount skeleton */}
              <div className="h-4 bg-gray-200 rounded w-12 flex-shrink-0" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default AffiliatesListSkeleton;
