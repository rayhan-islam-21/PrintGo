"use client";

import React, { useState } from "react";
import { FaClock, FaPrint } from "react-icons/fa";
import { TbCoinTakaFilled } from "react-icons/tb";
import { IoNewspaper } from "react-icons/io5";
import { FiPrinter } from "react-icons/fi";
import toast, { Toaster } from "react-hot-toast";

const PrintModal = ({ isOpen, onClose }) => {
  const [file, setFile] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [pickupTime, setPickupTime] = useState("");
  const [price, setPrice] = useState(0);
  const [pages, setPages] = useState(0);
  const [printType, setPrintType] = useState("bw");

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);

    if (selectedFile) {
      const fakePages = Math.max(1, Math.round(selectedFile.size / 15000));
      setPages(fakePages);

      const perPageRate = printType === "color" ? 5 : 2;
      setPrice(fakePages * quantity * perPageRate);
    }
  };

  const handleQuantityChange = (val) => {
    setQuantity(val);
    const perPageRate = printType === "color" ? 5 : 2;
    setPrice(pages * val * perPageRate);
  };

  const handlePrintTypeChange = (type) => {
    setPrintType(type);
    const perPageRate = type === "color" ? 5 : 2;
    setPrice(pages * quantity * perPageRate);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!file) {
      toast.error("Please select a file before ordering!");
      return;
    }
    if (!pickupTime) {
      toast.error("Please select a pickup time!");
      return;
    }

    const orderId = "PG-" + Math.floor(1000 + Math.random() * 9000);

    toast.success(
        "Order Placed\n",
        `Order Id : ${orderId} `,
      { duration: 5000 }
    );

    setTimeout(() => {
      onClose();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <>
      <Toaster position="top-right" />
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 w-full max-w-md shadow-xl">
          <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white flex items-center gap-2">
            <FaPrint /> Upload & Print
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* File Upload */}
            <div>
              <label className="block text-sm font-medium text-left mb-2 text-gray-700 dark:text-gray-300">
                Select File (PDF or Image) *
              </label>
              <input
                type="file"
                accept=".pdf, image/*"
                onChange={handleFileChange}
                className="w-full border p-2 rounded-lg dark:bg-gray-700 dark:text-gray-100 
                  file:mr-3 file:py-1 file:px-3 file:rounded-lg file:border-0 
                  file:bg-indigo-600 file:text-white hover:file:bg-indigo-700"
                required
              />
            </div>

            {/* Print Type */}
            <div>
              <label className="block text-sm font-medium text-left mb-2 text-gray-700 dark:text-gray-300">
                Print Type *
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => handlePrintTypeChange("bw")}
                  className={`px-4 py-2 rounded-lg border ${
                    printType === "bw"
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 dark:bg-gray-700 dark:text-gray-300"
                  }`}
                >
                  Black & White
                </button>
                <button
                  type="button"
                  onClick={() => handlePrintTypeChange("color")}
                  className={`px-4 py-2 rounded-lg border ${
                    printType === "color"
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-100 dark:bg-gray-700 dark:text-gray-300"
                  }`}
                >
                  Color
                </button>
              </div>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium text-left mb-2 text-gray-700 dark:text-gray-300">
                Quantity *
              </label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => handleQuantityChange(Number(e.target.value))}
                className="w-full border p-2 rounded-lg dark:bg-gray-700 dark:text-gray-100"
                required
              />
            </div>

            {/* Pickup Time */}
            <div>
              <label className="block text-sm font-medium text-left mb-2 text-gray-700 dark:text-gray-300 flex items-center gap-1">
                <FaClock /> Pickup Time *
              </label>
              <input
                type="time"
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full border p-2 rounded-lg dark:bg-gray-700 dark:text-gray-100"
                required
              />
            </div>

            {/* Price Display */}
            {file && (
              <div className="p-3 rounded-lg bg-gray-100 dark:bg-gray-800">
                <p className="text-gray-700 flex items-center gap-1 dark:text-gray-300">
                  <IoNewspaper /> Pages: <strong>{pages}</strong>
                </p>
                <p className="text-gray-700 flex items-center gap-1 dark:text-gray-300">
                  <FiPrinter /> Print Type:{" "}
                  <strong>
                    {printType === "color" ? "Color" : "Black & White"}
                  </strong>
                </p>
                <p className="text-gray-700 flex items-center gap-1 dark:text-gray-300">
                  <TbCoinTakaFilled size={20} /> Total Price:{" "}
                  <strong>{price} BDT</strong>
                </p>
              </div>
            )}

            {/* Buttons */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-300 dark:bg-gray-600 rounded-lg hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow-md"
              >
                Confirm Order
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default PrintModal;
