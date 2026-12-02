
import { useEffect, useState } from "react";
import { useVideoPlayer, VideoView } from "expo-video";
import { Pressable, StyleSheet, Text, View } from "react-native";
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
const [currentTime, setCurrentTime] = useState(0);
const [duration, setDuration] = useState(0);
const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const subscription = player.addListener(
      "playingChange",
      ({ isPlaying }) => {
  setIsPlaying(isPlaying);

  if (isPlaying) {
    onPlaybackStart();
  }
}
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
  if (!isActive) {
    player.pause();
  }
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
    <Pressable
      style={styles.playbackButton}
      onPress={() => {
        if (isPlaying) {
          player.pause();
        } else {
          player.play();
        }
      }}
    >
 <Text style={styles.playbackButtonText}>
  {isPlaying ? "Ⅱ" : "▶"}
</Text>
</Pressable>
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
playbackButton: {
  position: "absolute",
  top: "50%",
  alignSelf: "center",
  backgroundColor: "rgba(11, 107, 67, 0.9)",
  width: 64,
  height: 64,
  borderRadius: 32,
  justifyContent: "center",
  alignItems: "center",
},

playbackButtonText: {
  color: "#FFFFFF",
  fontSize: 26,
  fontWeight: "700",
},
});
