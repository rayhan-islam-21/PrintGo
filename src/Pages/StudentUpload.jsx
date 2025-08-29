import { useState } from "react";
import axios from "axios";

export default function UploadForm() {
  const [file, setFile] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("file", file);
    formData.append("quantity", 1);
    formData.append("pickupTime", "10:00 AM");
    formData.append("printType", "bw");

    await axios.post("http://localhost:5000/api/orders", formData);
    alert("Order submitted!");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded-lg space-y-3">
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button className="px-4 py-2 bg-indigo-600 text-white rounded">
        Upload
      </button>
    </form>
  );
}
