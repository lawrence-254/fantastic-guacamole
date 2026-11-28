
import { useEffect, useRef, useState } from "react";
import { useVideoPlayer, VideoView } from "expo-video";
import { StyleSheet, Text, View } from "react-native";

type VideoPlayerProps = {
  uri: string;
  isActive: boolean;
  onPlaybackStart: () => void;
};

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

export default function VideoPlayer({
  uri,
  isActive,
  onPlaybackStart,
}: VideoPlayerProps) {
  const player = useVideoPlayer(uri, (instance) => {
  instance.loop = false;
  instance.timeUpdateEventInterval = 0.5;
});
const wasActive = useRef(isActive);
const [currentTime, setCurrentTime] = useState(0);
const [duration, setDuration] = useState(0);

  useEffect(() => {
    const subscription = player.addListener(
      "playingChange",
      ({ isPlaying }) => {
        if (isPlaying) {
          onPlaybackStart();
        }
      },
    );

    return () => subscription.remove();
  }, [player, onPlaybackStart]);
useEffect(() => {
  const subscription = player.addListener(
    "timeUpdate",
    ({ currentTime }) => {
      setCurrentTime(currentTime);
      setDuration(player.duration);
    },
  );

  return () => subscription.remove();
}, [player]);
 useEffect(() => {
  if (wasActive.current && !isActive) {
    player.pause();
  }

  wasActive.current = isActive;
}, [isActive, player]);

  
return (
  <View style={styles.container}>
    <VideoView
      player={player}
      style={styles.video}
      nativeControls
      contentFit="contain"
      allowsPictureInPicture
    />

    <View style={styles.timeContainer}>
      <Text style={styles.timeText}>
        {formatTime(currentTime)} / {formatTime(duration)}
      </Text>
    </View>
  </View>
);

}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: "#000000",
    borderRadius: 12,
    overflow: "hidden",
  },
  video: {
    width: "100%",
    height: "100%",
  },
  timeContainer: {
  position: "absolute",
  bottom: 8,
  right: 10,
  backgroundColor: "rgba(0,0,0,0.7)",
  paddingHorizontal: 8,
  paddingVertical: 4,
  borderRadius: 6,
},
timeText: {
  color: "#FFFFFF",
  fontSize: 11,
  fontWeight: "600",
},
});
