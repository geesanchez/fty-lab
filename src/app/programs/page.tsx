import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import Link from 'next/link';

export default function Programs() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-brand-black text-white">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">Training Programs</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Choose the program that fits your schedule, skill level, and goals. All programs focus on technical development and tactical understanding.
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Monthly Training */}
            <Card className="border-2 hover:border-brand-gold transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl">Monthly Training Membership</CardTitle>
                <div className="text-4xl font-bold text-brand-gold">$180<span className="text-lg text-gray-500">/month</span></div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="font-semibold">Schedule:</p>
                  <p className="text-gray-600">Tuesdays & Thursdays 7-8 PM</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Sessions:</p>
                  <p className="text-gray-600">8 sessions per month</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Group Size:</p>
                  <p className="text-gray-600">Limited to 8 players</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Focus:</p>
                  <p className="text-gray-600">Technical skills, ball control, passing, shooting</p>
                </div>
                <Button
                  asChild
                  className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                >
                  <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                    Book Now
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* 3-Month Package */}
            <Card className="border-2 border-brand-gold bg-brand-black text-white hover:border-brand-gold/80 transition-colors relative">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-brand-gold text-brand-black">
                Best Value - Save $180!
              </Badge>
              <CardHeader>
                <CardTitle className="text-2xl text-white">3-Month Training Package</CardTitle>
                <div className="text-4xl font-bold text-brand-gold">$540<span className="text-lg text-gray-300"> (Get 1 FREE!)</span></div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="font-semibold text-white">Schedule:</p>
                  <p className="text-gray-300">Tuesdays & Thursdays 7-8 PM</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold text-white">Sessions:</p>
                  <p className="text-gray-300">32 sessions total (4 months of training)</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold text-white">Group Size:</p>
                  <p className="text-gray-300">Limited to 15 players</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold text-white">Focus:</p>
                  <p className="text-gray-300">Progressive skill development, tactical awareness</p>
                </div>
                <Button
                  asChild
                  className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                >
                  <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                    Book Now
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* 4v4 Pickup Soccer */}
            <Card className="border-2 hover:border-brand-gold transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl">4v4 Pickup Soccer (18+)</CardTitle>
                <div className="text-4xl font-bold text-brand-gold">$10<span className="text-lg text-gray-500">/session</span></div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="font-semibold">Schedule:</p>
                  <p className="text-gray-600">Monday nights 8-10 PM</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Format:</p>
                  <p className="text-gray-600">Winner stays on format</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Group Size:</p>
                  <p className="text-gray-600">Limited to 20 players</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Focus:</p>
                  <p className="text-gray-600">Competitive play, fitness, skill application</p>
                </div>
                <Button
                  asChild
                  className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                >
                  <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                    Book Now
                  </Link>
                </Button>
              </CardContent>
            </Card>



            {/* Private Training 1-on-1 */}
            <Card className="border-2 hover:border-brand-gold transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl">Private Training (1-on-1)</CardTitle>
                <div className="text-4xl font-bold text-brand-gold">$100<span className="text-lg text-gray-500">/session</span></div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="font-semibold">Schedule:</p>
                  <p className="text-gray-600">Flexible scheduling</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Duration:</p>
                  <p className="text-gray-600">60 minutes per session</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Group Size:</p>
                  <p className="text-gray-600">1-on-1 personalized training</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Focus:</p>
                  <p className="text-gray-600">Customized programs, specific skill development</p>
                </div>
                <Button
                  asChild
                  className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                >
                  <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                    Book Now
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Private Training Small Groups */}
            <Card className="border-2 hover:border-brand-gold transition-colors">
              <CardHeader>
                <CardTitle className="text-2xl">Private Training (Small Groups)</CardTitle>
                <div className="text-4xl font-bold text-brand-gold">$40<span className="text-lg text-gray-500">/player</span></div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <p className="font-semibold">Schedule:</p>
                  <p className="text-gray-600">Flexible scheduling</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Duration:</p>
                  <p className="text-gray-600">60 minutes per session</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Group Size:</p>
                  <p className="text-gray-600">2-3 players (private training)</p>
                </div>
                <div className="space-y-2">
                  <p className="font-semibold">Focus:</p>
                  <p className="text-gray-600">Team-specific training, position-specific skills</p>
                </div>
                <Button
                  asChild
                  className="w-full bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
                >
                  <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
                    Book Now
                  </Link>
                </Button>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our training programs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>What age groups do you train?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We welcome players aged 5-18, with programs designed for different skill levels and developmental stages. Our coaches adapt training methods to each age group's needs.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>What should players bring to training?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Players should bring soccer turf/flat shoes, shin guards, a water bottle, and appropriate athletic wear. We provide all training equipment including balls and cones.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Can I try a session before committing?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We do not offer trial sessions. We recommend reviewing our program details and contacting us with any questions about our training methodology and approach.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>What if I miss a session?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Missed sessions are counted as used regardless of attendance. Players are responsible for attending their scheduled sessions.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Do you offer refunds?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  We do not offer refunds. All purchases are final once payment is processed.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>What makes FTY LAB different?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Our coaches are current and former professional players. We focus on small group sizes, technical development, and creating a positive learning environment for all skill levels.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 px-4 bg-brand-black text-white">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Training?</h2>
          <p className="text-xl mb-8 text-gray-300">
            Get training tips, exclusive drills, and updates on new programs
          </p>
          <div className="max-w-md mx-auto flex space-x-4 mb-8">
            <Input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
            />
            <Button className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold">
              Subscribe
            </Button>
          </div>
          <Button
            asChild
            size="lg"
            className="bg-brand-gold hover:bg-brand-gold/90 text-brand-black font-semibold"
          >
            <Link href="https://book-ftylab.as.me/?appointmentType=category:Training%20Programs" target="_blank">
              Book Your First Session
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
