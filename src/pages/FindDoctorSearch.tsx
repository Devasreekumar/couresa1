import { useState } from 'react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { ImageWithFallback } from '../components/file/ImageWithFallback';
import { ReviewForm } from '../components/ReviewForm';
import { Search, MapPin, Star, DollarSign, Calendar, Video } from 'lucide-react';
import { mockDoctors, type Doctor } from '../data/mockDoctors';
import { toast } from 'sonner@2.0.3';

export function FindDoctorSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [showReviewForm, setShowReviewForm] = useState(false);

  const specialties = Array.from(new Set(mockDoctors.map((d) => d.specialty)));
  const locations = Array.from(new Set(mockDoctors.map((d) => d.location)));

  const filteredDoctors = mockDoctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = specialtyFilter === 'all' || doctor.specialty === specialtyFilter;
    const matchesLocation = locationFilter === 'all' || doctor.location === locationFilter;

    return matchesSearch && matchesSpecialty && matchesLocation;
  });

  const handleBookAppointment = (doctor: Doctor) => {
    toast.success(`Appointment booking initiated with ${doctor.name}`);
  };

  const handleInstantConsult = (doctor: Doctor) => {
    if (doctor.available) {
      toast.success(`Starting instant consultation with ${doctor.name}`);
    } else {
      toast.error(`${doctor.name} is currently unavailable`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Find a Doctor</h1>
          <p className="text-gray-600">Search and connect with qualified healthcare professionals</p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="grid md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search by name or specialty..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Specialty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specialties</SelectItem>
                  {specialties.map((specialty) => (
                    <SelectItem key={specialty} value={specialty}>
                      {specialty}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            Found {filteredDoctors.length} {filteredDoctors.length === 1 ? 'doctor' : 'doctors'}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doctor) => (
            <Card key={doctor.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4 mb-4">
                  <ImageWithFallback
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-gray-900 mb-1">{doctor.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{doctor.specialty}</p>
                    <div className="flex items-center gap-1 mb-2">
                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm">
                        {doctor.rating} ({doctor.reviews} reviews)
                      </span>
                    </div>
                    {doctor.available ? (
                      <Badge className="bg-green-100 text-green-800">Available</Badge>
                    ) : (
                      <Badge variant="secondary">Busy</Badge>
                    )}
                  </div>
                </div>

                <div className="space-y-2 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{doctor.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-4 w-4" />
                    <span>${doctor.consultationFee} consultation fee</span>
                  </div>
                  <p>{doctor.experience} years experience</p>
                  <p className="text-gray-500">{doctor.education}</p>
                </div>

                <div className="flex gap-2">
                  <Button
                    className="flex-1"
                    size="sm"
                    onClick={() => handleBookAppointment(doctor)}
                  >
                    <Calendar className="h-4 w-4 mr-1" />
                    Book
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleInstantConsult(doctor)}
                  >
                    <Video className="h-4 w-4 mr-1" />
                    Consult
                  </Button>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full mt-2"
                  onClick={() => {
                    setSelectedDoctor(doctor);
                    setShowReviewForm(true);
                  }}
                >
                  Write a Review
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No doctors found matching your criteria</p>
          </div>
        )}

        {/* Review Form Dialog */}
        <Dialog open={showReviewForm} onOpenChange={setShowReviewForm}>
          <DialogContent>
            {selectedDoctor && (
              <ReviewForm
                doctor={selectedDoctor}
                onClose={() => {
                  setShowReviewForm(false);
                  setSelectedDoctor(null);
                }}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
