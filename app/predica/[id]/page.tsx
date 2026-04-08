// app/predica/[id]/page.tsx
import { sermons, attachments, series, type Sermon, type Serie, type Attachment } from '../../../lib/data.js';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export default function PredicaPage({ params }: { params: { id: string } }) {
  const sermon = sermons.find((s: Sermon) => s.id === params.id);
  if (!sermon) return notFound();

  const serie = series.find((s: Serie) => s.id === sermon.series_id);
  const sermonAttachments = attachments.filter((a: Attachment) => a.sermon_id === sermon.id);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumbs de navigare */}
      <nav className="mb-6 flex text-sm text-gray-500 font-medium">
        <Link href="/" className="hover:text-blue-600">Acasă</Link>
        <span className="mx-2">/</span>
        <Link href={`/serie/${serie?.id}`} className="hover:text-blue-600">{serie?.title}</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{sermon.title}</span>
      </nav>

      <h1 className="text-3xl font-extrabold text-gray-900 mb-6">{sermon.title}</h1>

      {/* Player Video (Aspect Ratio 16:9 responsive) */}
      <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl mb-10 bg-black">
        <iframe 
          className="absolute top-0 left-0 w-full h-full"
          src={`https://www.youtube.com/embed/${sermon.youtube_id}`} 
          title={sermon.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
        ></iframe>
      </div>

      {/* Secțiunea de Fișiere Atașate */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Resurse pentru acest mesaj</h2>
        
        {sermonAttachments.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sermonAttachments.map((file: Attachment) => (
              <a 
                key={file.id} 
                href={file.file_url} 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-4 bg-gray-50 rounded-xl hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-100 group"
              >
                {/* Iconiță Document */}
                <div className="bg-white p-3 rounded-lg shadow-sm text-blue-600 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <span className="block text-sm font-semibold text-gray-900">{file.category}</span>
                  <span className="block text-sm text-blue-600 mt-0.5 group-hover:underline">Descarcă documentul</span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 italic">Nu există fișiere atașate pentru acest mesaj.</p>
        )}
      </div>
    </div>
  );
}