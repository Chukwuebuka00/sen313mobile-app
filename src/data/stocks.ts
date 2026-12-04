export type Stock = {
  id: string;
  name: string;
  rating: string;
  returnLabel: string;
  image: string;
};

export const stocks: Stock[] = [
  {
    id: 's1',
    name: 'Millimando',
    rating: '0.523',
    returnLabel: '15.8% returns in 3 months',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&q=70',
  },
  {
    id: 's2',
    name: 'Millimando',
    rating: '0.267',
    returnLabel: '7.5% returns in 9 months',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&q=70',
  },
  {
    id: 's3',
    name: 'Millimando',
    rating: '0.411',
    returnLabel: '11.2% returns in 6 months',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=70',
  },
];

export const activeInvestments: Stock[] = [
  {
    id: 'a1',
    name: 'Urban Grid',
    rating: '0.198',
    returnLabel: 'Active · 4 months left',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=70',
  },
  {
    id: 'a2',
    name: 'Rooftop Solar',
    rating: '0.331',
    returnLabel: 'Active · 9 months left',
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&q=70',
  },
];

export const MAP_IMAGE =
  'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=900&q=70';

export const HERO_ART =
  'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=70';
