import { SITE_NAME } from "@/lib/site";

export const metadata = {
  title: "عننا",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12 text-lg leading-loose">
      <h1 className="mb-6 text-3xl font-bold">عن {SITE_NAME}</h1>
      <p className="mb-6 rounded-xl border-2 border-dashed border-brass p-4 font-bold">
        [نص مؤقت: استبدله بقصة علامتك قبل النشر]
      </p>
      <p>
        هنا تحكي كيف بدأت {SITE_NAME}، وما الذي يميز عطورها، ولمن صُنعت.
      </p>
    </div>
  );
}
