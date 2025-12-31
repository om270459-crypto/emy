import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Heart, MoveRight } from "lucide-react"

const message = `
ب مناسبه سنة جديدة حابب اقول بنوتي الي بحبها عيمي الكلبه 💗😭
، وأنا أول حاجة جات في بالي إنتِ. مش عشان السنة اتغيرت، لا، عشان وجودك في حياتي بقى جزء منها، من أيامي، من ضحكتي، ومن قلبي.
السنة اللي فاتت يمكن ما كانتش سهلة، بس وجودك خلاني أعدّي حاجات كتير وأنا مطمّن، حسسني إن في حد فاهمني، سامعني، وحاسس بيا من غير ما أتكلم.
مع بداية السنة الجديدة، أنا بتمنى إن ربنا يخليكي دايمًا في حياتي، قريبة من قلبي زي ما إنتِ دلوقتي، يمكن أقرب كمان. بتمنى أشوف ضحكتك أكتر، وأسمع صوتك أكتر، وأشاركك كل لحظة حلوة جاية.
إنتِ مش مجرد حد بحبه، إنتِ راحة، أمان، وحاجة حلوة ربنا حطها في طريقي.
سنة جديدة، وأنا وعدي لنفسي قبل ما يكون ليكي، إني أفضّل جنبك، أحتويكي، وأفرح لفرحك، وأشد على إيدك في أي وقت تحسي فيه بتعب.
هيح انتي م مجرد حد ف حياتي انتي حياتي كلها حرفيا جيتي ف وقت كنت محتاج حد ف ونتي جيتي ف الوقت د فهمتيني من غير ما اتكلم حرفيا ونا ما صدقت الاقي حد زيك كد و فضلتي سمعاني وحبيتگ م هكدب بصراحه احنا داخلين ف سنه جديده ونا معايا بنوتي و اختي و امرتي و اختي و صحبتي و امي وكل حاجه ف حياتي بجد انتي حاجه النضيفه و جميله الي طلعت بيها من دنيا
بقيتي حاجه يوميا ف حياتي حاجه يوميا اي انتي بقيتي يومي كله حرفيا والله لما م بكلمك بحس ان يومي ناقص والله ببقا اليوم كله متعكنن و مضايق اوي وياه بق لما اسمع صوتك بفرح اوي بجد هو فعلا الكول كله بيكون سكوت بس بحبو بردو وبحب صوتك وبحبك وبحبك مامتك 😭💗
و ان شاء الله يروحي نكمل مع بعض لغايه ما نتجوز بق وتحقق احلامنا أحلامك الي هبله دي 😂💗
ولسه عند وعد ليكي م هرتبط ولا هصاحب بنات غيرك و لا انتي هترتبطي ولا تكلمي ولاد غيري د كدكد احنا م مرتبطين و م هنرتبط عموما عشن م عايزين نسيب بعض 💗
هيح نن معاكي دايما وهفضل جمبك طول العمر يروحي لو فرحتي هفرحلك ولا زعلتي هزعل طبعا انتي حلوه ف كل  حاجه ك شكل ك شخصيه و حنيه و طيبتك و كلامك و صوتك جميل اوي اوي و رقيق فشخ و احلى حاجه انك فهماني من غير ما اتكلم و برتاح لما بكلمك اوي و واثق فيكي جدا و ضحكتك حلوه اوي لما بسمعها ف الكول ياااهه بطفح فرشات بجدد
`

export default function MessageScreen({ onNext }) {
    const [isOpen, setIsOpen] = useState(false)
    const [showText, setShowText] = useState(false)
    const [currentText, setCurrentText] = useState("")
    const [showCursor, setShowCursor] = useState(true)
    const scrollRef = useRef(null)

    useEffect(() => {
        if (showText) {
            let index = 0
            const timer = setInterval(() => {
                if (index < message.length) {
                    setCurrentText(message.slice(0, index + 1))
                    index++

                    if (scrollRef.current) {
                        scrollRef.current.scrollTop = scrollRef.current.scrollHeight
                    }
                } else {
                    clearInterval(timer)
                    setShowCursor(false)
                }
            }, 5)

            return () => clearInterval(timer)
        }
    }, [showText, message])

    const handleOpenLetter = () => {
        setIsOpen(true)
        setTimeout(() => {
            setShowText(true)
        }, 800)
    }

    const handleReset = () => {
        setIsOpen(false)
        setShowText(false)
        setCurrentText("")
        setShowCursor(true)
    }

    return (
        <motion.div
            className="flex flex-col items-center justify-center p-2 relative"
        >
            {/* Heading */}
            <motion.h2
                className="text-4xl md:text-5xl font-dancing-script text-zinc-50 font-semibold leading-tight mb-8"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                A little note for you
            </motion.h2>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, }}
                transition={{ delay: .5 }}
                className="max-w-md text-center relative p-5 rounded-2xl bg-white/5 border border-pink-500/15 text-foreground shadow-[0_0_20px_rgba(0,0,0,0.25)] backdrop-blur-md overflow-hidden mb-8"
            >

                {/* message */}
                <motion.p
                    transition={{ duration: 0.35 }}

                >
                    {message}
                </motion.p>
            </motion.div>

            <motion.div
                className="text-center relative z-10 place-items-center"
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
            >
                <motion.button
                    className="bg-linear-to-r from-pink-500 via-rose-500 to-pink-500 text-white px-10 py-4 text-lg rounded-full font-medium shadow-2xl hover:shadow-pink-500/25 transition-all flex items-center gap-2 will-change-transform"
                    onClick={onNext}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    <span>One more thing</span>
                    <MoveRight size={18} className="fill-current" />
                </motion.button>
            </motion.div>
        </motion.div>
    )
}