import { Button } from '@/components/ui/button'
import { 
  GraduationCap, 
  Code, 
  Network, 
  Database, 
  Shield,
  Star,
  Crown,
  Sparkles,
  BookOpen,
  Trophy
} from 'lucide-react'
import { motion } from 'framer-motion'

const Hero = () => {
  const stats = [
    { icon: GraduationCap, number: "1000+", label: "طالب راضٍ", color: "text-green-600" },
    { icon: Trophy, number: "95%", label: "معدل النجاح", color: "text-yellow-600" },
    { icon: BookOpen, number: "24/7", label: "دعم مستمر", color: "text-blue-600" },
    { icon: Star, number: "50+", label: "خبير متخصص", color: "text-purple-600" }
  ]

  const floatingIcons = [
    { icon: Code, delay: 0, x: 100, y: 50 },
    { icon: Network, delay: 0.5, x: -80, y: 80 },
    { icon: Database, delay: 1, x: 120, y: -60 },
    { icon: Shield, delay: 1.5, x: -100, y: -40 }
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden saudi-pattern">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-yellow-50"></div>
      
      {/* Animated Background Shapes */}
      <motion.div
        className="absolute top-20 right-20 w-32 h-32 bg-green-200 rounded-full opacity-20"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-24 h-24 bg-yellow-200 rounded-full opacity-20"
        animate={{ 
          scale: [1.2, 1, 1.2],
          rotate: [360, 180, 0]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Floating Icons */}
      {floatingIcons.map((item, index) => (
        <motion.div
          key={index}
          className="absolute hidden lg:block"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 0.1,
            scale: 1,
            x: [0, item.x, 0],
            y: [0, item.y, 0]
          }}
          transition={{ 
            delay: item.delay,
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <item.icon className="w-16 h-16 text-green-600" />
        </motion.div>
      ))}

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-right"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-100 to-yellow-100 px-4 py-2 rounded-full mb-6"
            >
              <Crown className="w-4 h-4 text-green-600" />
              <span className="text-green-800 font-semibold arabic-text">الخدمات الطلابية الأولى في المملكة</span>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="w-4 h-4 text-yellow-600" />
              </motion.div>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl lg:text-7xl font-bold mb-6 arabic-text"
            >
              <span className="text-green-800">نحو تميز</span>
              <br />
              <span className="bg-gradient-to-r from-yellow-600 to-yellow-500 bg-clip-text text-transparent">
                أكاديمي
              </span>
              <br />
              <span className="text-green-800">بلا حدود</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-xl text-gray-600 mb-8 leading-relaxed arabic-text max-w-2xl mx-auto lg:mx-0"
            >
              نقدم خدمات طلابية شاملة ومتميزة لطلاب كليات الحاسوب في المملكة العربية السعودية. 
              من حل الواجبات إلى شرح المواد، نحن شريكك في رحلة النجاح الأكاديمي.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button asChild
                  size="lg" 
                  className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-xl px-8 py-4 text-lg arabic-text"
                >
                  <a href="https://wa.me/966599818428" target="_blank" rel="noopener noreferrer" className="flex items-center">
                    <GraduationCap className="w-5 h-5 ml-2" />
                    ابدأ رحلتك الآن
                    <motion.div
                      className="w-2 h-2 bg-yellow-400 rounded-full mr-2"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  </a>
                </Button>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button asChild
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-green-600 text-green-600 hover:bg-green-50 px-8 py-4 text-lg arabic-text"
                >
                  <a href="https://wa.me/966599818428" target="_blank" rel="noopener noreferrer" className="flex items-center">
                    <BookOpen className="w-5 h-5 ml-2" />
                    تعرف على خدماتنا
                  </a>
                </Button>
              </motion.div>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mt-12 flex items-center justify-center lg:justify-start space-x-6"
            >
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.2 + i * 0.1 }}
                  >
                    <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  </motion.div>
                ))}
              </div>
              <span className="text-gray-600 arabic-text">تقييم 5 نجوم من أكثر من 1000 طالب</span>
            </motion.div>
          </motion.div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main Visual */}
            <div className="relative">
              <motion.div
                className="w-full max-w-md mx-auto bg-gradient-to-br from-green-600 to-green-800 rounded-3xl p-8 shadow-2xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="text-center text-white">
                  <motion.div
                    className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <GraduationCap className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-4 arabic-text">منصة التميز الأكاديمي</h3>
                  <p className="text-green-100 arabic-text mb-6">
                    حلول ذكية لجميع احتياجاتك الدراسية
                  </p>
                  
                  {/* Service Icons */}
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { icon: Code, label: "البرمجة" },
                      { icon: Network, label: "الشبكات" },
                      { icon: Database, label: "قواعد البيانات" },
                      { icon: Shield, label: "الأمن السيبراني" }
                    ].map((service, index) => (
                      <motion.div
                        key={service.label}
                        className="bg-white/10 rounded-xl p-3 text-center"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1 + index * 0.2 }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <service.icon className="w-6 h-6 text-white mx-auto mb-2" />
                        <span className="text-xs text-green-100 arabic-text">{service.label}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Floating Elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center"
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  rotate: { duration: 3, repeat: Infinity },
                  scale: { duration: 2, repeat: Infinity }
                }}
              >
                <Crown className="w-4 h-4 text-green-800" />
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -left-4 w-6 h-6 bg-green-400 rounded-full flex items-center justify-center"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 180, 360]
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Star className="w-3 h-3 text-white" />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-4">
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              <motion.div
                className="text-3xl font-bold text-gray-900 mb-2"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.6 + index * 0.1, type: "spring" }}
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-600 arabic-text">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-green-600 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-3 bg-green-600 rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero

