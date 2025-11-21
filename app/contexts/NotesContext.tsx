"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Note } from "../types/note";
import initialNotesData from "../data/initialNotes.json";

interface NotesContextType {
  notes: Note[];
  searchQuery: string;
  filter: "all" | "active" | "completed";
  filteredNotes: Note[];
  addNote: (note: Omit<Note, "id">) => void;
  updateNote: (id: number, note: Partial<Note>) => void;
  deleteNote: (id: number) => void;
  setSearchQuery: (query: string) => void;
  setFilter: (filter: "all" | "active" | "completed") => void;
  clearAllNotes: () => void;
}

const NotesContext = createContext<NotesContextType | undefined>(undefined);

const initialNotes: Note[] = initialNotesData as Note[];

export function NotesProvider({ children }: { children: ReactNode }) {
  const [notes, setNotes] = useState<Note[]>(initialNotes);
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const addNote = (note: Omit<Note, "id">) => {
    const newId = Math.max(...notes.map((n) => n.id), 0) + 1;
    const newNote: Note = { ...note, id: newId };
    setNotes((prev) => [...prev, newNote]);
  };

  const updateNote = (id: number, updates: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, ...updates } : note))
    );
  };

  const deleteNote = (id: number) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const filteredNotes = notes.filter((note) => {
    const matchesSearch =
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (typeof note.content === "string"
        ? note.content.toLowerCase().includes(searchQuery.toLowerCase())
        : note.content.some((item) =>
            item.toLowerCase().includes(searchQuery.toLowerCase())
          ));

    const matchesFilter = filter === "all" || note.status === filter;

    return matchesSearch && matchesFilter;
  });

  const clearAllNotes = () => {
    setNotes([]);
  };

  return (
    <NotesContext.Provider
      value={{
        notes,
        searchQuery,
        filter,
        filteredNotes,
        addNote,
        updateNote,
        deleteNote,
        setSearchQuery,
        setFilter,
        clearAllNotes,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export function useNotes() {
  const context = useContext(NotesContext);
  if (context === undefined) {
    throw new Error("useNotes must be used within a NotesProvider");
  }
  return context;
}
