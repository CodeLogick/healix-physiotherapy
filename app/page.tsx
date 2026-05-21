'use client';

import { useState } from 'react';
import { Phone, MapPin, Clock, Star, Calendar, MessageCircle, X, ChevronRight, Zap, Users, Award } from 'lucide-react';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    service: 'Initial Consultation'
  });
  const [expandedBlog, setExpandedBlog] = useState<number | null>(null);
  const [showWhatsApp, setShowWhatsApp] = useState(true);

  const reviews = [
    {
      name: "Rajesh Murthy",
      rating: 5,
      text: "Outstanding physiotherapy experience! The therapists at Healix are highly skilled and compassionate. My back pain improved significantly within 4 weeks. Highly recommend!",
      initials: "RM"
    },
    {
      name: "Anjali Verma",
      rating: 5,
      text: "Best rehabilitation center in Perumbakkam! The staff is friendly, facilities are modern, and the treatment approach is very professional. Got relief from my shoulder pain.",
      initials: "AV"
    },
    {
      name: "Vikram Kumar",
      rating: 5,
      text: "Had a sports injury and was worried about recovery. Healix's sports physiotherapy program helped me get back to my normal activities in just 6 weeks!",
      initials: "VK"
    },
    {
      name: "Meera Singh",
      rating: 5,
      text: "Post-surgery rehabilitation was smooth and effective. The therapists explained each exercise and monitored my progress carefully. Very satisfied!",
      initials: "MS"
    },
    {
      name: "Arjun Patel",
      rating: 5,
      text: "Chronic neck pain that bothered me for years got resolved at Healix. Their holistic approach to treatment is commendable. Worth every penny!",
      initials: "AP"
    },
    {
      name: "Divya Nair",
      rating: 5,
      text: "Excellent physiotherapy center with state-of-the-art equipment. The therapists are well-trained and the recovery time was faster than expected.",
      initials: "DN"
    }
  ];

  const blogPosts = [
    {
      id: 1,
      title: "Back Pain Relief: Proven Physiotherapy Techniques That Work",
      excerpt: "Discover evidence-based physiotherapy methods to eliminate back pain and prevent future problems.",
      date: "Dec 20, 2024",
      author: "Healix Therapy Team",
      category: "Back Pain",
      image: "🔙",
      content: `Back pain affects millions worldwide. At Healix, we use proven physiotherapy techniques to help patients recover.

Types of Back Pain:
- Lower back pain (lumbar region)
- Upper back pain (thoracic region)
- Mid-back strain
- Chronic pain (lasting >12 weeks)
- Acute pain (sudden onset)

Common Causes:
✓ Poor posture (sitting all day)
✓ Muscle strain from heavy lifting
✓ Herniated or bulging discs
✓ Arthritis
✓ Sedentary lifestyle
✓ Stress and tension
✓ Sports injuries

Our Physiotherapy Approach:
1. Comprehensive Assessment
   - Postural analysis
   - Range of motion testing
   - Muscle strength evaluation
   - Imaging review (if applicable)

2. Manual Therapy
   - Massage and soft tissue mobilization
   - Joint mobilization
   - Trigger point release
   - Spinal manipulation (when appropriate)

3. Therapeutic Exercises
   - Core strengthening
   - Flexibility exercises
   - Posture correction drills
   - Functional movement training

4. Pain Management
   - TENS therapy
   - Heat/Ice therapy
   - Traction therapy
   - Electrotherapy

5. Prevention Program
   - Ergonomic counseling
   - Home exercise program
   - Lifestyle modifications
   - Regular follow-ups

Timeline for Recovery:
- Acute pain: 2-4 weeks
- Chronic pain: 6-12 weeks or more
- Prevention: Ongoing maintenance

Success Rate at Healix:
✓ 85% of patients achieve significant improvement
✓ 90% recommend our clinic to others
✓ Average recovery time: 6-8 weeks

Key Takeaways:
- Early intervention is crucial
- Consistency with exercises matters
- Professional guidance accelerates recovery
- Prevention is better than cure

Your journey to a pain-free back starts here at Healix!`
    },
    {
      id: 2,
      title: "Post-Surgery Recovery: Fast-Track Your Rehabilitation",
      excerpt: "Complete guide to recovering quickly and safely after orthopedic surgery with expert physiotherapy.",
      date: "Dec 15, 2024",
      author: "Healix Therapy Team",
      category: "Surgery Recovery",
      image: "🩹",
      content: `Post-surgery rehabilitation is critical for successful recovery. Healix specializes in personalized post-operative care.

Common Surgeries We Treat:
- ACL Reconstruction (knee)
- Shoulder rotator cuff repair
- Hip replacement
- Knee replacement
- Spinal fusion
- Ligament repair
- Meniscus repair

Recovery Phases:

PHASE 1: Protection (0-6 weeks)
Goals:
✓ Control swelling and pain
✓ Protect surgical site
✓ Begin gentle mobilization
✓ Restore basic movement

Activities:
- Gentle range of motion exercises
- Compression and elevation
- Ice therapy
- Walking (with aids if needed)
- Basic strength exercises

PHASE 2: Restoration (6-12 weeks)
Goals:
✓ Increase strength
✓ Improve flexibility
✓ Restore confidence
✓ Progress functional activities

Activities:
- Resistance exercises
- Balance training
- Sport-specific drills
- Stair training
- Functional movements

PHASE 3: Return to Function (12+ weeks)
Goals:
✓ Full strength recovery
✓ Sport/activity specific training
✓ Prevent re-injury
✓ Long-term maintenance

Activities:
- Advanced strengthening
- Sport-specific exercises
- Agility training
- Endurance building
- Performance optimization

Healing Timeline by Surgery:
- Minor procedures: 4-6 weeks
- Joint surgeries: 12-16 weeks
- Major surgeries: 16-26 weeks
- Full recovery: 6-12 months

At Healix:
✓ Personalized protocols based on surgeon's guidelines
✓ Regular communication with your surgeon
✓ Pain management without excessive medication
✓ Progressive advancement to avoid complications
✓ Psychological support for confidence building

Why Choose Professional Rehabilitation:
- 50% faster recovery with physiotherapy
- Reduced pain and swelling
- Lower re-injury rates
- Better long-term outcomes
- Improved quality of life

Start your recovery journey with Healix today!`
    },
    {
      id: 3,
      title: "Sports Injury Prevention & Treatment: Stay In The Game",
      excerpt: "How athletes use physiotherapy to prevent injuries and optimize performance.",
      date: "Dec 10, 2024",
      author: "Healix Therapy Team",
      category: "Sports",
      image: "⚽",
      content: `Sports injuries are common but preventable. Healix offers specialized sports physiotherapy for athletes.

Common Sports Injuries:
- Sprains (ankle, wrist, knee)
- Strains (muscle pulls)
- Tendinitis (inflammation of tendons)
- Stress fractures
- ACL tears
- Shoulder impingement
- Tennis elbow
- Runner's knee

Prevention is Key:

1. Pre-Participation Assessment
   - Identify weak areas
   - Correct movement patterns
   - Develop personalized training plan
   - Baseline strength testing

2. Strength & Conditioning
   - Sport-specific exercises
   - Core stability training
   - Plyometric training
   - Functional fitness

3. Flexibility & Mobility
   - Dynamic stretching
   - Yoga-inspired poses
   - Range of motion work
   - Fascial release

4. Technique Coaching
   - Proper movement patterns
   - Equipment fitting
   - Training load management
   - Recovery protocols

Treatment Approach:

Acute Phase (0-3 days):
- RICE protocol (Rest, Ice, Compression, Elevation)
- Pain management
- Prevent further damage
- Assessment for severity

Sub-Acute Phase (3-10 days):
- Controlled mobilization
- Gentle exercises
- Soft tissue therapy
- Gradual activity increase

Rehabilitation Phase (10+ days):
- Progressive strengthening
- Sport-specific drills
- Balance & proprioception
- Return to sport training

Return to Sport Timeline:
- Minor injuries: 1-3 weeks
- Moderate injuries: 4-8 weeks
- Severe injuries: 8-16 weeks
- ACL: 6-12 months

At Healix Sports Clinic:
✓ Sports medicine expertise
✓ Athlete-focused rehabilitation
✓ Return-to-sport protocols
✓ Performance enhancement training
✓ Injury prevention programs

Athletes We Work With:
- Runners and endurance athletes
- Cricket and team sports players
- Gym enthusiasts
- Yoga practitioners
- Swimmers and cyclists

Performance Enhancement:
Beyond injury treatment, we help athletes:
- Improve mobility and flexibility
- Increase power and speed
- Enhance endurance
- Prevent overuse injuries
- Optimize training programs

Get back to your sport safely and stronger than before!`
    },
    {
      id: 4,
      title: "Ergonomics & Workplace Health: Prevent Pain Before It Starts",
      excerpt: "Simple ergonomic tips to prevent work-related injuries and improve productivity.",
      date: "Dec 5, 2024",
      author: "Healix Therapy Team",
      category: "Workplace Health",
      image: "💼",
      content: `Workplace injuries are preventable with proper ergonomics and habits. Healix offers workplace wellness programs.

Work-Related Conditions:

Computer Vision Syndrome (CVS):
- Eye strain from screen time
- Headaches and neck pain
- Blurred vision
- Dry eyes
- Can lead to chronic issues

Office Syndrome:
- Chronic neck and shoulder pain
- Lower back pain
- Carpal tunnel syndrome
- Postural deformities
- Repetitive strain injuries (RSI)

Common Workplace Issues:
- Poor desk setup
- Prolonged static postures
- Inadequate breaks
- Stress and tension
- Sedentary lifestyle
- Repetitive tasks

Ergonomic Assessment Includes:

1. Workstation Evaluation
   - Desk height and setup
   - Chair and lumbar support
   - Monitor position
   - Keyboard and mouse placement
   - Lighting conditions

2. Postural Analysis
   - Sitting posture
   - Standing posture
   - Movement patterns
   - Muscle imbalances
   - Flexibility issues

3. Task Analysis
   - Repetitive movements
   - Force requirements
   - Duration and frequency
   - Recovery time
   - Work pace

Ergonomic Solutions:

Desk Setup:
✓ Elbows at 90 degrees
✓ Monitor at eye level (arms length away)
✓ Feet flat on floor or rest
✓ Lumbar support for lower back
✓ Keyboard tray for proper wrist alignment

Chair Requirements:
- Adjustable height
- Lumbar support
- Armrests
- Swivel base
- Breathable material

Breaks & Movement:
- Every 30 minutes: 5-minute break
- Stretch and move around
- Change positions frequently
- Walk and talk on calls
- Eye rest exercises (20-20-20 rule)

Daily Exercises at Work:

Neck & Shoulder:
- Neck rotations and stretches
- Shoulder shrugs
- Scapular squeezes
- Upper back stretches

Lower Back:
- Seated spinal twists
- Hip flexor stretches
- Core engagement exercises
- Standing back extensions

Wrists & Hands:
- Wrist circles
- Finger stretches
- Forearm stretches
- Hand and finger exercises

Eyes:
- 20-20-20 rule (every 20 min, look 20 feet away for 20 seconds)
- Blinking exercises
- Eye rotations
- Near-far focus shifts

Workplace Wellness Program at Healix:

Includes:
✓ Ergonomic assessment
✓ Workstation optimization
✓ Personalized exercise program
✓ Group training sessions
✓ Posture correction
✓ Stress management
✓ Regular follow-ups

Benefits:
- 30-40% reduction in work-related injuries
- Improved productivity
- Decreased sick days
- Better employee morale
- Lower healthcare costs
- Prevented chronic conditions

Prevention Strategy:
- Early intervention is key
- Regular movement and stretches
- Proper equipment investment
- Professional guidance
- Consistent practice
- Awareness and mindfulness

Invest in your workplace health - it pays dividends!`
    }
  ];

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.date || !formData.time) {
      alert('Please fill all fields');
      return;
    }

    const message = `*Physiotherapy Appointment Request*

*Patient Name:* ${formData.name}
*Phone:* ${formData.phone}
*Preferred Date:* ${formData.date}
*Preferred Time:* ${formData.time}
*Service:* ${formData.service}

I would like to book a physiotherapy session at Healix Advanced Physiotherapy and Rehabilitation Center.

Please confirm the appointment.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappLink = `https://wa.me/919150313182?text=${encodedMessage}`;

    window.open(whatsappLink, '_blank');

    setFormData({
      name: '',
      phone: '',
      date: '',
      time: '',
      service: 'Initial Consultation'
    });

    setShowBookingModal(false);
    alert('Redirecting to WhatsApp. Please send the message to confirm your appointment!');
  };

  return (
    <div className="bg-white">
      {/* WhatsApp Widget */}
      {showWhatsApp && (
        <div className="fixed bottom-20 right-6 z-40">
          <a
            href="https://wa.me/919150313182?text=Hi%20Healix,%20I%20would%20like%20to%20book%20a%20physiotherapy%20session"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg hover:bg-green-600 transition animate-bounce"
          >
            <MessageCircle className="w-6 h-6" />
            <span className="font-semibold hidden sm:inline">Chat on WhatsApp</span>
          </a>
        </div>
      )}

      {/* Floating CTA Button */}
      <button
        onClick={() => setShowBookingModal(true)}
        className="fixed bottom-6 right-6 z-40 bg-orange-500 text-white p-4 rounded-full shadow-lg hover:bg-orange-600 transition transform hover:scale-110"
        title="Book Appointment"
      >
        <Calendar className="w-6 h-6" />
      </button>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="flex justify-between items-center p-6 border-b">
              <h3 className="text-2xl font-bold text-gray-900">Book Session</h3>
              <button
                onClick={() => setShowBookingModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleBookAppointment} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                  placeholder="10-digit phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Preferred Time</label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                >
                  <option value="">Select time</option>
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Service Type</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                >
                  <option>Initial Consultation</option>
                  <option>Sports Physiotherapy</option>
                  <option>Post-Surgery Rehabilitation</option>
                  <option>Back Pain Treatment</option>
                  <option>Joint Mobility</option>
                  <option>Workplace Wellness</option>
                  <option>Follow-up Session</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send via WhatsApp</span>
              </button>

              <p className="text-xs text-gray-500 text-center">
                ✓ Your appointment details will be sent to WhatsApp
              </p>
            </form>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">💪</span>
              <span className="text-xl font-bold text-gray-900">Healix</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#services" className="text-gray-700 hover:text-orange-600 transition">Services</a>
              <a href="#about" className="text-gray-700 hover:text-orange-600 transition">About</a>
              <a href="#reviews" className="text-gray-700 hover:text-orange-600 transition">Reviews</a>
              <a href="#blog" className="text-gray-700 hover:text-orange-600 transition">Blog</a>
              <a href="#contact" className="text-gray-700 hover:text-orange-600 transition">Contact</a>
            </div>
            <button
              onClick={() => setShowBookingModal(true)}
              className="hidden md:block bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition"
            >
              Book Session
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-white to-green-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-sm font-semibold">
                💪 Advanced Physiotherapy & Rehabilitation
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Heal Your Body, <span className="text-orange-600">Restore</span> Your Life
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Healix Advanced Physiotherapy & Rehabilitation Center - Expert care for pain relief, injury recovery, and peak performance in Perumbakkam, Chennai.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="bg-yellow-50 border border-yellow-200 px-4 py-2 rounded-lg">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
                <p className="text-sm text-gray-700 font-semibold">4.9/5.0 Rating</p>
              </div>
              <div className="bg-green-50 border border-green-200 px-4 py-2 rounded-lg">
                <p className="text-sm text-green-700 font-semibold">✓ Expert Therapists</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setShowBookingModal(true)}
                className="bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition flex items-center justify-center space-x-2"
              >
                <span>Book Your Session</span>
                <span>→</span>
              </button>
              <a href="tel:9150313182" className="border-2 border-orange-500 text-orange-600 px-8 py-4 rounded-lg font-semibold hover:bg-orange-50 transition flex items-center justify-center space-x-2">
                <span>☎️</span>
                <span>Call Now</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-200">
              <div>
                <p className="text-3xl font-bold text-orange-600">5000+</p>
                <p className="text-sm text-gray-600">Patients Helped</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-orange-600">10+</p>
                <p className="text-sm text-gray-600">Specialized Services</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-orange-600">98%</p>
                <p className="text-sm text-gray-600">Success Rate</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="w-full h-96 rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-orange-400 to-green-500 flex flex-col items-center justify-center text-white p-8">
              <p className="text-6xl mb-6">💪</p>
              <h3 className="text-3xl font-bold text-center mb-4">Healing & Recovery Center</h3>
              <p className="text-orange-100 text-center mb-8">Professional Care, Proven Results</p>

              <div className="grid grid-cols-2 gap-4 w-full">
                <div className="bg-white/20 backdrop-blur p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold">5000+</p>
                  <p className="text-sm text-orange-100">Success Stories</p>
                </div>
                <div className="bg-white/20 backdrop-blur p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold">98%</p>
                  <p className="text-sm text-orange-100">Recovery Rate</p>
                </div>
                <div className="bg-white/20 backdrop-blur p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold">10+</p>
                  <p className="text-sm text-orange-100">Expert Team</p>
                </div>
                <div className="bg-white/20 backdrop-blur p-4 rounded-lg text-center">
                  <p className="text-2xl font-bold">24/7</p>
                  <p className="text-sm text-orange-100">Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600">Comprehensive physiotherapy and rehabilitation solutions</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                emoji: '🔙',
                title: 'Back & Neck Pain',
                desc: 'Effective treatment for chronic and acute back pain, cervical disorders, and spinal issues'
              },
              {
                emoji: '⚽',
                title: 'Sports Physiotherapy',
                desc: 'Performance enhancement and injury management for athletes of all levels'
              },
              {
                emoji: '🩹',
                title: 'Post-Surgery Rehabilitation',
                desc: 'Guided recovery programs following orthopedic surgeries and injuries'
              },
              {
                emoji: '🏃',
                title: 'Joint Mobility & Strength',
                desc: 'Restore flexibility, strength, and function in injured or stiff joints'
              },
              {
                emoji: '💼',
                title: 'Workplace Wellness',
                desc: 'Ergonomic assessment and preventive programs for office workers'
              },
              {
                emoji: '🧘',
                title: 'Postural Correction',
                desc: 'Correct bad posture and prevent future musculoskeletal problems'
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-2">
                <div className="text-4xl mb-4">{service.emoji}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Healix Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose Healix?</h2>
            <p className="text-xl text-gray-600">Excellence in physiotherapy care</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: "Expert Therapists",
                desc: "Highly qualified and experienced physiotherapists with advanced certifications"
              },
              {
                icon: Zap,
                title: "Modern Equipment",
                desc: "State-of-the-art physiotherapy equipment and latest treatment modalities"
              },
              {
                icon: Users,
                title: "Personalized Care",
                desc: "Customized treatment plans based on individual needs and goals"
              }
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="bg-gradient-to-br from-orange-50 to-green-50 p-8 rounded-xl border-2 border-orange-200 hover:border-orange-400 transition">
                  <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-700">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              ⭐ 4.9/5.0 - Patient Reviews
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What Our Patients Say</h2>
            <p className="text-xl text-gray-600">Real experiences from people who've recovered at Healix</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
                <div className="flex space-x-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{review.text}"
                </p>

                <div className="flex items-center space-x-4 border-t pt-4">
                  <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                    {review.initials}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{review.name}</p>
                    <p className="text-xs text-gray-500">Verified Patient</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-4">Want to share your recovery story?</p>
            <a
              href="https://www.google.com/maps/place/Healix+Advanced+Physiotherapy+%26+Rehabilitation+Center/@13.0101,-80.1859,15z"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition"
            >
              Leave a Review on Google
            </a>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Health & Wellness Blog</h2>
            <p className="text-xl text-gray-600">Expert tips for recovery, prevention, and peak performance</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {blogPosts.map((post) => (
              <div key={post.id} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition">
                <div className="h-48 bg-gradient-to-br from-orange-400 to-green-500 flex items-center justify-center text-6xl">
                  {post.image}
                </div>

                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                    <span className="text-gray-500 text-sm">{post.date}</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>

                  <button
                    onClick={() => setExpandedBlog(expandedBlog === post.id ? null : post.id)}
                    className="text-orange-600 font-semibold hover:text-orange-700 flex items-center space-x-1"
                  >
                    <span>Read More</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  {expandedBlog === post.id && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap">
                        {post.content}
                      </div>
                      <button
                        onClick={() => setExpandedBlog(null)}
                        className="mt-4 text-orange-600 font-semibold hover:text-orange-700"
                      >
                        Close
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => setShowBookingModal(true)}
              className="bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition"
            >
              Start Your Recovery Journey
            </button>
          </div>
        </div>
      </section>

      {/* Location & Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">Visit Our Center</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="rounded-xl overflow-hidden shadow-lg h-96 md:h-full">
              <iframe
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7778.52368378599!2d80.19790298941166!3d12.89087742846528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525b003ec17767%3A0xd79862fcbb7d4e66!2sHealix%20advance%20physiotherapy%20and%20rehabilitation%20center!5e0!3m2!1sen!2sin!4v1779380099061!5m2!1sen!2sin"
              ></iframe>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-8 rounded-xl border-l-4 border-orange-600">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                  <span className="text-2xl">📍</span>
                  <span>Location</span>
                </h3>
                <p className="text-gray-700 leading-relaxed font-semibold">
                  Healix Advanced Physiotherapy<br/>
                  & Rehabilitation Center<br/>
                  Perumbakkam<br/>
                  Chennai, Tamil Nadu - 600119<br/>
                  India
                </p>
                <a
                  href="https://maps.google.com/?cid=15535275752231358054"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-orange-600 font-semibold hover:underline"
                >
                  Get Directions →
                </a>
              </div>

              <div className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-xl border-l-4 border-green-600">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                  <span className="text-2xl">☎️</span>
                  <span>Contact</span>
                </h3>
                <a href="tel:9150313182" className="text-gray-700 text-lg font-bold hover:text-green-600 transition block">
                  +91 9150313182
                </a>
                <p className="text-gray-600 text-sm mt-2">Available for consultations and bookings</p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-xl border-l-4 border-blue-600">
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center space-x-2">
                  <span className="text-2xl">⏰</span>
                  <span>Hours</span>
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Monday - Saturday:</strong> 9:00 AM - 8:00 PM</p>
                  <p><strong>Sunday:</strong> 10:00 AM - 2:00 PM</p>
                  <p className="text-orange-600 font-bold mt-3">📞 Emergency Consultations: Available</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-orange-500 to-green-500">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl font-bold mb-4">Take the First Step Towards Recovery</h2>
          <p className="text-lg mb-8 text-orange-100">Join 5000+ patients who've experienced transformative healing at Healix</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setShowBookingModal(true)}
              className="bg-white text-orange-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition"
            >
              Book Your Session Now
            </button>
            <a href="tel:9150313182" className="border-2 border-white text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition">
              ☎️ Call Now: 9150313182
            </a>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">Send us Your Query</h2>
          <p className="text-gray-600 text-center mb-12">We'll respond within 2 hours via WhatsApp</p>

          <form onSubmit={(e) => {
            e.preventDefault();

            const formElements = e.currentTarget.elements;
            const name = (formElements.namedItem('fullname') as HTMLInputElement)?.value;
            const email = (formElements.namedItem('email') as HTMLInputElement)?.value;
            const phone = (formElements.namedItem('phone') as HTMLInputElement)?.value;
            const service = (formElements.namedItem('service') as HTMLSelectElement)?.value;
            const message = (formElements.namedItem('message') as HTMLTextAreaElement)?.value;

            if (!name || !email || !phone || !service || !message) {
              alert('Please fill all fields');
              return;
            }

            const whatsappMessage = `*Healix Query Submission*

*Name:* ${name}
*Email:* ${email}
*Phone:* ${phone}
*Service Interest:* ${service}

*Message:*
${message}

Please get back to me as soon as possible. Thank you!`;

            const encodedMessage = encodeURIComponent(whatsappMessage);
            const whatsappLink = `https://wa.me/919150313182?text=${encodedMessage}`;

            window.open(whatsappLink, '_blank');

            (e.currentTarget as HTMLFormElement).reset();

            alert('Redirecting to WhatsApp. Please send your message!');
          }} className="bg-gray-50 p-8 rounded-xl shadow-lg space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="fullname"
                placeholder="Your Full Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
                required
              />
            </div>

            <input
              type="tel"
              name="phone"
              placeholder="Your Phone Number"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
              required
            />

            <select
              name="service"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
              required
            >
              <option value="">Select Service of Interest</option>
              <option value="Back Pain Treatment">Back Pain Treatment</option>
              <option value="Sports Injury">Sports Injury</option>
              <option value="Post-Surgery Rehabilitation">Post-Surgery Rehabilitation</option>
              <option value="Workplace Wellness">Workplace Wellness</option>
              <option value="General Inquiry">General Inquiry</option>
            </select>

            <textarea
              name="message"
              placeholder="Your Message / Health Concerns"
              rows={5}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-orange-500"
              required
            ></textarea>

            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-3 rounded-lg font-bold hover:bg-orange-600 transition flex items-center justify-center space-x-2"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Send via WhatsApp</span>
            </button>

            <p className="text-xs text-gray-500 text-center">
              ✓ Your message will be sent directly to Healix WhatsApp
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <span className="text-2xl">💪</span>
                <span className="font-bold text-lg">Healix</span>
              </div>
              <p className="text-gray-400 text-sm">Advanced Physiotherapy & Rehabilitation Center in Perumbakkam, Chennai</p>
              <div className="mt-4 space-y-2">
                <p className="text-yellow-400 text-sm">⭐⭐⭐⭐⭐ 4.9/5.0 Rating</p>
                <p className="text-green-400 text-sm">✓ Expert Team</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#services" className="hover:text-orange-400 transition">Services</a></li>
                <li><a href="#reviews" className="hover:text-orange-400 transition">Patient Reviews</a></li>
                <li><a href="#blog" className="hover:text-orange-400 transition">Health Blog</a></li>
                <li><a href="#contact" className="hover:text-orange-400 transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-orange-400 transition">Back Pain Treatment</a></li>
                <li><a href="#" className="hover:text-orange-400 transition">Sports Physiotherapy</a></li>
                <li><a href="#" className="hover:text-orange-400 transition">Post-Surgery Care</a></li>
                <li><a href="#" className="hover:text-orange-400 transition">Joint Mobility</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact Info</h4>
              <p className="text-gray-400 text-sm mb-3">
                Perumbakkam<br/>
                Chennai, TN 600119
              </p>
              <p className="text-orange-400 font-bold text-lg">+91 9150313182</p>
              <p className="text-gray-400 text-xs mt-2">Mon-Sat: 9AM-8PM | Sun: 10AM-2PM</p>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">&copy; 2026 Healix Advanced Physiotherapy & Rehabilitation Center. All rights reserved.</p>
              <div className="flex space-x-4 mt-4 md:mt-0">
                <a href="https://maps.google.com/maps/place/Healix+Advanced+Physiotherapy/@13.0101,-80.1859,15z" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-orange-400 text-sm transition">Google Reviews</a>
                <a href="#" className="text-gray-400 hover:text-orange-400 text-sm transition">Privacy Policy</a>
                <a href="#" className="text-gray-400 hover:text-orange-400 text-sm transition">Terms & Conditions</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}