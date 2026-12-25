"use client";
import { useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useUpdateUserTaste } from "@/helpers/hooks/mutation/useUpdateUserTaste";

export default function PostAuth() {
  const { status } = useSession();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { mutate } = useUpdateUserTaste();

  useEffect(() => {
    // Wait until the session has finished loading before deciding anything
    if (status === "loading") return;

    if (status !== "authenticated") {
      router.replace("/");
      return;
    }

    let genres: string[] = [];
    try {
      genres = JSON.parse(localStorage.getItem("likedGenres") || "[]");
    } catch {
      localStorage.removeItem("likedGenres");
    }

    if (!Array.isArray(genres) || genres.length === 0) {
      router.replace("/");
      return;
    }

    mutate(
      { action: "add", field: "likedGenres", data: genres },
      {
        onSuccess: () => {
          localStorage.removeItem("likedGenres");
          queryClient.invalidateQueries({ queryKey: ["Liked-Genres"] });
          queryClient.invalidateQueries({ queryKey: ["movie-recommendations"] });
          router.replace("/");
        },
        onError: () => {
          router.replace("/");
        },
      }
    );
  }, [status, mutate, router, queryClient]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-black/60 backdrop-blur-md shadow-2xl p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-600/20 border border-red-500/30">
          <Loader2 className="h-8 w-8 animate-spin text-red-500" />
        </div>

        <h2 className="mt-6 text-xl font-semibold text-white">
          Setting up your profile...
        </h2>

        <p className="mt-2 text-sm text-gray-400">
          Preparing your personalized movie experience 🍿
        </p>
      </div>
    </div>
  );
}
