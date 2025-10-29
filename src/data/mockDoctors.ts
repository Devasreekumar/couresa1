export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  reviews: number;
  location: string;
  available: boolean;
  consultationFee: number;
  image: string;
  education: string;
  languages: string[];
}

export const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialty: 'Cardiologist',
    experience: 15,
    rating: 4.8,
    reviews: 234,
    location: 'New York, NY',
    available: true,
    consultationFee: 150,
    image: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBtZWRpY2FsJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2MTY5NzUyNXww&ixlib=rb-4.1.0&q=80&w=1080',
    education: 'MD, Harvard Medical School',
    languages: ['English', 'Spanish'],
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialty: 'Dermatologist',
    experience: 12,
    rating: 4.9,
    reviews: 187,
    location: 'Los Angeles, CA',
    available: true,
    consultationFee: 120,
    image: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBtZWRpY2FsJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2MTY5NzUyNXww&ixlib=rb-4.1.0&q=80&w=1080',
    education: 'MD, Stanford University',
    languages: ['English', 'Mandarin'],
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialty: 'Pediatrician',
    experience: 10,
    rating: 4.7,
    reviews: 312,
    location: 'Chicago, IL',
    available: false,
    consultationFee: 100,
    image: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBtZWRpY2FsJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2MTY5NzUyNXww&ixlib=rb-4.1.0&q=80&w=1080',
    education: 'MD, Johns Hopkins University',
    languages: ['English', 'Spanish'],
  },
  {
    id: '4',
    name: 'Dr. James Wilson',
    specialty: 'Orthopedic Surgeon',
    experience: 20,
    rating: 4.9,
    reviews: 289,
    location: 'Houston, TX',
    available: true,
    consultationFee: 200,
    image: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBtZWRpY2FsJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2MTY5NzUyNXww&ixlib=rb-4.1.0&q=80&w=1080',
    education: 'MD, Yale School of Medicine',
    languages: ['English'],
  },
  {
    id: '5',
    name: 'Dr. Priya Patel',
    specialty: 'General Physician',
    experience: 8,
    rating: 4.6,
    reviews: 156,
    location: 'San Francisco, CA',
    available: true,
    consultationFee: 90,
    image: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBtZWRpY2FsJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2MTY5NzUyNXww&ixlib=rb-4.1.0&q=80&w=1080',
    education: 'MD, University of California',
    languages: ['English', 'Hindi', 'Gujarati'],
  },
  {
    id: '6',
    name: 'Dr. Robert Thompson',
    specialty: 'Neurologist',
    experience: 18,
    rating: 4.8,
    reviews: 203,
    location: 'Boston, MA',
    available: true,
    consultationFee: 180,
    image: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBtZWRpY2FsJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc2MTY5NzUyNXww&ixlib=rb-4.1.0&q=80&w=1080',
    education: 'MD, Columbia University',
    languages: ['English', 'French'],
  },
];

export interface Review {
  id: string;
  doctorId: string;
  patientName: string;
  rating: number;
  comment: string;
  date: string;
}

export const mockReviews: Review[] = [
  {
    id: '1',
    doctorId: '1',
    patientName: 'John Doe',
    rating: 5,
    comment: 'Dr. Johnson was excellent! Very thorough and caring.',
    date: '2025-10-15',
  },
  {
    id: '2',
    doctorId: '1',
    patientName: 'Jane Smith',
    rating: 4,
    comment: 'Great experience, highly recommend.',
    date: '2025-10-10',
  },
];
