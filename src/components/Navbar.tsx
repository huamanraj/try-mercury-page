import Image from 'next/image';

export default function Navbar() {
  return (
    <nav className="w-full z-50 shrink-0 animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="cursor-pointer transition-opacity hover:opacity-80 inline-flex items-center">
        <Image
          src="/logo.webp"
          alt="Mercury"
          width={120}
          height={40}
          priority
          className="h-8 md:h-10 w-auto"
        />
      </div>
    </nav>
  );
}
