"use client";

import { useEffect } from "react";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="px-4 py-24 text-center">
      <h1 className="mb-4 text-3xl font-bold">حدث خطأ غير متوقع</h1>
      <p className="mb-8 opacity-80">
        جرّب تحديث الصفحة، ولو المشكلة استمرت راسلنا على واتساب.
      </p>
      <button
        type="button"
        onClick={reset}
        className="rounded-full bg-brass px-7 py-3 font-bold text-deep transition hover:brightness-110"
      >
        إعادة المحاولة
      </button>
    </div>
  );
}
