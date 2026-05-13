"use client";

export default function ShareButton() {
  function handleShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({
        title: "Rohit's Ironman 70.3 Fundraiser",
        url: window.location.href,
      });
    } else {
      navigator.clipboard?.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  }

  return (
    <button
      onClick={handleShare}
      className="rounded-2xl bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-400 hover:to-red-500 px-8 py-4 font-bold text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(249,115,22,0.4)]"
    >
      Share This Page
    </button>
  );
}
