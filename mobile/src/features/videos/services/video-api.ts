

import { apiRequest } from "../../../services/api";
import type { VideoFeedResponse } from "../types/video";

export function getVideoFeed(
  limit = 20,
  offset = 0,
  search = "",
): Promise<VideoFeedResponse> {
  const params = new URLSearchParams({
    limit: String(limit),
    offset: String(offset),
  });

  if (search.trim()) {
    params.set("search", search.trim());
  }

  return apiRequest<VideoFeedResponse>(
    `/videos?${params.toString()}`,
    { authenticated: false },
  );
}
