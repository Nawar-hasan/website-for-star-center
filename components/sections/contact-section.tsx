import { Card } from '@/components/ui/card'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

const contactInfo = [
  {
    icon: Mail,
    title: 'البريد الإلكتروني',
    value: 'starcommercialcenter@gmail.com',
    href: 'mailto:starcommercialcenter@gmail.com',
    gradient: 'from-primary/20 to-primary/5',
    iconColor: 'text-primary',
  },
  {
    icon: Phone,
    title: 'رقم الهاتف',
    value: '+963944734084',
    href: 'tel:+963944734084',
    gradient: 'from-secondary/20 to-secondary/5',
    iconColor: 'text-secondary',
  },
  {
    icon: Phone,
    title: 'رقم بديل',
    value: '+905347227854',
    href: 'tel:+905347227854',
    gradient: 'from-primary/20 to-primary/5',
    iconColor: 'text-primary',
  },
  {
    icon: MapPin,
    title: 'الموقع',
    value: 'حلب الحديثة، سوريا',
    href: '#',
    gradient: 'from-secondary/20 to-secondary/5',
    iconColor: 'text-secondary',
  },
]

const workingHours = [
  { day: 'الاثنين', hours: '09:00 AM - 06:00 PM' },
  { day: 'الثلاثاء', hours: '09:00 AM - 06:00 PM' },
  { day: 'الأربعاء', hours: '09:00 AM - 06:00 PM' },
  { day: 'الخميس', hours: '09:00 AM - 06:00 PM' },
  { day: 'الجمعة', hours: '09:00 AM - 06:00 PM' },
  { day: 'السبت', hours: '09:00 AM - 06:00 PM' },
  { day: 'الأحد', hours: 'مغلق' },
]

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm mb-6">
            <Phone className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">اتصل بنا</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-balance">
            نحن هنا لخدمتك
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto text-pretty">
            تواصل معنا في أي وقت، فريقنا جاهز للإجابة على استفساراتك
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Grid */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.href}
                className="block group"
              >
                <Card className={`backdrop-blur-md bg-gradient-to-br ${info.gradient} border-border/50 p-6 hover:scale-[1.02] transition-transform duration-300 h-full`}>
                  <div className="flex items-start gap-4">
                    <div className="bg-background/50 p-3 rounded-xl">
                      <info.icon className={`w-6 h-6 ${info.iconColor}`} />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-muted-foreground mb-1">{info.title}</div>
                      <div className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors text-balance">
                        {info.value}
                      </div>
                    </div>
                  </div>
                </Card>
              </a>
            ))}
          </div>

          {/* Working Hours */}
          <Card className="backdrop-blur-md bg-card/80 border-border/50 p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary/10 p-3 rounded-xl">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground">ساعات العمل</h3>
            </div>
            
            <div className="space-y-3">
              {workingHours.map((schedule, index) => (
                <div
                  key={index}
                  className={`flex justify-between items-center pb-3 ${
                    index !== workingHours.length - 1 ? 'border-b border-border/50' : ''
                  }`}
                >
                  <span className="text-foreground font-medium">{schedule.day}</span>
                  <span className={`text-sm ${schedule.hours === 'مغلق' ? 'text-destructive' : 'text-muted-foreground'}`}>
                    {schedule.hours}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Social Media Links */}
        <Card className="mt-8 backdrop-blur-md bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20 p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-6">تابعنا على وسائل التواصل</h3>
          <div className="flex justify-center gap-4 flex-wrap">
            {[
              { name: 'WhatsApp', icon: '📱', color: 'hover:bg-green-500/20' },
              { name: 'Instagram', icon: '📷', color: 'hover:bg-pink-500/20' },
              { name: 'Facebook', icon: '👥', color: 'hover:bg-blue-500/20' },
              { name: 'TikTok', icon: '🎵', color: 'hover:bg-purple-500/20' },
            ].map((social) => (
              <button
                key={social.name}
                type="button"
                className={`p-4 rounded-xl bg-card/60 border border-border hover:scale-110 transition-all ${social.color}`}
                aria-label={social.name}
              >
                <span className="text-3xl">{social.icon}</span>
              </button>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}
