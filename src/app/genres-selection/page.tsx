"use client";
import { useUpdateUserTaste } from "@/helpers/hooks/mutation/useUpdateUserTaste";
import { useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

const genres = [
  "Action",
  "Comedy",
  "Drama",
  "Romance",
  "Thriller",
  "Horror",
  "Sci-Fi",
  "Fantasy",
  "Animation",
  "Adventure",
  "Crime",
  "Mystery",
  "Documentary",
  "Music",
  "Family",
];

export default function GenreSelection() {
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);

  const { status } = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutate, isPending } = useUpdateUserTaste();

  const toggleGenre = (genre: string) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter((g) => g !== genre));
    } else {
      if (selectedGenres.length >= 5) return;
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const handleGenresSubmission = () => {
    if (selectedGenres.length === 0) {
      toast.error("Please select genre first!");
      return;
    }

    if (status === "loading") return;

    if (status === "authenticated") {
      mutate(
        {
          action: "add",
          field: "likedGenres",
          data: selectedGenres,
        },
        {
          onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["Liked-Genres"] });
            queryClient.invalidateQueries({ queryKey: ["movie-recommendations"] });
            router.push("/");
          },
        }
      );
    } else {
      // guest after sign-up:-
      localStorage.setItem("likedGenres", JSON.stringify(selectedGenres));
      router.push("/sign-in");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-4">
      <h1 className="text-3xl font-bold mb-2">Choose Your 5 Favorite Genres</h1>
      <p className="text-gray-400 mb-8">Selected: {selectedGenres.length}/5</p>

      <div className="flex flex-wrap justify-center gap-5 max-w-3xl">
        {genres.map((genre) => {
          const isSelected = selectedGenres.includes(genre);
          return (
            <button
              key={genre}
              onClick={() => toggleGenre(genre)}
              className={`
                w-24 h-24 rounded-full flex items-center justify-center cursor-pointer text-sm font-semibold
                transition-all duration-300
                ${
                  isSelected
                    ? "bg-purple-600 scale-110 shadow-lg shadow-purple-500/50"
                    : "bg-gray-800 hover:bg-gray-700"
                }
                ${selectedGenres.length >= 5 && !isSelected ? "opacity-50 cursor-not-allowed" : ""}
              `}
            >
              {genre}
            </button>
          );
        })}
      </div>
      <button
        className="p-2 m-5 rounded-lg flex items-center justify-center cursor-pointer text-sm font-semibold
                 bg-gray-600 scale-110 shadow-lg shadow-gray-500/50 disabled:opacity-50 disabled:cursor-not-allowed"
        onClick={handleGenresSubmission}
        disabled={isPending || status === "loading"}
      >
        {isPending ? "Saving..." : "Submit"}
      </button>
    </div>
  );
}
