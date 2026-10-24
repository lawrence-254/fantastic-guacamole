import { apiUpload } from "../../../services/upload";
import type { PublishVideoResponse } from "../types/publish";

export type UploadVideoInput = {
  title: string;
  description: string;
  uri: string;
  name: string;
  mimeType: string;
  file?: File | null;
};

export async function uploadVideo(
  input: UploadVideoInput,
): Promise<PublishVideoResponse> {
  const formData = new FormData();

  formData.append("title", input.title.trim());

  if (input.description.trim()) {
    formData.append("description", input.description.trim());
  }

  if (input.file) {
    formData.append("file", input.file, input.name);
  } else {
    const response = await fetch(input.uri);

    if (!response.ok) {
      throw new Error("Could not read the selected video file.");
    }

    const blob = await response.blob();
    formData.append("file", blob, input.name);
  }

  return apiUpload<PublishVideoResponse>("/videos/upload", formData);
}
