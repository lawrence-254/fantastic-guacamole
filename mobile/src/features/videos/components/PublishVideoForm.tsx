import { useState } from "react";
import * as DocumentPicker from "expo-document-picker";
import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

import { uploadVideo } from "../services/upload-video";
import type { UploadVideoInput } from "../services/upload-video";
import styles from "./PublishVideoForm.styles";

type PublishVideoFormProps = {
  onPublished: () => void;
};

export default function PublishVideoForm({
  onPublished,
}: PublishVideoFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState<UploadVideoInput | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handlePickVideo() {
    setError(null);

    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["video/mp4", "video/webm", "video/quicktime"],
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (result.canceled) return;

      const file = result.assets[0];

      if (file.size !== undefined && file.size > 100 * 1024 * 1024) {
        setError("Choose a video that is 100 MB or smaller.");
        return;
      }

      setSelectedFile({
        title: "",
        description: "",
        uri: file.uri,
        name: file.name,
        mimeType: file.mimeType ?? "video/mp4",
        file: file.file ?? null,
      });
    } catch {
      setError("Could not open the file picker. Please try again.");
    }
  }

  async function handlePublish() {
    if (!title.trim()) {
      setError("Enter a title for your video.");
      return;
    }

    if (!selectedFile) {
      setError("Choose a video file before publishing.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await uploadVideo({
        ...selectedFile,
        title,
        description,
      });
      onPublished();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not upload your video.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
  <Text style={styles.heading}>Create a post</Text>
  <Text style={styles.subtitle}>
    Share your moments and stories with the RawReel community.
  </Text>
</View>

      <TextInput
        style={styles.input}
        placeholder="Video title"
        value={title}
        onChangeText={setTitle}
        maxLength={150}
        editable={!loading}
      />

      <TextInput
        style={[styles.input, styles.description]}
        placeholder="Description (optional)"
        value={description}
        onChangeText={setDescription}
        multiline
        maxLength={5000}
        editable={!loading}
      />

      <Pressable
        style={styles.secondaryButton}
        onPress={handlePickVideo}
        disabled={loading}
      >
        <Text style={styles.secondaryButtonText}>
          {selectedFile ? "Choose another video" : "Choose video file"}
        </Text>
      </Pressable>

      {selectedFile ? (
        <Text style={styles.fileName}>Selected: {selectedFile.name}</Text>
      ) : null}

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Pressable
        style={styles.button}
        onPress={handlePublish}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>Upload and publish</Text>
        )}
      </Pressable>
    </View>
  );
}
