import React from "react";

export default function MenuItemCard({ item, onAddToCart, onOpenDetail }) {
  return (
    <div
      className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-md"
      onClick={() => onOpenDetail && onOpenDetail(item)}
    >
      <div className="h-36 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-gray-400 dark:text-gray-500">No image</div>
        )}
      </div>

      <div className="p-3">
        <h4 className="font-medium text-sm text-gray-800 dark:text-gray-100">
          {item.name}
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          Rp {Number(item.price).toLocaleString("id-ID")}
        </p>

        <div className="mt-3 flex justify-end">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart && onAddToCart(item);
            }}
            className="px-3 py-1 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition-colors"
          >
            + Add
          </button>
        </div>
      </div>
    </div>
  );
}
