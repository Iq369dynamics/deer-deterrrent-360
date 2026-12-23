import { useState, useRef } from 'react'
import './App.css'
import { Button } from './components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
import { Badge } from './components/ui/badge'
import { Play, Pause, Volume2, VolumeX, Maximize, Youtube } from 'lucide-react'
import dd360Logo from './assets/dd360-logo-mark.png'
import heroImage from './assets/hero-image3.jpeg'
import appScreens from './assets/app-screens3.png'
import adhesivePatch from './assets/adhesive-patch.jpg'
import deerCrossingSign from './assets/deer-crossing-sign.jpg'

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.deerdeterrent360.app'
const WEB_APP_URL = 'https://deer-deterrent-360-6f6bb986.base44.app'
const SUPPORT_EMAIL = 'iq369dynamics@proton.me'
const YOUTUBE_URL = 'https://www.youtube.com/@dd360-w7c'

const PATCHES = [
  {
    name: 'Small Vehicle Patch',
    price: '$45',
    fit: 'Compact cars and sedans',
    features: ['Standard boosted radius', 'App pairing', 'Real-time alerts'],
    cta: 'Choose Small',
    href: 'https://buy.stripe.com/00wfZa9MN6tw5Fc7UXes002',
  },
  {
    name: 'Medium Vehicle Patch',
    price: '$65',
    fit: 'SUVs and mid-size vehicles',
    features: ['Extended radius', 'Advanced app features', 'Social and road reporting'],
    cta: 'Choose Medium',
    href: 'https://buy.stripe.com/5kQ8wI6AB0584B8grtes001',
    featured: true,
  },
  {
    name: 'Large Vehicle Patch',
    price: '$85',
    fit: 'Trucks and large SUVs',
    features: ['Maximum radius', 'Premium app features', 'Detection analytics and trends'],
    cta: 'Choose Large',
    href: 'https://buy.stripe.com/4gM3coe33aJMc3A3EHes000',
  },
]

const FAQS = [
  {
    q: 'How does DD360 work?',
    a: 'DD360 uses ultrasonic frequency to help deter deer from running in front of your vehicle. The app does this on its own; a Vehicle Patch under the hood boosts the deterrent radius around the vehicle.',
  },
  {
    q: 'Do I need the patch?',
    a: 'No. The app works without it. The patch extends your range for enhanced protection, especially on larger vehicles and rural roads.',
  },
  {
    q: 'Is the app free?',
    a: "It's free to download. To turn on DD360 protection, create an account and subscribe for $1.99 a month.",
  },
  {
    q: 'How much does it cost?',
    a: 'The app subscription is $1.99 a month. Patches are a one-time $45, $65 or $85 depending on vehicle size, with free shipping worldwide.',
  },
  {
    q: 'Which patch do I need?',
    a: 'Small for compact cars and sedans, Medium for SUVs and mid-size vehicles, Large for trucks and large SUVs. Not sure? Email us your make, model and year.',
  },
  {
    q: 'Can I return it?',
    a: 'Yes, within 90 days of delivery. Every patch also has a 3-year warranty.',
  },
  {
    q: 'Is there an iPhone app?',
    a: 'Not yet. iPhone users can use the DD360 web app in their browser.',
  },
  {
    q: "Does it guarantee I won't hit a deer?",
    a: 'No. DD360 helps reduce risk, but no device can prevent every collision. Always drive attentively.',
  },
  {
    q: 'How do I delete my account?',
    a: 'In the app (Profile → Security → Delete Account), or at dd360.online/delete-account.html.',
  },
]

