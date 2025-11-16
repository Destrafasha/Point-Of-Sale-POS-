import React, { useEffect, useRef, useState } from "react";
import { Upload } from "lucide-react";

export default function MenuForm({ onAdd, onUpdate, editData }) {
  const isEdit = !!editData;
  const [name, setName] = useState(editData?.name || "");
  const [category, setCategory] = useState(editData?.category || "");
  const [price, setPrice] = useState(editData?.price?.toString() || "");
  const [desc, setDesc] = useState(editData?.desc || "");
  const [image, setImage] = useState(editData?.image_url || "");
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef(null);

  useEffect(() => {
    if (isEdit && editData) {
      setName(editData.name);
      setCategory(editData.category);
      setPrice(editData.price.toString());
      setDesc(editData.description || "");
      setImage(editData.image_url || "");
    }
  }, [editData, isEdit]);

  const readFile = (file) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });

  const handleFiles = async (files) => {
    const file = files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const dataUrl = await readFile(file);
    setImage(dataUrl);
  };

  const onDrop = async (e) => {
    e.preventDefault();
    setDragOver(false);
    await handleFiles(e.dataTransfer.files);
  };

  const submit = (e) => {
    e.preventDefault();
    const payload = {
      id: editData?.id,
      name: name.trim(),
      category,
      price: Number((price || "0").toString().replace(/\D/g, "")),
      description: desc.trim(),
      image_url: image || "/assets/images/bg-barista.jpg",
    };
    if (isEdit) onUpdate?.(payload);
    else onAdd?.(payload);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      {/* Upload Area */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={`rounded-xl border-2 border-dashed p-5 mb-2 ${
          dragOver ? "border-[#2563EB] bg-blue-50/40" : "border-[#C7D2FE]"
        }`}
      >
        {image ? (
          <div className="space-y-2">
            <img
              alt="preview"
              src={image}
              className="w-full h-[180px] object-cover rounded-lg"
            />
            <div className="text-right">
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="text-[13px] px-3 py-1 rounded-lg border border-[#E5E7EB] hover:bg-gray-50"
              >
                Change Photo
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 text-center py-8">
            <Upload className="w-6 h-6 text-[#6B7280]" />
            <p className="text-[13px] text-[#6B7280]">
              Drag and Drop your file here or
            </p>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="text-white bg-[#2563EB] hover:bg-[#1E40AF] text-[13px] px-4 py-2 rounded-lg"
            >
              Choose File
            </button>
          </div>
        )}
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* Name */}
      <div>
        <label className="block text-sm text-[#6B7280] mb-1">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name here..."
          required
          className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm text-[#6B7280] mb-1">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
          className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
        >
          <option value="" disabled>
            Select category
          </option>
          <option value="Foods">Food</option>
          <option value="Beverages">Beverage</option>
          <option value="Desserts">Dessert</option>
        </select>
      </div>

      {/* Price */}
      <div>
        <label className="block text-sm text-[#6B7280] mb-1">Price</label>
        <input
          inputMode="numeric"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Enter price here..."
          required
          className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
        />
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm text-[#6B7280] mb-1">Description</label>
        <textarea
          rows={3}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          placeholder="Add description here..."
          className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
        />
      </div>

      {/* Save Button */}
      <button
        type="submit"
        className="w-full h-12 rounded-xl bg-[#2563EB] text-white font-semibold text-base hover:bg-[#1E40AF]"
      >
        Save
      </button>
    </form>
  );
}
