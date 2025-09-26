import { 
  GraduationCap, 
  Phone, 
  Mail, 
  MapPin,
  Crown,
  Star,
  Heart,
  Code,
  Network,
  Database,
  Shield
} from 'lucide-react'
import { motion } from 'framer-motion'

const Footer = () => {
  const services = [
    { name: 'خدمات البرمجة', icon: Code },
    { name: 'خدمات الشبكات', icon: Network },
    { name: 'قواعد البيانات', icon: Database },
    { name: 'الأمن السيبراني', icon: Shield }
  ]

  const quickLinks = [
    'الرئيسية',
    'خدماتنا', 
    'التخصصات',
    'الأسعار',
    'من نحن',
    'تواصل معنا'
  ]

  const specializations = [
    'علوم الحاسوب',
    'هندسة البرمجيات',
    'أمن المعلومات',
    'الشبكات والاتصالات',
    'الذكاء الاصطناعي',
    'تقنية المعلومات'
  ]

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-green-900 to-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border-2 border-green-400 rounded-full"></div>
        <div className="absolute top-20 right-20 w-24 h-24 border-2 border-yellow-400 rounded-full"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 border-2 border-green-400 rounded-full"></div>
        <div className="absolute bottom-10 right-1/3 w-20 h-20 border-2 border-yellow-400 rounded-full"></div>
      </div>

      {/* Floating Stars */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-yellow-400 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2
          }}
        />
      ))}

      <div className="container mx-auto px-4 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              {/* Logo */}
              <div className="flex items-center space-x-3 mb-6">
                <motion.div 
                  className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <GraduationCap className="w-7 h-7 text-white" />
                </motion.div>
                <div className="text-right">
                  <h3 className="text-xl font-bold arabic-text">أكاديمية الإبداع</h3>
                  <p className="text-green-300 text-sm arabic-text">للخدمات الطلابية</p>
                </div>
              </div>

              <p className="text-gray-300 mb-6 leading-relaxed arabic-text">
                نحن نقدم خدمات طلابية متميزة لطلاب كليات الحاسوب في المملكة العربية السعودية، 
                مع التزامنا بأعلى معايير الجودة والاحترافية.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <motion.a
                  href="tel:+966599818428"
                  className="flex items-center space-x-3 text-green-300 hover:text-green-200 transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <Phone className="w-5 h-5" />
                  <span className="ltr">+966 59 981 8428</span>
                </motion.a>
                <motion.a
                  href="mailto:zxcdsaew777@gmail.com"
                  className="flex items-center space-x-3 text-green-300 hover:text-green-200 transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <Mail className="w-5 h-5" />
                  <span className="ltr">zxcdsaew777@gmail.com</span>
                </motion.a>
                <div className="flex items-center space-x-3 text-green-300">
                  <MapPin className="w-5 h-5" />
                  <span className="arabic-text">المملكة العربية السعودية</span>
                </div>
              </div>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-bold mb-6 arabic-text flex items-center">
                <Crown className="w-5 h-5 text-yellow-400 ml-2" />
                خدماتنا المتميزة
              </h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <motion.li
                    key={service.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3 text-gray-300 hover:text-green-300 transition-colors cursor-pointer group"
                  >
                    <service.icon className="w-4 h-4 text-green-400 group-hover:scale-110 transition-transform" />
                    <span className="arabic-text">{service.name}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-bold mb-6 arabic-text flex items-center">
                <Star className="w-5 h-5 text-yellow-400 ml-2" />
                روابط سريعة
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <a 
                      href={`#${link.toLowerCase().replace(' ', '-')}`}
                      className="text-gray-300 hover:text-green-300 transition-colors arabic-text block hover:translate-x-2 transform duration-200"
                    >
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Specializations */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h4 className="text-xl font-bold mb-6 arabic-text flex items-center">
                <GraduationCap className="w-5 h-5 text-yellow-400 ml-2" />
                التخصصات
              </h4>
              <ul className="space-y-3">
                {specializations.map((spec, index) => (
                  <motion.li
                    key={spec}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-gray-300 hover:text-green-300 transition-colors arabic-text cursor-pointer hover:translate-x-2 transform duration-200"
                  >
                    {spec}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-12 border-t border-green-800"
        >
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-4 arabic-text">
              هل أنت مستعد لبدء رحلتك نحو التميز؟
            </h3>
            <p className="text-gray-300 mb-8 arabic-text max-w-2xl mx-auto">
              انضم إلى آلاف الطلاب الذين حققوا النجاح الأكاديمي معنا
            </p>
            <motion.a
              href="tel:+966599818428"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-lg"
            >
              <Phone className="w-5 h-5" />
              <span className="arabic-text">ابدأ الآن - اتصل بنا</span>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Crown className="w-5 h-5 text-yellow-300" />
              </motion.div>
            </motion.a>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-8 border-t border-green-800 flex flex-col md:flex-row items-center justify-between"
        >
          <div className="flex items-center space-x-2 text-gray-400 mb-4 md:mb-0">
            <span className="arabic-text">© 2024 أكاديمية الإبداع للخدمات الطلابية. جميع الحقوق محفوظة.</span>
          </div>
          
          <div className="flex items-center space-x-6">
            {/* WhatsApp Icon */}
            <motion.a
              href="https://wa.me/966599818428"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-green-400 hover:text-green-300 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <Phone className="w-4 h-4 text-white" />
              </div>
              <span className="arabic-text hidden md:inline">واتساب</span>
            </motion.a>

            {/* Email Icon */}
            <motion.a
              href="mailto:zxcdsaew777@gmail.com"
              className="flex items-center space-x-2 text-blue-400 hover:text-blue-300 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <Mail className="w-4 h-4 text-white" />
              </div>
              <span className="arabic-text hidden md:inline">بريد إلكتروني</span>
            </motion.a>

            {/* Saudi Flag Icon */}
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="flex items-center space-x-2 text-green-400"
            >
              <Crown className="w-6 h-6 text-yellow-400" />
              <span className="arabic-text text-sm">السعودية</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Bottom Border */}
      <div className="h-2 bg-gradient-to-r from-green-500 via-yellow-400 to-green-500"></div>
    </footer>
  )
}

export default Footer

