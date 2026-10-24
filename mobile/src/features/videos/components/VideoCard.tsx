import { View } from "react-native";

import { ThemedText } from "../../../components/themed-text";
import { API_URL } from "../../../services/api";
import type { Video } from "../types/video";
import VideoPlayer from "./VideoPlayer";
import styles from "./VideoCard.styles";

type VideoCardProps = {
  video: Video;
};

function resolveVideoUrl(uri: string): string {
  if (/^https?:\/\//i.test(uri)) {
    return uri;
  }

  const apiOrigin = API_URL.replace(/\/api\/?$/, "");
  return `${apiOrigin}${uri.startsWith("/") ? uri : `/${uri}`}`;
}

export default function VideoCard({ video }: VideoCardProps) {
  return (
    <View style={styles.card}>
      <VideoPlayer uri={resolveVideoUrl(video.video_url)} />

      <View style={styles.details}>
        <ThemedText type="subtitle">{video.title}</ThemedText>

        <ThemedText themeColor="textSecondary">
          @{video.creator.username}
        </ThemedText>

        {video.description ? (
          <ThemedText numberOfLines={3}>
            {video.description}
          </ThemedText>
        ) : null}
      </View>
    </View>
  );
}
