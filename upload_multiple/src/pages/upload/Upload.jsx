import { useState, useCallback } from "react";
import Cropper from "react-easy-crop";
import axios from "axios";

export default function Upload() {
  const [images, setImages] = useState([]);
  const [caption, setCaption] = useState("");
  const [currentImage, setCurrentImage] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  // Filters
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [grayscale, setGrayscale] = useState(0);

  // Select multiple images
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const imgs = files.map(file => ({
      file,
      url: URL.createObjectURL(file)
    }));
    setImages(prev => [...prev, ...imgs]);
  };

  const onCropComplete = useCallback((_, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  // Remove image
  const removeImage = (index) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
  };

  // Upload post
  const uploadPost = async () => {
    if (images.length === 0) return alert("Select at least one image");

    const formData = new FormData();

    images.forEach(img => {
      formData.append("images", img.file); // key name = "images"
    });

    formData.append("caption", caption);
    console.log(formData)
    try {
     
    await axios.post("http://localhost:5000/api/posts", formData);
      alert("Post uploaded");
      setImages([]);
      setCaption("");
    } catch (err) {
      alert("Upload failed");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4 bg-white shadow rounded">

      <h2 className="text-xl font-bold mb-3">Create Post</h2>

      {/* Caption */}
      <textarea
        className="w-full p-2 border rounded mb-3"
        placeholder="Write something..."
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
      />

      {/* Upload */}
      <input type="file" multiple onChange={handleImageChange} />

      {/* Preview Grid */}
      <div className="grid grid-cols-3 gap-2 mt-4">
        {images.map((img, i) => (
          <div key={i} className="relative">
            <img
              src={img.url}
              className="h-32 w-full object-cover rounded cursor-pointer"
              onClick={() => setCurrentImage(img.url)}
              style={{
                filter: `brightness(${brightness}%) contrast(${contrast}%) grayscale(${grayscale}%)`
              }}
            />
            <button
              onClick={() => removeImage(i)}
              className="absolute top-1 right-1 bg-red-500 text-white px-2 rounded"
            >X</button>
          </div>
        ))}
      </div>

      {/* Crop + Edit Modal */}
      {currentImage && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center">
          <div className="bg-white p-4 w-[90%] max-w-xl">
            <div className="relative h-[300px] bg-black">
              <Cropper
                image={currentImage}
                crop={crop}
                zoom={zoom}
                aspect={1}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            </div>

            {/* Filters */}
            <div className="mt-3">
              <label>Brightness</label>
              <input type="range" value={brightness} onChange={(e)=>setBrightness(e.target.value)} />

              <label>Contrast</label>
              <input type="range" value={contrast} onChange={(e)=>setContrast(e.target.value)} />

              <label>Grayscale</label>
              <input type="range" value={grayscale} onChange={(e)=>setGrayscale(e.target.value)} />
            </div>

            <button
              className="mt-3 bg-blue-600 text-white px-4 py-1 rounded"
              onClick={() => setCurrentImage(null)}
            >Done</button>
          </div>
        </div>
      )}

      {/* Submit */}
      <button
        onClick={uploadPost}
        className="mt-4 w-full bg-green-600 text-white py-2 rounded"
      >
        Post
      </button>
    </div>
  );
}
