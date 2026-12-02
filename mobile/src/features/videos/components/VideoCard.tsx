import { memo } from "react";
import { Image, View } from "react-native";

import { ThemedText } from "../../../components/themed-text";
import { API_URL } from "../../../services/api";
import type { Video } from "../types/video";
import VideoPlayer from "./VideoPlayer";
import styles from "./VideoCard.styles";

type VideoCardProps = {
  video: Video;
  isActive: boolean;
  onPlaybackStart: (videoId: number) => void;
};

function resolveVideoUrl(uri: string): string {
  if (/^https?:\/\//i.test(uri)) {
    return uri;
  }

  const apiOrigin = API_URL.replace(/\/api\/?$/, "");
  return `${apiOrigin}${uri.startsWith("/") ? uri : `/${uri}`}`;
}
function formatUploadDate(date: string): string {
  return new Date(date).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
function VideoCard({ video, isActive,onPlaybackStart, }: VideoCardProps) {
  const avatarUrl = video.creator.avatar_url
    ? resolveVideoUrl(video.creator.avatar_url)
    : null;

return (
  <View style={styles.card}>
    <VideoPlayer
      uri={resolveVideoUrl(video.video_url)}
      isActive={isActive}
      onPlaybackStart={() => onPlaybackStart(video.id)}
    />

    <View style={styles.details}>
      <ThemedText type="subtitle" style={styles.title}>
        {video.title}
      </ThemedText>

      <View style={styles.creatorRow}>
        {avatarUrl ? (
          <Image source={{ uri: avatarUrl }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarFallback}>
            <ThemedText style={{ color: "#FFFFFF", fontWeight: "700" }}>
              {video.creator.display_name.charAt(0).toUpperCase()}
            </ThemedText>
          </View>
        )}

        <View style={styles.creatorInfo}>
          <ThemedText style={styles.creatorName}>
            {video.creator.display_name}
          </ThemedText>

          <ThemedText style={styles.username}>
            @{video.creator.username}
          </ThemedText>
        </View>
      </View>

      <ThemedText style={styles.postedAt}>
        Posted on {formatUploadDate(video.created_at)}
      </ThemedText>

      {video.description ? (
        <ThemedText style={styles.description} numberOfLines={3}>
          {video.description}
        </ThemedText>
      ) : null}
    </View>
  </View>
);
}

export default memo(VideoCard);
