
"use client";

import { useState, type FormEvent } from "react";
import { Navbar } from "@/components/navbar";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function Profile() {
  const { data: session, isPending } = authClient.useSession();

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [busy, setBusy] = useState(false);

  if (isPending) {
    return (
      <>
        <Navbar />
        <main className="container-wide grid min-h-[60vh] place-items-center">
          <p className="text-sm opacity-60">Loading your profile...</p>
        </main>
      </>
    );
  }

  if (!session) {
    return (
      <>
        <Navbar />
        <main className="container-wide py-20">
          <p>Please log in to view your profile.</p>
        </main>
      </>
    );
  }

  const user = session.user;

  const currentName = name || user.name;
  const currentImage = image || user.image || "";

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const normalizedName = name.trim();

    if (!normalizedName && !user.name) {
      toast.error("Please enter your display name.");
      return;
    }

    if (normalizedName && normalizedName.length < 2) {
      toast.error("Display name must contain at least 2 characters.");
      return;
    }

    const imageUrl = image.trim();

    if (imageUrl) {
      try {
        const parsedUrl = new URL(imageUrl);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
          toast.error("Profile image must use a valid HTTP or HTTPS URL.");
          return;
        }
      } catch {
        toast.error("Please enter a valid profile image URL.");
        return;
      }
    }

    setBusy(true);

    try {
      const result = await authClient.updateUser({
        name: normalizedName || user.name,
        image: imageUrl || undefined,
      });

      if (result.error) {
        toast.error(result.error.message || "Profile update failed.");
        return;
      }

      toast.success("Profile updated successfully!");
      setName("");
      setImage("");
    } catch {
      toast.error("Unable to connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Navbar />

      <main className="container-wide max-w-xl py-14">
        <p className="text-xs font-black uppercase tracking-widest text-emerald-700">
          ACCOUNT SETTINGS
        </p>

        <h1 className="mt-3 text-4xl font-black">
          Your profile
        </h1>

        <p className="mt-2 text-sm opacity-60">
          Manage your personal information and profile photo.
        </p>

        <form
          onSubmit={save}
          className="card mt-8 space-y-5 p-7"
        >
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-emerald-100">
              {currentImage ? (
                <img
                  src={currentImage}
                  alt="Profile preview"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="grid h-full w-full place-items-center text-xl font-bold text-emerald-800">
                  {currentName?.[0]?.toUpperCase() || "U"}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <b className="block truncate">{user.name}</b>
              <p className="truncate text-sm opacity-60">
                {user.email}
              </p>
            </div>
          </div>

          <label className="block text-sm font-semibold">
            Display name

            <input
              className="field mt-2"
              type="text"
              autoComplete="name"
              value={currentName}
              onChange={(e) => setName(e.target.value)}
              minLength={2}
              required
              disabled={busy}
            />
          </label>

          <label className="block text-sm font-semibold">
            Profile image URL

            <input
              className="field mt-2"
              type="url"
              value={image || user.image || ""}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://example.com/photo.jpg"
              disabled={busy}
            />
          </label>

          <button
            type="submit"
            disabled={busy}
            className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60"
          >
            {busy ? "Saving changes..." : "Save profile"}
          </button>
        </form>
      </main>
    </>
  );
}
