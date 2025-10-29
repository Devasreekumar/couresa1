import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { ImageWithFallback } from '../components/file/ImageWithFallback';
import { Search, Video, Calendar, Shield, Clock, Users, Star, Heart } from 'lucide-react';

export function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-white mb-6">
                Your Health, Our Priority
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Connect with qualified doctors, get instant consultations, and manage your
                health from the comfort of your home.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/find-doctor">
                  <Button size="lg" variant="secondary">
                    Find a Doctor
                  </Button>
                </Link>
                <Link to="/instant-consultation">
                  <Button size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-blue-600">
                    Instant Consultation
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwY29uc3VsdGF0aW9ufGVufDF8fHx8MTc2MTY2Nzc1Mnww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Medical consultation"
                className="rounded-lg shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-gray-900 mb-4">Why Choose MediCare?</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Experience healthcare like never before with our comprehensive platform
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-blue-600 transition-colors">
              <CardContent className="pt-6">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Search className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-gray-900 mb-2">Find Doctors</h3>
                <p className="text-gray-600">
                  Search and connect with qualified healthcare professionals across various specialties
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-600 transition-colors">
              <CardContent className="pt-6">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Video className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-gray-900 mb-2">Instant Consultation</h3>
                <p className="text-gray-600">
                  Get immediate medical advice through video or chat consultations
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-600 transition-colors">
              <CardContent className="pt-6">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-gray-900 mb-2">Book Appointments</h3>
                <p className="text-gray-600">
                  Schedule appointments with your preferred doctors at your convenience
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-600 transition-colors">
              <CardContent className="pt-6">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-gray-900 mb-2">Secure & Private</h3>
                <p className="text-gray-600">
                  Your health data is protected with industry-leading security measures
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-600 transition-colors">
              <CardContent className="pt-6">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-gray-900 mb-2">24/7 Availability</h3>
                <p className="text-gray-600">
                  Access healthcare services anytime, anywhere, whenever you need
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-600 transition-colors">
              <CardContent className="pt-6">
                <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-gray-900 mb-2">Expert Doctors</h3>
                <p className="text-gray-600">
                  Connect with verified and experienced medical professionals
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="flex items-center justify-center mb-2">
                <Users className="h-8 w-8" />
              </div>
              <div className="mb-1">10,000+</div>
              <p className="text-blue-100">Active Patients</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <Heart className="h-8 w-8" />
              </div>
              <div className="mb-1">500+</div>
              <p className="text-blue-100">Qualified Doctors</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <Star className="h-8 w-8" />
              </div>
              <div className="mb-1">4.8/5</div>
              <p className="text-blue-100">Average Rating</p>
            </div>
            <div>
              <div className="flex items-center justify-center mb-2">
                <Calendar className="h-8 w-8" />
              </div>
              <div className="mb-1">50,000+</div>
              <p className="text-blue-100">Consultations</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-50 to-blue-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-gray-900 mb-6">
            Ready to Take Control of Your Health?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Join thousands of patients who trust MediCare for their healthcare needs
          </p>
          <Link to="/signup">
            <Button size="lg">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
