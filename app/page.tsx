// app/page.tsx
import { series, type Serie } from '../lib/data';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
          Serii de mesaje
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Alege o serie de mai jos și urmărește mesajele video, descarcă schițele și fișele pentru grupul tău.
        </p>
      </div>
      
      {/* Grila de Postere */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {series.map((item: Serie) => (
          <Link key={item.id} href={`/serie/${item.id}`} className="group flex flex-col cursor-pointer">
            <div className="overflow-hidden rounded-2xl shadow-md transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
              <img 
                src={item.poster_url} 
                alt={item.title} 
                className="w-full aspect-[4/3] object-cover transform transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="mt-4">
              <h2 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                {item.title}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
