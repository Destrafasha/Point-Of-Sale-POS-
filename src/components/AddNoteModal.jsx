import React from "react";
import ModalWrapper from "./modals/ModalWrapper";

/**
 * AddNoteModal props:
 * - open, onClose
 * - item: the cart item to add/edit note { id, name, note }
 * - onSave(note)
 */
export default function AddNoteModal({ open, onClose, item = null, onSave }) {
  const [note, setNote] = React.useState("");

  React.useEffect(() => {
    if (open && item) setNote(item.note || "");
    if (!open) setNote("");
  }, [open, item]);

  return (
    <ModalWrapper open={open} onClose={onClose} width="max-w-md">
      <div className="p-6">
        <h3 className="text-lg font-semibold">Add note for</h3>
        <p className="text-sm text-gray-700 mt-1">{item?.name}</p>

        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={4}
          className="w-full mt-4 border rounded-md px-3 py-2 text-sm"
          placeholder="Type special instruction..."
        />

        <div className="mt-4 flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 rounded-md border">Cancel</button>
          <button onClick={() => { onSave && onSave(note); onClose(); }} className="px-4 py-2 rounded-md bg-blue-600 text-white">Save</button>
        </div>
      </div>
    </ModalWrapper>
  );
}

