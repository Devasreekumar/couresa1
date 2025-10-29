import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { ImageWithFallback } from '../components/file/ImageWithFallback';
import { Video, MessageSquare, Phone, Clock, CheckCircle, Star } from 'lucide-react';
import { mockDoctors } from '../data/mockDoctors';
import { toast } from 'sonner@2.0.3';

export function InstantConsultation() {
  const [selectedMethod, setSelectedMethod] = useState<'video' | 'chat' | 'phone' | null>(null);
  const [showConsultation, setShowConsultation] = useState(false);

  const availableDoctors = mockDoctors.filter((d) => d.available);

  const handleStartConsultation = (method: 'video' | 'chat' | 'phone') => {
    setSelectedMethod(method);
    setShowConsultation(true);
  };

  const handleEndConsultation = () => {
    setShowConsultation(false);
    setSelectedMethod(null);
    toast.success('Consultation ended. Thank you!');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-gray-900 mb-2">Instant Consultation</h1>
          <p className="text-gray-600">
            Get immediate medical advice from qualified doctors
          </p>
        </div>

        {/* Consultation Methods */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-600">
            <CardContent className="pt-6">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Video className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-gray-900 mb-2">Video Consultation</h3>
              <p className="text-gray-600 text-sm mb-4">
                Face-to-face consultation with a doctor via video call
              </p>
              <Button className="w-full" onClick={() => handleStartConsultation('video')}>
                Start Video Call
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-600">
            <CardContent className="pt-6">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-gray-900 mb-2">Chat Consultation</h3>
              <p className="text-gray-600 text-sm mb-4">
                Text-based consultation for quick medical queries
              </p>
              <Button className="w-full" onClick={() => handleStartConsultation('chat')}>
                Start Chat
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-2 hover:border-blue-600">
            <CardContent className="pt-6">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Phone className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-gray-900 mb-2">Phone Consultation</h3>
              <p className="text-gray-600 text-sm mb-4">
                Talk to a doctor over the phone at your convenience
              </p>
              <Button className="w-full" onClick={() => handleStartConsultation('phone')}>
                Start Call
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* How it Works */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>How It Works</CardTitle>
            <CardDescription>Get started in just a few simple steps</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600">1</span>
                </div>
                <p className="text-sm">Choose your preferred consultation method</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600">2</span>
                </div>
                <p className="text-sm">Connect with an available doctor</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600">3</span>
                </div>
                <p className="text-sm">Discuss your health concerns</p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600">4</span>
                </div>
                <p className="text-sm">Receive medical advice and prescription</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Available Doctors */}
        <Card>
          <CardHeader>
            <CardTitle>Doctors Available Now</CardTitle>
            <CardDescription>
              {availableDoctors.length} doctors ready for instant consultation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableDoctors.map((doctor) => (
                <div
                  key={doctor.id}
                  className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50"
                >
                  <ImageWithFallback
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{doctor.name}</p>
                    <p className="text-xs text-gray-600">{doctor.specialty}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs">{doctor.rating}</span>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                    Online
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Benefits */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-6">
              <Clock className="h-8 w-8 text-blue-600 mb-3" />
              <h3 className="text-gray-900 mb-2">Quick Response</h3>
              <p className="text-gray-600 text-sm">
                Connect with a doctor within minutes, no waiting required
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <CheckCircle className="h-8 w-8 text-blue-600 mb-3" />
              <h3 className="text-gray-900 mb-2">Verified Doctors</h3>
              <p className="text-gray-600 text-sm">
                All doctors are licensed and verified healthcare professionals
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <MessageSquare className="h-8 w-8 text-blue-600 mb-3" />
              <h3 className="text-gray-900 mb-2">Secure Platform</h3>
              <p className="text-gray-600 text-sm">
                Your consultations are private and HIPAA compliant
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Consultation Dialog */}
        <Dialog open={showConsultation} onOpenChange={setShowConsultation}>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>
                {selectedMethod === 'video' && 'Video Consultation'}
                {selectedMethod === 'chat' && 'Chat Consultation'}
                {selectedMethod === 'phone' && 'Phone Consultation'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {selectedMethod === 'video' && (
                <div className="bg-gray-900 rounded-lg aspect-video flex items-center justify-center">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1758691463606-1493d79cc577?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWxlbWVkaWNpbmUlMjB2aWRlbyUyMGNhbGx8ZW58MXx8fHwxNzYxNjY5NzM3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Video consultation"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
              )}

              {selectedMethod === 'chat' && (
                <div className="border border-gray-200 rounded-lg p-4 min-h-[300px] bg-gray-50">
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <div className="bg-blue-600 text-white rounded-lg p-3 max-w-xs">
                        <p className="text-sm">Hello! I'm Dr. Johnson. How can I help you today?</p>
                      </div>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <div className="bg-gray-200 rounded-lg p-3 max-w-xs">
                        <p className="text-sm">Hi Doctor, I have a question about...</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {selectedMethod === 'phone' && (
                <div className="text-center py-12">
                  <Phone className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-900 mb-2">Connecting you to a doctor...</p>
                  <p className="text-gray-600 text-sm">Please stay on the line</p>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Button variant="destructive" onClick={handleEndConsultation} className="flex-1">
                  End Consultation
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
