import { useCallback,useRef, useState } from "react";
import { useFocusEffect } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  View,
} from "react-native";

import { ThemedText } from "../../../components/themed-text";
import { getVideoFeed } from "../services/video-api";
import type { Video } from "../types/video";
import VideoCard from "./VideoCard";
import styles from "./VideoFeed.styles";

const PAGE_SIZE = 10;
type VideoFeedProps = {
  searchTerm: string;
};

export default function VideoFeed({ searchTerm }: VideoFeedProps){
  const [videos, setVideos] = useState<Video[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [activeVideoId, setActiveVideoId] = useState<number | null>(null);

const viewabilityConfig = useRef({
  viewAreaCoveragePercentThreshold: 70,
}).current;
 
const onViewableItemsChanged = useRef(
  ({ viewableItems }: { viewableItems: Array<{ item: Video; isViewable: boolean }> }) => {
    const visibleVideo = viewableItems.find(
      (item) => item.isViewable,
    );

    setActiveVideoId((currentId) => {
      const nextId = visibleVideo?.item.id ?? null;
      return currentId === nextId ? currentId : nextId;
    });
  },
).current;
  const loadVideos = useCallback(async (refresh = false) => {
    if (refresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    setError(null);

    try {
      const response = await getVideoFeed(PAGE_SIZE, 0, searchTerm);
      setVideos(response.items);
      setTotal(response.total);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load videos.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [searchTerm]);

  const loadMoreVideos = useCallback(async () => {
    if (loadingMore || loading || refreshing || videos.length >= total) {
      return;
    }

    setLoadingMore(true);

    try {
      const response = await getVideoFeed(
  PAGE_SIZE,
  videos.length,
  searchTerm,
);

      setVideos((current) => {
        const existingIds = new Set(current.map((video) => video.id));
        const newVideos = response.items.filter(
          (video) => !existingIds.has(video.id),
        );

        return [...current, ...newVideos];
      });

      setTotal(response.total);
    } catch {
      setError("Could not load more videos. Please try again.");
    } finally {
      setLoadingMore(false);
    }
  }, [loadingMore, loading, refreshing, videos.length, total, searchTerm]);

 useFocusEffect(
  useCallback(() => {
    const timeout = setTimeout(() => {
      void loadVideos();
    }, 350);

    return () => clearTimeout(timeout);
  }, [loadVideos]),
);
useFocusEffect(
  useCallback(() => {
    return () => {
      setActiveVideoId(null);
    };
  }, []),
);
  if (loading && !refreshing) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#0B6B43" />
        <ThemedText>Loading videos...</ThemedText>
      </View>
    );
  }

  if (error && videos.length === 0) {
    return (
      <View style={styles.center}>
        <ThemedText>{error}</ThemedText>
        <Pressable
          style={styles.retryButton}
          onPress={() => void loadVideos()}
        >
          <ThemedText style={styles.retryText}>Try again</ThemedText>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
    {searchTerm.trim().length > 0 && (
      <ThemedText
        style={{
          color: "#6B7280",
          fontSize: 13,
          paddingHorizontal: 16,
          paddingVertical: 10,
        }}
      >
        {total === 0
          ? `No videos found for "${searchTerm}"`
          : `${total} ${total === 1 ? "video" : "videos"} found`}
      </ThemedText>
    )}
      <FlatList
        data={videos}
        extraData={activeVideoId}
        viewabilityConfig={viewabilityConfig}
        onViewableItemsChanged={onViewableItemsChanged}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => <VideoCard video={item}  isActive={activeVideoId === item.id} onPlaybackStart={(videoId) => setActiveVideoId(videoId)}/>}
        onEndReached={() => void loadMoreVideos()}
        onEndReachedThreshold={0.5}
        contentContainerStyle={[
          styles.listContent,
          videos.length === 0 && styles.emptyList,
        ]}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => void loadVideos(true)}
            tintColor="#0B6B43"
          />
        }
        ListEmptyComponent={
  <View style={styles.center}>
    <ThemedText type="subtitle">
      {searchTerm.trim() ? "No matching videos" : "No videos yet"}
    </ThemedText>

    <ThemedText themeColor="textSecondary">
      {searchTerm.trim()
        ? `Try another search term instead of "${searchTerm}".`
        : "Videos from the RawReel community will appear here."}
    </ThemedText>
  </View>
}
        ListFooterComponent={
          loadingMore ? (
            <ActivityIndicator
              size="small"
              color="#0B6B43"
              style={{ padding: 20 }}
            />
          ) : error ? (
            <Pressable
              style={styles.retryButton}
              onPress={() => void loadMoreVideos()}
            >
              <ThemedText style={styles.retryText}>Load more videos</ThemedText>
            </Pressable>
          ) : videos.length > 0&&videos.length>=total?(
            <ThemedText
            style={{
              color: "#6B7280",
              textAlign: "center",
              padding: 20,
              fontSize: 13,
            }}>
              You have reached the end.
            </ThemedText>
          ) :null
        }
      />
    </View>
  );
}