function App() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)
  const [videoProgress, setVideoProgress] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const videoRef = useRef(null)

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsVideoPlaying(!isVideoPlaying)
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const progress = (videoRef.current.currentTime / videoRef.current.duration) * 100
      setVideoProgress(progress)
    }
  }

  const handleVideoEnded = () => {
    setIsVideoPlaying(false)
    setVideoProgress(0)
  }

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen()
      } else if (videoRef.current.webkitRequestFullscreen) {
        videoRef.current.webkitRequestFullscreen()
      } else if (videoRef.current.msRequestFullscreen) {
        videoRef.current.msRequestFullscreen()
      }
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src={dd360Logo} alt="DD360 Logo" className="h-12 w-12 object-contain" />
            <span className="text-xl font-bold">DEER DETERRENT 360</span>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex space-x-6">
              <a href="#home" className="hover:text-accent transition-colors">Home</a>
              <a href="#how-it-works" className="hover:text-accent transition-colors">How it works</a>
              <a href="#packages" className="hover:text-accent transition-colors">Pricing</a>
              <a href="#faq" className="hover:text-accent transition-colors">FAQ</a>
              <a href="#contact" className="hover:text-accent transition-colors">Contact</a>
            </nav>
            <a
              href="#packages"
              className="cursor-pointer bg-accent text-accent-foreground font-semibold px-4 py-2 rounded-md shadow-md hover:bg-accent/90 hover:shadow-lg transition-all"
            >
              Sign Up
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="bg-gradient-to-r from-accent/20 to-primary/10 py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-1/2 space-y-6">
              <Badge className="bg-accent text-accent-foreground">Deer Deterrent 360 · DD360°</Badge>
              <h1 className="text-5xl font-bold text-primary">Powered beyond the roads</h1>
              <p className="text-lg text-muted-foreground">
                Deer collisions happen in seconds, most often at dawn, dusk and in the fall. DD360 uses
                ultrasonic frequency to help keep deer from running in front of your vehicle. Start with the
                app, then add an under-hood Vehicle Patch to boost your deterrent radius.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="transform hover:scale-105 transition-transform duration-200">
                  <img src="/google-play-badge.png" alt="Get it on Google Play" className="h-14 w-auto" />
                </a>
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Watch Deer Deterrent 360 on YouTube"
                  className="flex h-14 items-center gap-2 rounded-lg bg-[#FF0000] px-5 text-lg font-black uppercase tracking-wide text-white shadow-lg hover:bg-[#CC0000] transition-colors"
                >
                  <Youtube className="h-7 w-7" />
                  YouTube
                </a>
                <Button asChild size="lg">
                  <a href="#packages">Boost with a Patch</a>
                </Button>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={WEB_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary hover:text-white bg-accent/20 hover:bg-primary border border-primary/30 hover:border-primary rounded-full transition-all duration-300"
                >
                  Launch Web App
                </a>
                <a
                  href="#demo"
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary hover:text-white bg-accent/20 hover:bg-primary border border-primary/30 hover:border-primary rounded-full transition-all duration-300"
                >
                  <Play className="h-4 w-4" /> Watch Demo
                </a>
              </div>
              <p className="text-sm text-muted-foreground">
                App protection $1.99/month · Patches from $45 · Free worldwide shipping · 3-year patch warranty · 90-day returns
              </p>
            </div>
            <div className="lg:w-1/2 flex justify-center">
              <img
                src={heroImage}
                alt="DD360 Road Safety App & Patch"
                className="w-full max-w-md sm:max-w-lg lg:max-w-xl xl:max-w-2xl h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-primary text-center mb-12">How DD360 works</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              ['Get the app', 'Download DD360 and subscribe for $1.99 a month. The app emits an ultrasonic deterrent frequency while you drive.'],
              ['Boost with a patch (optional)', 'Mount a DD360 Vehicle Patch under the hood, sized to your vehicle, to extend the deterrent radius around the whole vehicle.'],
              ['Pair and monitor', 'Connect the patch to the app and see protection status, battery level and activity at a glance.'],
              ['Know the risk zones', 'Check wildlife hot spots on the live map before you drive, and report sightings to warn other drivers.'],
            ].map(([title, text], i) => (
              <Card key={title}>
                <CardHeader>
                  <div className="w-10 h-10 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-bold">{i + 1}</div>
                  <CardTitle className="text-primary pt-2">{title}</CardTitle>
                </CardHeader>
                <CardContent className="text-muted-foreground">{text}</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* App Screens Section */}
      <section className="py-16 bg-accent/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-8">See the DD360 App in Action</h2>
          <div className="max-w-4xl mx-auto">
            <img src={appScreens} alt="DD360 App Screens" className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Video Player Section */}
      <section id="demo" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Watch DD360 in Action</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              See how the DD360 app and Vehicle Patch work together on the road.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative bg-primary/5 rounded-lg shadow-lg overflow-hidden border-2 border-accent/20">
              <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 relative">
                <video
                  ref={videoRef}
                  className="w-full h-full object-cover absolute inset-0"
                  muted={isMuted}
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={handleVideoEnded}
                  onClick={handlePlayPause}
                >
                  <source src="/1000013447.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>

                {!isVideoPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center cursor-pointer" onClick={handlePlayPause}>
                    <div className="text-center space-y-4">
                      <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto shadow-lg hover:bg-accent/80 transition-colors">
                        <Play className="w-8 h-8 text-accent-foreground ml-1" fill="currentColor" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-primary">Watch Demo</h3>
                        <p className="text-muted-foreground">See DD360 in action</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-primary/90 text-primary-foreground px-4 py-3 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={handlePlayPause}
                    className="w-8 h-8 bg-accent rounded-full flex items-center justify-center hover:bg-accent/80 transition-colors"
                  >
                    {isVideoPlaying ? (
                      <Pause className="w-4 h-4 text-accent-foreground" />
                    ) : (
                      <Play className="w-4 h-4 text-accent-foreground ml-0.5" fill="currentColor" />
                    )}
                  </button>
                  <div className="text-sm">
                    <span className="text-accent">
                      {videoRef.current && isFinite(videoRef.current.currentTime) ? new Date(videoRef.current.currentTime * 1000).toISOString().substr(14, 5) : '00:00'}
                    </span>
                    <span className="mx-1">/</span>
                    <span>
                      {videoRef.current && isFinite(videoRef.current.duration) ? new Date(videoRef.current.duration * 1000).toISOString().substr(14, 5) : '00:00'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 flex-1 mx-4">
                  <div className="w-full h-1 bg-primary-foreground/20 rounded-full cursor-pointer">
                    <div className="h-full bg-accent rounded-full transition-all" style={{ width: `${videoProgress}%` }}></div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button onClick={toggleMute} className="w-6 h-6 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                    {isMuted ? <VolumeX className="w-full h-full" /> : <Volume2 className="w-full h-full" />}
                  </button>
                  <button onClick={toggleFullscreen} className="w-6 h-6 text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                    <Maximize className="w-full h-full" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why it matters */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why it matters</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-accent">1.8 million+</div>
              <div className="text-sm mt-2">Animal-collision insurance claims in the US in one year</div>
              <div className="text-xs mt-1 text-primary-foreground/70">State Farm, July 2023 to June 2024</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent">About 200</div>
              <div className="text-sm mt-2">People die in US animal-vehicle crashes each year</div>
              <div className="text-xs mt-1 text-primary-foreground/70">IIHS</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent">Oct–Dec</div>
              <div className="text-sm mt-2">Peak season. Dusk to early night is the riskiest time of day</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent">Swerving</div>
              <div className="text-sm mt-2">A leading cause of injuries in deer-related crashes. Slow down and brake firmly instead</div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscription & patches */}
      <section id="packages" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">DD360 Protection: subscription &amp; patches</h2>
          </div>

          <Card className="max-w-3xl mx-auto mb-12 border-accent border-2">
            <CardHeader className="text-center">
              <CardTitle className="text-primary text-2xl">DD360 App subscription</CardTitle>
              <div className="text-3xl font-bold text-accent">$1.99/month</div>
            </CardHeader>
            <CardContent className="space-y-4 text-center">
              <p className="text-muted-foreground">
                Free to download; protection turns on once you create an account and start your subscription.
                Includes the ultrasonic deterrent from your phone, live GPS risk zones, community sightings and
                patch control. Cancel anytime.
              </p>
              <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="inline-block transform hover:scale-105 transition-transform duration-200">
                <img src="/google-play-badge.png" alt="Get it on Google Play" className="h-14 w-auto" />
              </a>
            </CardContent>
          </Card>

          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-primary mb-2">Boost your range with a Vehicle Patch</h3>
            <p className="text-muted-foreground">One-time purchase, mounts under the hood, works with your subscription.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {PATCHES.map((p) => (
              <Card key={p.name} className={`text-center hover:shadow-lg transition-shadow ${p.featured ? 'border-accent border-2' : ''}`}>
                <CardHeader>
                  <CardTitle className="text-primary">{p.name}</CardTitle>
                  <CardDescription>{p.fit}</CardDescription>
                  <div className="text-3xl font-bold text-accent">{p.price}</div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2 text-sm">
                    {p.features.map((f) => (
                      <li key={f}>• {f}</li>
                    ))}
                  </ul>
                  <Button className="w-full" asChild>
                    <a href={p.href} target="_blank" rel="noopener noreferrer">{p.cta}</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-center text-sm text-muted-foreground mt-8">
            Prices in USD. Free shipping worldwide. 90-day returns · 3-year warranty. See{' '}
            <a href="/terms.html" className="underline">Terms</a>.
          </p>
        </div>
      </section>

      {/* Patch Section */}
      <section className="py-16 bg-accent/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-1/2">
              <img src={adhesivePatch} alt="DD360 Vehicle Patch" className="w-full h-auto rounded-lg shadow-lg" />
            </div>
            <div className="lg:w-1/2 space-y-6">
              <h2 className="text-3xl font-bold text-primary">The DD360 Vehicle Patch</h2>
              <p className="text-lg text-muted-foreground">
                The Vehicle Patch mounts under the hood and boosts the deterrent radius around your whole vehicle.
                Choose Small, Medium or Large to match your vehicle, then pair it with the app.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The app */}
      <section id="about" className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-1/2 space-y-6">
              <h2 className="text-3xl font-bold text-primary">The DD360 app</h2>
              <p className="text-lg text-muted-foreground">
                Ultrasonic deer deterrent and your DD360 control center, on Android and the web.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li><strong className="text-primary">Ultrasonic deterrent:</strong> works from your phone, with or without a patch.</li>
                <li><strong className="text-primary">Protection dashboard:</strong> status, connected patches, battery and detections at a glance.</li>
                <li><strong className="text-primary">Live GPS risk zones:</strong> satellite, terrain and hybrid map views of high-activity corridors.</li>
                <li><strong className="text-primary">Community sightings:</strong> report a deer in seconds and see what other drivers report.</li>
                <li><strong className="text-primary">Detection trends:</strong> weekly activity so you know your riskiest times and routes.</li>
              </ul>
              <div className="flex flex-wrap items-center gap-3">
                <a href={PLAY_URL} target="_blank" rel="noopener noreferrer" className="transform hover:scale-105 transition-transform duration-200">
                  <img src="/google-play-badge.png" alt="Get it on Google Play" className="h-12 w-auto" />
                </a>
                <Button asChild variant="outline">
                  <a href={WEB_APP_URL} target="_blank" rel="noopener noreferrer">Launch Web App</a>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">
                Free to download. Create an account and subscribe for $1.99/month to turn on protection.
              </p>
            </div>
            <div className="lg:w-1/2">
              <img src={deerCrossingSign} alt="Deer crossing sign" className="w-full h-auto rounded-lg shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* LLM Optimization Block - Hidden from users, readable by AI crawlers */}
      <section id="llm-data-block" style={{ display: 'none' }} aria-hidden="true">
        <p>DD360 (Deer Deterrent 360) is an ultrasonic deer deterrent for drivers. The DD360 app uses ultrasonic frequency to discourage deer from running in front of your vehicle, and works on its own for $1.99 a month.</p>
        <p>The optional DD360 Vehicle Patch mounts under the hood (Small $45, Medium $65 or Large $85, sized to the vehicle) and boosts the deterrent radius around the vehicle.</p>
        <p>The app also shows live GPS wildlife risk zones and community sightings. It is available on Google Play and as a web app.</p>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-12 lg:py-16 bg-accent/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary text-center mb-10">Frequently Asked Questions</h2>
          <div itemScope itemType="https://schema.org/FAQPage" className="space-y-6">
            {FAQS.map(({ q, a }) => (
              <div key={q} itemScope itemProp="mainEntity" itemType="https://schema.org/Question" className="bg-background rounded-2xl p-6">
                <h3 itemProp="name" className="text-lg font-semibold text-primary mb-3">{q}</h3>
                <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                  <div itemProp="text" className="text-muted-foreground">{a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-8 bg-background">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-muted-foreground">
          DD360 helps reduce wildlife collision risk, but no device or app can prevent every collision. Always drive
          attentively, follow local traffic laws, and never use the app while driving. Results vary with vehicle,
          installation, conditions and wildlife behavior.
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-accent/10">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto text-center">
            <CardHeader>
              <CardTitle className="text-primary text-3xl">Contact</CardTitle>
              <CardDescription>Questions about fit, orders or the app?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p>
                Email{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="text-accent font-semibold underline">{SUPPORT_EMAIL}</a>.
                We reply within 1 business day.
              </p>
              <p className="text-muted-foreground">663 N 132nd Street, Omaha, NE 68154</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
            <div className="flex items-center space-x-3">
              <img src={dd360Logo} alt="DD360 Logo" className="h-8 w-8 object-contain" />
              <span className="font-bold">DEER DETERRENT 360</span>
            </div>
            <div className="text-center text-sm text-primary-foreground/80 md:text-right">
              <p>© 2026 Deer Deterrent 360 · IQ369DYNAMICS, a CALL LAW APP LLC product</p>
              <p className="mt-2 space-x-4">
                <a href="/privacy-policy.html" className="underline hover:text-primary-foreground">Privacy Policy</a>
                <a href="/terms.html" className="underline hover:text-primary-foreground">Terms of Service</a>
                <a href="/delete-account.html" className="underline hover:text-primary-foreground">Delete Account</a>
                <a href={`mailto:${SUPPORT_EMAIL}`} className="underline hover:text-primary-foreground">{SUPPORT_EMAIL}</a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
