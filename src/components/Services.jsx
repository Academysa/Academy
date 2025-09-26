import { Button } from '@/components/ui/button'
import { 
  Code, 
  Network, 
  Database, 
  Shield,
  FileText,
  Presentation,
  BookOpen,
  Users,
  Clock,
  CheckCircle,
  Star,
  Zap,
  Trophy,
  Target
} from 'lucide-react'
import { motion } from 'framer-motion'

const Services = () => {
  const services = [
    {
      id: 1,
      icon: Code,
      title: "خدمات البرمجة",
      description: "حل مشاريع البرمجة وشرح لغات البرمجة المختلفة",
      features: [
        "حل مشاريع Java, Python, C++",
        "شرح الخوارزميات وهياكل البيانات",
        "تطوير التطبيقات والمواقع",
        "مراجعة وتحسين الكود"
      ],
      price: "ابتداءً من 50 ريال",
      color: "from-blue-500 to-blue-700",
      bgColor: "bg-blue-50",
      popular: true
    },
    {
      id: 2,
      icon: Network,
      title: "خدمات الشبكات",
      description: "تصميم وحل مشاكل الشبكات والاتصالات",
      features: [
        "تصميم الشبكات المحلية والواسعة",
        "حل مشاكل البروتوكولات",
        "مشاريع Cisco وأدوات المحاكاة",
        "شرح أمان الشبكات"
      ],
      price: "ابتداءً من 75 ريال",
      color: "from-green-500 to-green-700",
      bgColor: "bg-green-50"
    },
    {
      id: 3,
      icon: Database,
      title: "قواعد البيانات",
      description: "تصميم وإدارة قواعد البيانات والاستعلامات",
      features: [
        "تصميم قواعد البيانات العلائقية",
        "كتابة استعلامات SQL معقدة",
        "تحسين أداء قواعد البيانات",
        "مشاريع Oracle وMySQL"
      ],
      price: "ابتداءً من 60 ريال",
      color: "from-purple-500 to-purple-700",
      bgColor: "bg-purple-50"
    },
    {
      id: 4,
      icon: Shield,
      title: "الأمن السيبراني",
      description: "مشاريع وتطبيقات الأمن السيبراني",
      features: [
        "تحليل الثغرات الأمنية",
        "مشاريع اختبار الاختراق",
        "شرح أدوات الأمان",
        "تطبيقات التشفير"
      ],
      price: "ابتداءً من 100 ريال",
      color: "from-red-500 to-red-700",
      bgColor: "bg-red-50"
    },
    {
      id: 5,
      icon: FileText,
      title: "البحوث والتقارير",
      description: "إعداد البحوث الأكاديمية والتقارير العلمية",
      features: [
        "كتابة البحوث الأكاديمية",
        "إعداد مشاريع التخرج",
        "تنسيق وتوثيق المراجع",
        "مراجعة لغوية وعلمية"
      ],
      price: "ابتداءً من 80 ريال",
      color: "from-orange-500 to-orange-700",
      bgColor: "bg-orange-50"
    },
    {
      id: 6,
      icon: Presentation,
      title: "العروض التقديمية",
      description: "تصميم عروض تقديمية احترافية ومميزة",
      features: [
        "تصميم عروض PowerPoint احترافية",
        "إضافة الرسوم البيانية والمخططات",
        "تنسيق بصري جذاب",
        "محتوى علمي دقيق"
      ],
      price: "ابتداءً من 40 ريال",
      color: "from-teal-500 to-teal-700",
      bgColor: "bg-teal-50"
    }
  ]

  const benefits = [
    { icon: Clock, title: "سرعة في التنفيذ", description: "تسليم في الوقت المحدد" },
    { icon: Trophy, title: "جودة عالية", description: "معايير أكاديمية متقدمة" },
    { icon: Users, title: "فريق متخصص", description: "خبراء في جميع التخصصات" },
    { icon: Target, title: "أسعار منافسة", description: "مناسبة لجميع الطلاب" }
  ]

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center space-x-2 text-green-600 mb-4">
            <Star className="w-6 h-6" />
            <span className="font-semibold arabic-text">خدماتنا المتميزة</span>
            <Star className="w-6 h-6" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 arabic-text">
            حلول شاملة لجميع احتياجاتك الأكاديمية
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto arabic-text leading-relaxed">
            نقدم مجموعة متكاملة من الخدمات الطلابية المصممة خصيصاً لطلاب كليات الحاسوب 
            في المملكة العربية السعودية
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-green-200 ${service.bgColor} bg-opacity-30`}>
                {/* Popular Badge */}
                {service.popular && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="absolute -top-3 -right-3 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white px-3 py-1 rounded-full text-sm font-bold arabic-text"
                  >
                    الأكثر طلباً
                  </motion.div>
                )}

                {/* Icon */}
                <motion.div
                  className={`w-16 h-16 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 5 }}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 arabic-text">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 arabic-text leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <motion.li
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + featureIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-3"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 arabic-text">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* Price */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-2xl font-bold text-green-600 arabic-text">
                    {service.price}
                  </span>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button asChild
                    className={`w-full bg-gradient-to-r ${service.color} hover:shadow-lg text-white arabic-text`}
                    size="lg"
                  >
                    <a href="https://wa.me/966599818428" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                      اطلب الخدمة الآن
                      <Zap className="w-4 h-4 mr-2" />
                    </a>
                  </Button>
                </motion.div>

                {/* Decorative Elements */}
                <motion.div
                  className="absolute top-4 left-4 w-2 h-2 bg-yellow-400 rounded-full"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-600 to-green-800 rounded-3xl p-12 text-white"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4 arabic-text">
              لماذا تختار أكاديمية الإبداع؟
            </h3>
            <p className="text-green-100 text-lg arabic-text">
              نحن نضمن لك تجربة تعليمية متميزة ونتائج مضمونة
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <motion.div
                  className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <benefit.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h4 className="text-xl font-bold mb-2 arabic-text">{benefit.title}</h4>
                <p className="text-green-100 arabic-text">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-6 arabic-text">
            هل تحتاج خدمة مخصصة؟
          </h3>
          <p className="text-xl text-gray-600 mb-8 arabic-text max-w-2xl mx-auto">
            نحن نفهم أن كل طالب له احتياجات فريدة. تواصل معنا لنصمم حلاً يناسب متطلباتك تماماً
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button asChild
              size="lg" 
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white px-12 py-4 text-lg arabic-text shadow-xl"
            >
              <a href="https://wa.me/966599818428" target="_blank" rel="noopener noreferrer" className="flex items-center">
                <BookOpen className="w-5 h-5 ml-2" />
                تواصل للاستشارة المجانية
                <motion.div
                  className="w-2 h-2 bg-white rounded-full mr-2"
                  animate={{ scale: [1, 1.5, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services

