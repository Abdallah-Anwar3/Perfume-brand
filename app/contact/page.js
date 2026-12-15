import ContactChannels from "@/components/contact/ContactChannels";

export const metadata = {
  title: "تواصل",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 text-center">
      <h1 className="mb-4 text-3xl font-bold">تواصل معنا</h1>
      <p className="mb-10 text-lg">
        للطلب أو الاستفسار، واتساب هو أسرع طريقة للوصول إلينا.
      </p>
      <ContactChannels />
    </div>
  );
}
