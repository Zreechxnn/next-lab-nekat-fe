import { Headset } from "lucide-react";
import Link from "next/link";

export function ContactAdmin() {
  return (
    <Link
      href="https://wa.me/62895422689930" 
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#0f2540] text-white p-3.5 rounded-full shadow-xl hover:bg-[#15345a] hover:scale-105 transition-all duration-300 flex items-center justify-center group"
      title="Hubungi Admin"
    >
      <Headset className="w-6 h-6" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out text-sm font-medium">
        Hubungi Admin
      </span>
    </Link>
  );
}