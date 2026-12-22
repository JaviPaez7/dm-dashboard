import React, { useState, useEffect, useRef } from "react";
import pb from "../lib/pocketbase";
import { useAuth } from "../context/AuthContext";

const Notepad = () => {
  const [note, setNote] = useState("");
  const { user } = useAuth();
  const timeoutRef = useRef(null);

  // Cargar nota guardada al iniciar
  useEffect(() => {
    const fetchNote = async () => {
      if (!user) return;
      
      if (user.isAnonymous) {
        const savedNote = localStorage.getItem("dm_notepad");
        if (savedNote) setNote(savedNote);
        return;
      }
      
      try {
        const records = await pb.collection('dm_notes').getFullList({
          filter: `dm_id = "${user.id}"`,
        });
        if (records.length > 0) {
          setNote(records[0].content || "");
        } else {
          const savedNote = localStorage.getItem("dm_notepad");
          if (savedNote) setNote(savedNote);
        }
      } catch (error) {
        console.error("Error al cargar nota de PocketBase:", error);
        const savedNote = localStorage.getItem("dm_notepad");
        if (savedNote) setNote(savedNote);
      }
    };

    fetchNote();
  }, [user]);

  // Guardar cada vez que escribes (Debounced)
  const handleChange = (e) => {
    const text = e.target.value;
    setNote(text);
    localStorage.setItem("dm_notepad", text);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    timeoutRef.current = setTimeout(async () => {
      if (user && !user.isAnonymous) {
        try {
          const records = await pb.collection('dm_notes').getFullList({
            filter: `dm_id = "${user.id}"`,
          });
          
          if (records.length > 0) {
            await pb.collection('dm_notes').update(records[0].id, {
              content: text,
              updated_at: new Date().toISOString()
            });
          } else {
            await pb.collection('dm_notes').create({
              dm_id: user.id,
              content: text,
              updated_at: new Date().toISOString()
            });
          }
        } catch (error) {
          console.error("Error al guardar nota en PocketBase:", error);
        }
      }
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col p-4 bg-transparent">
      <h2 className="text-xl font-bold mb-4 text-gray-400 flex items-center gap-2 font-fantasy">
        <span>📜</span> Notas del DM
      </h2>
      <textarea
        className="flex-grow w-full bg-gray-900/50 text-gray-300 p-4 rounded-lg border border-gray-700 focus:border-yellow-500 focus:ring-1 focus:ring-yellow-500 outline-none resize-none font-sans text-sm leading-relaxed custom-scrollbar shadow-inner"
        placeholder="Escribe aquí recordatorios, nombres de NPCs improvisados o tesoros ocultos..."
        value={note}
        onChange={handleChange}
      />
      <div className="mt-2 text-xs text-gray-600 text-right italic">
        Se guarda automáticamente
      </div>
    </div>
  );
};

export default Notepad;
