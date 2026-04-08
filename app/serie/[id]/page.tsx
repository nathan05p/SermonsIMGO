// app/serie/[id]/page.tsx
import { series, sermons, type Serie, type Sermon } from '../../../lib/data.js';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function SeriePage({ params }: { params: { id: string } }) {
  const serie = series.find((s: Serie) => s.id === params.id);
  
  if (!serie) return notFound();

  // Filtrăm predicille pentru această serie și le ordonăm
  const serieSermons = sermons
    .filter((s: Sermon) => s.series_id === serie.id)
    .sort((a: Sermon, b: Sermon) => a.order_index - b.order_index);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      {/* Header Serie */}
      <div className="flex flex-col md:flex-row gap-8 mb-12 items-center md:items-start">
        <img 
          src={serie.poster_url} 
          alt={serie.title} 
          className="w-full md:w-1/3 rounded-xl shadow-lg object-cover aspect-[4/3]"
        />
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{serie.title}</h1>
          <p className="text-lg text-gray-600">{serie.description}</p>
        </div>
      </div>

      {/* Lista Mesajelor */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold mb-6">Mesajele din această serie:</h2>
        {serieSermons.map((sermon: Sermon) => (
          <Link 
            key={sermon.id} 
            href={`/predica/${sermon.id}`}
            className="flex items-center p-5 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:border-blue-100 transition-all group"
          >
            <div className="flex-shrink-0 h-12 w-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
              {sermon.order_index}
            </div>
            <div className="ml-5">
              <h3 className="text-xl font-semibold text-gray-900">{sermon.title}</h3>
              <p className="text-sm text-gray-500 mt-1">Apasă pentru a viziona și a descărca resursele.</p>
            </div>
            <div className="ml-auto text-gray-400 group-hover:text-blue-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}