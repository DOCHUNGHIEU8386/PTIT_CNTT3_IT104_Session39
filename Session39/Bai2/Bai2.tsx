import React, { useState } from "react";

const MultiUpload: React.FC = () => {
  const [images, setImages] = useState<File[]>([]);
  const [urls, setUrls] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
    }
  };

  const handleUpload = async () => {
    setLoading(true);
    const uploadedUrls: string[] = [];

    for (const image of images) {
      const formData = new FormData();
      formData.append("file", image);
      formData.append("upload_preset", "my_preset");

      const res = await fetch(
        "https://api.cloudinary.com/v1_1/<cloud_name>/image/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();
      uploadedUrls.push(data.secure_url);
    }

    setUrls(uploadedUrls);
    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Upload nhiều ảnh lên Cloudinary</h2>
      <input type="file" multiple onChange={handleChange} />
      <button onClick={handleUpload} disabled={loading || images.length === 0}>
        {loading ? "Đang upload..." : "Upload"}
      </button>

      <div style={{ marginTop: "20px" }}>
        {urls.map((url, index) => (
          <img
            key={index}
            src={url}
            alt={`uploaded-${index}`}
            style={{ width: "150px", margin: "10px", borderRadius: "8px" }}
          />
        ))}
      </div>
    </div>
  );
};

export default MultiUpload;
