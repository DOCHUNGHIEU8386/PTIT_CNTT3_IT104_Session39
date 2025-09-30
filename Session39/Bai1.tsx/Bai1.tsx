import { useState, ChangeEvent } from "react";
import axios from "axios";

export default function ImageUpload() {
  const [file, setFile] = useState<File | null>(null);       // File được chọn
  const [preview, setPreview] = useState<string | null>(null); // Xem trước
  const [imageUrl, setImageUrl] = useState<string>("");       // Link sau upload
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Khi chọn file
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]; // dấu ? để tránh null
    if (selectedFile) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  // Upload ảnh
  const handleUpload = async () => {
    if (!file) {
      alert("Vui lòng chọn file!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", import.meta.env.VITE_UPLOAD_PRESET);
    formData.append("cloud_name", import.meta.env.VITE_CLOUD_NAME);

    try {
      setIsLoading(true);
      const res = await axios.post<{ secure_url: string }>(
        `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,
        formData
      );
      setImageUrl(res.data.secure_url);
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Có lỗi khi upload!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Upload ảnh lên Cloudinary</h2>

      {/* Input chọn ảnh */}
      <input type="file" accept="image/*" onChange={handleChange} />

      {/* Preview ảnh tạm */}
      {preview && (
        <div style={{ marginTop: 20 }}>
          <h4>Ảnh xem trước:</h4>
          <img src={preview} alt="preview" width={200} />
        </div>
      )}

      {/* Nút upload */}
      <div style={{ marginTop: 20 }}>
        <button onClick={handleUpload} disabled={isLoading}>
          {isLoading ? "Đang upload..." : "Upload"}
        </button>
      </div>

      {/* Ảnh sau khi upload */}
      {imageUrl && (
        <div style={{ marginTop: 20 }}>
          <h4>Ảnh sau khi upload:</h4>
          <img src={imageUrl} alt="uploaded" width={300} />
          <p>URL: {imageUrl}</p>
        </div>
      )}
    </div>
  );
}
