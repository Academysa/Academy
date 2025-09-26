import { Button } from '@/components/ui/button'
import { 
  Users, 
  Award, 
  Clock, 
  Heart,
  Star,
  CheckCircle,
  Target,
  Crown,
  Sparkles,
  Trophy,
  Shield,
  Zap
} from 'lucide-react'
import { motion } from 'framer-motion'

const About = () => {
  const stats = [
    { icon: Users, number: "1000+", label: "طالب راضٍ", color: "text-blue-600" },
    { icon: Award, number: "95%", label: "معدل النجاح", color: "text-green-600" },
    { icon: Clock, number: "24/7", label: "دعم مستمر", color: "text-purple-600" },
    { icon: Trophy, number: "50+", label: "خبير متخصص", color: "text-orange-600" }
  ]

  const values = [
    {
      icon: Target,
      title: "التميز الأكاديمي",
      description: "نسعى لتحقيق أعلى معايير الجودة في جميع خدماتنا التعليمية",
      color: "from-blue-500 to-blue-700"
    },
    {
      icon: Heart,
      title: "الشغف بالتعليم",
      description: "نؤمن بقوة التعليم في تغيير حياة الطلاب وبناء مستقبلهم",
      color: "from-red-500 to-red-700"
    },
    {
      icon: Shield,
      title: "الثقة والأمانة",
      description: "نحافظ على سرية معلومات طلابنا ونلتزم بأعلى معايير الأمانة",
      color: "from-green-500 to-green-700"
    },
    {
      icon: Zap,
      title: "الابتكار والتطوير",
      description: "نواكب أحدث التقنيات والطرق التعليمية لتقديم أفضل الخدمات",
      color: "from-purple-500 to-purple-700"
    }
  ]

  const team = [
    {
      name: "د. أحمد محمد",
      role: "مدير الأكاديمية",
      specialization: "دكتوراه في علوم الحاسوب",
      experience: "15+ سنة خبرة"
    },
    {
      name: "م. فاطمة العلي",
      role: "رئيسة قسم البرمجة",
      specialization: "ماجستير هندسة البرمجيات",
      experience: "10+ سنة خبرة"
    },
    {
      name: "م. خالد السعد",
      role: "خبير الأمن السيبراني",
      specialization: "ماجستير أمن المعلومات",
      experience: "12+ سنة خبرة"
    },
    {
      name: "م. نورا الحربي",
      role: "مختصة قواعد البيانات",
      specialization: "ماجستير نظم المعلومات",
      experience: "8+ سنة خبرة"
    }
  ]

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-white">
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
            <Crown className="w-6 h-6" />
            <span className="font-semibold arabic-text">من نحن</span>
            <Crown className="w-6 h-6" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 arabic-text">
            رواد التميز في الخدمات الطلابية
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto arabic-text leading-relaxed">
            نحن فريق من الخبراء المتخصصين في مجال التعليم التقني، نسعى لتمكين طلاب كليات الحاسوب 
            من تحقيق أهدافهم الأكاديمية بأعلى معايير الجودة والاحترافية
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6 arabic-text">
              قصتنا مع التميز
            </h3>
            <div className="space-y-6 text-gray-600 arabic-text leading-relaxed">
              <p>
                بدأت أكاديمية الإبداع من رؤية بسيطة: تقديم دعم أكاديمي متميز لطلاب كليات الحاسوب 
                في المملكة العربية السعودية. منذ انطلاقتنا، ساعدنا أكثر من 1000 طالب في تحقيق 
                النجاح الأكاديمي والتفوق في دراستهم.
              </p>
              <p>
                نؤمن بأن كل طالب يستحق الحصول على أفضل الخدمات التعليمية، لذلك جمعنا فريقاً من 
                أفضل الخبراء والمتخصصين في مختلف مجالات الحاسوب لنقدم حلولاً شاملة ومبتكرة.
              </p>
              <p>
                اليوم، نفخر بكوننا الخيار الأول للطلاب الذين يسعون للتميز، ونواصل رحلتنا نحو 
                تطوير خدماتنا وتوسيع نطاق تأثيرنا الإيجابي في المجتمع الأكاديمي.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-green-600 to-green-800 rounded-3xl p-8 text-white">
              <div className="text-center mb-8">
                <motion.div
                  className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Crown className="w-10 h-10 text-white" />
                </motion.div>
                <h4 className="text-2xl font-bold mb-4 arabic-text">رؤيتنا</h4>
                <p className="text-green-100 arabic-text leading-relaxed">
                  أن نكون الرائدين في تقديم الخدمات الطلابية المتميزة، ونساهم في بناء جيل من 
                  المتخصصين المتميزين في مجال التقنية
                </p>
              </div>
              
              <div className="text-center">
                <h4 className="text-2xl font-bold mb-4 arabic-text">رسالتنا</h4>
                <p className="text-green-100 arabic-text leading-relaxed">
                  تمكين طلاب كليات الحاسوب من تحقيق التفوق الأكاديمي من خلال تقديم خدمات تعليمية 
                  عالية الجودة، مبتكرة، ومصممة خصيصاً لتلبية احتياجاتهم الفريدة
                </p>
              </div>
            </div>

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
              <Sparkles className="w-4 h-4 text-green-800" />
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <motion.div
                className="text-4xl font-bold text-gray-900 mb-2"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-600 arabic-text font-semibold">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Values Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4 arabic-text">
              قيمنا ومبادئنا
            </h3>
            <p className="text-xl text-gray-600 arabic-text">
              القيم التي توجه عملنا وتحدد هويتنا
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
                whileHover={{ y: -5 }}
              >
                <motion.div
                  className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <value.icon className="w-8 h-8 text-white" />
                </motion.div>
                <h4 className="text-xl font-bold text-gray-900 mb-4 arabic-text">
                  {value.title}
                </h4>
                <p className="text-gray-600 arabic-text leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4 arabic-text">
              فريق الخبراء
            </h3>
            <p className="text-xl text-gray-600 arabic-text">
              نخبة من أفضل المتخصصين في مجال التعليم التقني
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center"
                whileHover={{ y: -5 }}
              >
                <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2 arabic-text">
                  {member.name}
                </h4>
                <p className="text-green-600 font-semibold mb-2 arabic-text">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm mb-2 arabic-text">
                  {member.specialization}
                </p>
                <p className="text-gray-500 text-sm arabic-text">
                  {member.experience}
                </p>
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
            انضم إلى عائلة النجاح
          </h3>
          <p className="text-xl text-green-100 mb-8 arabic-text max-w-2xl mx-auto">
            كن جزءاً من قصة نجاح تضم آلاف الطلاب الذين حققوا أهدافهم الأكاديمية معنا
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg" 
                className="bg-white text-green-600 hover:bg-green-50 px-8 py-4 text-lg arabic-text shadow-xl"
              >
                <Star className="w-5 h-5 ml-2" />
                ابدأ رحلتك معنا
              </Button>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 text-lg arabic-text"
              >
                <Users className="w-5 h-5 ml-2" />
                تعرف على فريقنا
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

