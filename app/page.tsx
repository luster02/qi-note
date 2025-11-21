"use client";

import { useState } from "react";
import NoteCard from "./components/NoteCard";
import SearchBar from "./components/SearchBar";
import FilterButton from "./components/FilterButton";
import NoteFormModal from "./components/NoteFormModal";
import { useNotes } from "./contexts/NotesContext";

const dummyName = "Alex";

export default function Home() {
  const {
    filteredNotes,
    searchQuery,
    filter,
    setSearchQuery,
    setFilter,
    addNote,
    clearAllNotes,
  } = useNotes();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleAddNote = () => {
    setIsModalOpen(true);
  };

  const handleSaveNote = (note: {
    title: string;
    content: string | string[];
    status: "active" | "completed";
  }) => {
    addNote(note);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900 mb-1">
            Hello {dummyName}
          </h1>
          <h2 className="text-lg text-gray-600">Your Notes -</h2>
        </div>

        {/* Search Bar */}
        <SearchBar onAddClick={handleAddNote} />

        {/* Note Form Modal */}
        <NoteFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveNote}
        />

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6">
          <FilterButton
            label="All"
            active={filter === "all"}
            onClick={() => setFilter("all")}
          />
          <FilterButton
            label="Active"
            active={filter === "active"}
            onClick={() => setFilter("active")}
          />
          <FilterButton
            label="Completed"
            active={filter === "completed"}
            onClick={() => setFilter("completed")}
          />
          <FilterButton label="Clear All" onClick={() => clearAllNotes()} />
        </div>

        {/* Notes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              title={note.title}
              content={note.content}
              status={note.status}
            />
          ))}
        </div>

        {filteredNotes.length === 0 && (
          <div className="text-center py-12 text-gray-500">No notes found</div>
        )}
      </div>
    </div>
  );
}
