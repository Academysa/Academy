import { Button } from '@/components/ui/button'
import { 
  Code, 
  Network, 
  Database, 
  Shield,
  Brain,
  Smartphone,
  Globe,
  Cpu,
  Star,
  CheckCircle,
  BookOpen,
  Trophy,
  Target,
  Zap
} from 'lucide-react'
import { motion } from 'framer-motion'

const Specializations = () => {
  const specializations = [
    {
      id: 1,
      icon: Code,
      title: "علوم الحاسوب",
      description: "البرمجة، الخوارزميات، هياكل البيانات، وتطوير البرمجيات",
      subjects: [
        "البرمجة بـ Java, Python, C++",
        "الخوارزميات وهياكل البيانات",
        "هندسة البرمجيات",
        "أنظمة التشغيل",
        "نظرية الحاسوب"
      ],
      color: "from-blue-500 to-blue-700",
      bgColor: "bg-blue-50",
      popular: true
    },
    {
      id: 2,
      icon: Network,
      title: "الشبكات والاتصالات",
      description: "تصميم وإدارة الشبكات، البروتوكولات، والأمان",
      subjects: [
        "أساسيات الشبكات",
        "بروتوكولات TCP/IP",
        "Cisco CCNA/CCNP",
        "أمان الشبكات",
        "الشبكات اللاسلكية"
      ],
      color: "from-green-500 to-green-700",
      bgColor: "bg-green-50"
    },
    {
      id: 3,
      icon: Database,
      title: "قواعد البيانات",
      description: "تصميم وإدارة قواعد البيانات، SQL، وتحليل البيانات",
      subjects: [
        "تصميم قواعد البيانات",
        "SQL وPL/SQL",
        "Oracle وMySQL",
        "تحليل البيانات",
        "Big Data"
      ],
      color: "from-purple-500 to-purple-700",
      bgColor: "bg-purple-50"
    },
    {
      id: 4,
      icon: Shield,
      title: "أمن المعلومات",
      description: "الأمن السيبراني، التشفير، واختبار الاختراق",
      subjects: [
        "أساسيات الأمن السيبراني",
        "التشفير وعلم التعمية",
        "اختبار الاختراق",
        "أمان التطبيقات",
        "إدارة المخاطر"
      ],
      color: "from-red-500 to-red-700",
      bgColor: "bg-red-50"
    },
    {
      id: 5,
      icon: Brain,
      title: "الذكاء الاصطناعي",
      description: "تعلم الآلة، الشبكات العصبية، ومعالجة اللغات الطبيعية",
      subjects: [
        "أساسيات الذكاء الاصطناعي",
        "تعلم الآلة",
        "الشبكات العصبية",
        "معالجة اللغات الطبيعية",
        "رؤية الحاسوب"
      ],
      color: "from-indigo-500 to-indigo-700",
      bgColor: "bg-indigo-50"
    },
    {
      id: 6,
      icon: Smartphone,
      title: "تطوير التطبيقات",
      description: "تطوير تطبيقات الهاتف المحمول والويب",
      subjects: [
        "تطوير تطبيقات Android",
        "تطوير تطبيقات iOS",
        "React Native وFlutter",
        "تطوير الويب",
        "واجهات المستخدم"
      ],
      color: "from-orange-500 to-orange-700",
      bgColor: "bg-orange-50"
    }
  ]

  const requirements = [
    {
      category: "المتطلبات الأساسية",
      items: [
        "حل الواجبات والتكاليف الأسبوعية",
        "إعداد التقارير والبحوث",
        "شرح المفاهيم النظرية",
        "مراجعة ما قبل الامتحانات"
      ]
    },
    {
      category: "المشاريع العملية",
      items: [
        "مشاريع البرمجة الفردية والجماعية",
        "تطوير التطبيقات والمواقع",
        "مشاريع قواعد البيانات",
        "مشاريع التخرج"
      ]
    },
    {
      category: "الدعم الأكاديمي",
      items: [
        "جلسات شرح فردية",
        "ورش عمل جماعية",
        "دعم في اللابات العملية",
        "استشارات أكاديمية"
      ]
    }
  ]

  return (
    <section id="specializations" className="py-20 bg-gradient-to-br from-white to-gray-50">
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
            <Trophy className="w-6 h-6" />
            <span className="font-semibold arabic-text">التخصصات المدعومة</span>
            <Trophy className="w-6 h-6" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 arabic-text">
            نغطي جميع تخصصات كليات الحاسوب
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto arabic-text leading-relaxed">
            فريقنا من الخبراء المتخصصين يقدم الدعم الأكاديمي الشامل لجميع تخصصات الحاسوب
          </p>
        </motion.div>

        {/* Specializations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {specializations.map((spec, index) => (
            <motion.div
              key={spec.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-green-200 ${spec.bgColor} bg-opacity-30`}>
                {/* Popular Badge */}
                {spec.popular && (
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
                  className={`w-16 h-16 bg-gradient-to-r ${spec.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 5 }}
                >
                  <spec.icon className="w-8 h-8 text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4 arabic-text">
                  {spec.title}
                </h3>
                <p className="text-gray-600 mb-6 arabic-text leading-relaxed">
                  {spec.description}
                </p>

                {/* Subjects */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3 arabic-text">المواد المشمولة:</h4>
                  <ul className="space-y-2">
                    {spec.subjects.map((subject, subjectIndex) => (
                      <motion.li
                        key={subjectIndex}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + subjectIndex * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-center space-x-3"
                      >
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700 arabic-text text-sm">{subject}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    className={`w-full bg-gradient-to-r ${spec.color} hover:shadow-lg text-white arabic-text`}
                    size="lg"
                  >
                    احصل على المساعدة
                    <BookOpen className="w-4 h-4 mr-2" />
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

        {/* Requirements Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4 arabic-text">
              المتطلبات الدراسية التي نغطيها
            </h3>
            <p className="text-xl text-gray-600 arabic-text">
              نساعدك في جميع جوانب رحلتك الأكاديمية
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {requirements.map((req, index) => (
              <motion.div
                key={req.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-lg border border-green-100"
              >
                <div className="text-center mb-6">
                  <motion.div
                    className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-700 rounded-xl flex items-center justify-center mx-auto mb-4"
                    whileHover={{ scale: 1.1, rotate: 5 }}
                  >
                    <Target className="w-6 h-6 text-white" />
                  </motion.div>
                  <h4 className="text-xl font-bold text-gray-900 arabic-text">
                    {req.category}
                  </h4>
                </div>

                <ul className="space-y-3">
                  {req.items.map((item, itemIndex) => (
                    <motion.li
                      key={itemIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + itemIndex * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center space-x-3"
                    >
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 arabic-text">{item}</span>
                    </motion.li>
                  ))}
                </ul>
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
          className="text-center bg-gradient-to-r from-green-600 to-green-800 rounded-3xl p-12 text-white"
        >
          <h3 className="text-3xl font-bold mb-6 arabic-text">
            لم تجد تخصصك؟ لا تقلق!
          </h3>
          <p className="text-xl text-green-100 mb-8 arabic-text max-w-2xl mx-auto">
            نحن نتوسع باستمرار لتغطية المزيد من التخصصات. تواصل معنا وسنجد لك الحل المناسب
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              size="lg" 
              className="bg-white text-green-600 hover:bg-green-50 px-12 py-4 text-lg arabic-text shadow-xl"
            >
              <Zap className="w-5 h-5 ml-2" />
              تواصل معنا الآن
              <motion.div
                className="w-2 h-2 bg-green-600 rounded-full mr-2"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Specializations

