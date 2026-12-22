import { clinic } from "@/data/clinic";

export function SiteFooter() {
  return (
    <footer className="bg-sign pt-8 pb-28 text-center text-white md:pb-8">
      <div className="wrap">
        <p className="text-xl font-extrabold">{clinic.name}</p>
        <p className="mt-1 text-base">أي سؤال قبل ما تيجي، كلمنا.</p>
      </div>
    </footer>
  );
}

