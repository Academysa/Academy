import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { 
  Phone, 
  MessageCircle, 
  Mail, 
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Star,
  Zap,
  Crown,
  Sparkles
} from 'lucide-react'
import { motion } from 'framer-motion'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    subject: '',
    message: '',
    urgency: 'normal'
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const services = [
    'خدمات البرمجة',
    'خدمات الشبكات', 
    'قواعد البيانات',
    'الأمن السيبراني',
    'البحوث والتقارير',
    'العروض التقديمية',
    'استشارة عامة'
  ]

  const contactMethods = [
    {
      icon: Phone,
      title: "اتصل بنا مباشرة",
      value: "+966 59 981 8428",
      description: "متاح 24/7 للرد على استفساراتك",
      color: "from-green-500 to-green-700",
      action: "tel:+966599818428"
    },
    {
      icon: MessageCircle,
      title: "واتساب",
      value: "+966 59 981 8428", 
      description: "تواصل سريع عبر الواتساب",
      color: "from-green-600 to-green-800",
      action: "https://wa.me/966599818428"
    },
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      value: "zxcdsaew777@gmail.com",
      description: "للاستفسارات التفصيلية",
      color: "from-blue-500 to-blue-700",
      action: "mailto:zxcdsaew777@gmail.com"
    }
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      // إضافة timestamp للطلب
      const requestData = {
        ...formData,
        timestamp: new Date().toLocaleString('ar-SA')
      }
      
      // إرسال البيانات إلى الواجهة الخلفية
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData)
      })
      
      const result = await response.json()
      
      if (result.success) {
        setIsSubmitted(true)
        // إعادة تعيين النموذج
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          subject: '',
          message: '',
          urgency: 'normal'
        })
        setTimeout(() => setIsSubmitted(false), 5000)
      } else {
        alert('حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.')
      }
    } catch (error) {
      console.error('خطأ في إرسال الطلب:', error)
      alert('حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.')
    }
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-green-50 via-white to-yellow-50">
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
            <span className="font-semibold arabic-text">تواصل معنا</span>
            <Crown className="w-6 h-6" />
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 arabic-text">
            ابدأ رحلتك نحو التميز الأكاديمي
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto arabic-text leading-relaxed">
            نحن هنا لمساعدتك في تحقيق أهدافك الأكاديمية. تواصل معنا الآن واحصل على استشارة مجانية
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-6 arabic-text">
                طرق التواصل السريع
              </h3>
              <p className="text-gray-600 arabic-text mb-8">
                اختر الطريقة الأنسب لك للتواصل معنا والحصول على الخدمة المطلوبة
              </p>
            </div>

            <div className="space-y-6">
              {contactMethods.map((method, index) => (
                <motion.a
                  key={method.title}
                  href={method.action}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="block bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-green-200"
                >
                  <div className="flex items-center space-x-4">
                    <motion.div
                      className={`w-16 h-16 bg-gradient-to-r ${method.color} rounded-2xl flex items-center justify-center`}
                      whileHover={{ rotate: 5 }}
                    >
                      <method.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900 mb-2 arabic-text">
                        {method.title}
                      </h4>
                      <p className="text-lg font-semibold text-green-600 mb-1 ltr">
                        {method.value}
                      </p>
                      <p className="text-gray-600 arabic-text">
                        {method.description}
                      </p>
                    </div>
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Zap className="w-6 h-6 text-yellow-500" />
                    </motion.div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
              className="mt-8 bg-gradient-to-r from-green-600 to-green-800 rounded-2xl p-6 text-white"
            >
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <motion.div
                    className="text-3xl font-bold mb-2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.6, type: "spring" }}
                  >
                    15
                  </motion.div>
                  <p className="text-green-100 arabic-text">دقيقة متوسط الرد</p>
                </div>
                <div>
                  <motion.div
                    className="text-3xl font-bold mb-2"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.8, type: "spring" }}
                  >
                    24/7
                  </motion.div>
                  <p className="text-green-100 arabic-text">خدمة مستمرة</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-8 shadow-2xl border border-green-100"
          >
            <div className="mb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-4 arabic-text">
                اطلب خدمتك الآن
              </h3>
              <p className="text-gray-600 arabic-text">
                املأ النموذج وسنتواصل معك خلال 15 دقيقة
              </p>
            </div>

            {isSubmitted ? (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-center py-12"
              >
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h4 className="text-2xl font-bold text-green-600 mb-2 arabic-text">
                  تم إرسال طلبك بنجاح!
                </h4>
                <p className="text-gray-600 arabic-text">
                  سنتواصل معك قريباً على الرقم المدخل
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 arabic-text">
                      الاسم الكامل *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all arabic-text"
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 arabic-text">
                      رقم الهاتف *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      placeholder="+966 5X XXX XXXX"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 arabic-text">
                    البريد الإلكتروني
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    placeholder="example@email.com"
                    dir="ltr"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 arabic-text">
                      نوع الخدمة *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all arabic-text"
                    >
                      <option value="">اختر نوع الخدمة</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2 arabic-text">
                      مستوى الأولوية
                    </label>
                    <select
                      name="urgency"
                      value={formData.urgency}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all arabic-text"
                    >
                      <option value="normal">عادي (3-5 أيام)</option>
                      <option value="urgent">عاجل (1-2 يوم)</option>
                      <option value="emergency">طارئ (خلال 24 ساعة)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 arabic-text">
                    موضوع الطلب
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all arabic-text"
                    placeholder="مثال: حل مشروع Java"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-2 arabic-text">
                    تفاصيل الطلب *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all arabic-text resize-none"
                    placeholder="اشرح تفاصيل الخدمة المطلوبة، الموعد النهائي، ومتطلبات خاصة..."
                  />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white py-4 text-lg arabic-text shadow-xl"
                  >
                    <Send className="w-5 h-5 ml-2" />
                    إرسال الطلب
                    <motion.div
                      className="w-2 h-2 bg-yellow-400 rounded-full mr-2"
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    />
                  </Button>
                </motion.div>
              </form>
            )}

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
              className="mt-8 flex items-center justify-center space-x-6 text-sm text-gray-600"
            >
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4 h-4 text-green-500" />
                <span className="arabic-text">استجابة سريعة</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-yellow-500" />
                <span className="arabic-text">جودة مضمونة</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-blue-500" />
                <span className="arabic-text">تسليم في الموعد</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Emergency Contact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4 arabic-text">
              هل لديك طلب عاجل؟
            </h3>
            <p className="text-red-100 mb-6 arabic-text">
              للطلبات العاجلة والطارئة، اتصل بنا مباشرة للحصول على خدمة فورية
            </p>
            <motion.a
              href="tel:+966599818428"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-3 bg-white text-red-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-red-50 transition-colors"
            >
              <Phone className="w-6 h-6" />
              <span className="arabic-text">اتصل الآن: +966 59 981 8428</span>
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Sparkles className="w-5 h-5" />
              </motion.div>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact

