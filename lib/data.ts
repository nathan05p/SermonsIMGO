// lib/data.ts

export interface Serie {
  id: string;
  title: string;
  poster_url: string;
  description: string;
}

export interface Sermon {
  id: string;
  series_id: string;
  title: string;
  youtube_id: string;
  order_index: number;
}

export interface Attachment {
  id: string;
  sermon_id: string;
  category: string;
  file_url: string;
}

export const series: Serie[] = [
  {
    id: '1',
    title: 'Fundamentele Credinței',
    poster_url: 'https://images.unsplash.com/photo-1438283173091-5dbf5c5a3206?q=80&w=1000&auto=format&fit=crop',
    description: 'O serie despre bazele credinței și cum să le aplicăm în viața de zi cu zi.'
  },
  {
    id: '2',
    title: 'Relații Sănătoase',
    poster_url: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=1000&auto=format&fit=crop',
    description: 'Cum să construim relații puternice bazate pe principii biblice.'
  }
];

export const sermons: Sermon[] = [
  { id: '101', series_id: '1', title: 'Ce este credința?', youtube_id: 'jNQXAC9IVRw', order_index: 1 },
  { id: '102', series_id: '1', title: 'Cum să te rogi eficient', youtube_id: 'jNQXAC9IVRw', order_index: 2 },
  { id: '201', series_id: '2', title: 'Comunicarea în familie', youtube_id: 'jNQXAC9IVRw', order_index: 1 },
];

export const attachments: Attachment[] = [
  { id: 'a1', sermon_id: '101', category: 'Fișă de grup', file_url: '#' },
  { id: 'a2', sermon_id: '101', category: 'Outline', file_url: '#' },
  { id: 'a3', sermon_id: '102', category: 'Fișă de grup', file_url: '#' },
];
