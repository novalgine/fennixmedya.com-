"use client";
import { ChevronDown } from "lucide-react";
import Reveal from "@/components/Reveal";
import JsonLd from "@/components/JsonLd";
import SectionHeading from "@/components/SectionHeading";

const faqs = [
    {
        question: "Çekimlerim için stüdyo veya kamera kiralamama gerek var mı?",
        answer: "Hayır. Sony FX30, Tamron 17-70mm lens, DJI RS4 gimbal, tripod ve Rode Wireless GO II mikrofonlarımla sizin mekânınıza geliyorum. Ortamın doğal ışığını en verimli kullanacak şekilde çalışırım.",
    },
    {
        question: "Süreç nasıl işliyor ve ne kadar vaktimi alacak?",
        answer: "Metinler önceden hazırlanır, sete \"bugün ne çeksek\" diye gitmeyiz. Birlikte belirlediğimiz gün — genelde öğleden sonra — ekipmanımla gelirim. Bir çekim gününde hedefim 4 Reels; günün akışına göre 3-5 arasında değişir. Aylık 8 videoyu iki sete çıkarak tamamlarız. Akşam eve dönünce kurguya başlarım.",
    },
    {
        question: "Videolarda ne konuşacağımı benim mi düşünmem gerekiyor?",
        answer: "Hayır. Markanızı tanıyıp metinleri ben yazarım. Ama siz kendi sektörünüzü benden iyi bildiğiniz için isterseniz siz yazarsınız, ya da ana konularınızdan yola çıkıp birlikte kurgularız. Üçü de olur.",
    },
    {
        question: "Sosyal medya hesaplarımın yönetimini ve paylaşımları da siz mi yapıyorsunuz?",
        answer: "İsterseniz evet — sosyal medya yönetimi ve Meta reklam yönetimi ayrı kalemler olarak pakete eklenebiliyor. Sadece video üretimi istiyorsanız da aylık paket tek başına çalışır; içerikleri yayınlamak size kalır.",
    },
    {
        question: "Çekilen videoları ya beğenmezsem? Revizyon hakkım var mı?",
        answer: "Teslim ettiğim içeriğin içinize sinmesi benim kırmızı çizgim. Her video için iki revizyon hakkınız var: kurgu, ritim, renk, altyazı gibi post-prodüksiyon aşamalarında. Videoları ay sonunu bekletmeden bittikçe teslim ettiğim için geri bildirimi erken alır, sonraki videolarda uygularım.",
    },
    {
        question: "Sadece video düzenleme (kurgu) hizmeti veriyor musunuz? Videoyu ben çekip yollasam?",
        answer: "Hayır. Farkım sadece kurgu değil, sette olan şey: kamera önünde nasıl durduğunuz, nasıl konuştuğunuz. Telefonla çekilmiş bir görüntüyü ne kadar iyi kurgularsam kurgulayayım o fark kapanmıyor. Bu yüzden metinden teslime kadar işi tek başıma yürütüyorum.",
    },
    {
        question: "Hangi sektördeki markaları kabul ediyorsunuz?",
        answer: "Tek bir sektöre bağlı değilim: işini Instagram'da göstermek isteyen işletme sahipleri ve kişisel markalarla çalışıyorum — kafeler, klinikler, koçlar ve eğitmenler, danışmanlar, butik markalar, tiyatrolar. Kimlerle çalışmadığımı da sayfada açıkça yazdım — okumanızı öneririm.",
    }
];

const FAQSection = () => {

    return (
        <section className="section-spacing bg-surface relative z-10 w-full">
            {/* FAQ Schema for SEO/GEO */}
            <JsonLd
                data={{
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    mainEntity: faqs.map((faq) => ({
                        "@type": "Question",
                        name: faq.question,
                        acceptedAnswer: {
                            "@type": "Answer",
                            text: faq.answer,
                        },
                    })),
                }}
            />

            <div className="container-page relative z-10"><div className="max-w-4xl mx-auto">
                <Reveal>
                    <SectionHeading
                        eyebrow="Merak Edilenler"
                        title="Sıkça Sorulan Sorular"
                        sub="Aklınıza takılan soruların cevaplarını burada bulabilirsiniz. Farklı bir sorunuz varsa bana yazın."
                    />
                </Reveal>

                <Reveal delay={120} className="card-surface p-6 md:p-10 shadow-2xl">
                    {/* Yerel <details>: cevaplar kapalıyken de sayfanın HTML'inde durur — JavaScript
                        çalıştırmayan yapay zekâ tarayıcıları da okuyabilsin (GEO, 2 Aralık 2026). */}
                    <div className="w-full space-y-4">
                            {faqs.map((faq) => (
                                <details
                                    key={faq.question}
                                    className="group border border-border/40 bg-card rounded-xl px-6 open:border-gold/40 open:shadow-lg open:shadow-gold/5 transition-all duration-300"
                                >
                                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-heading font-bold text-lg md:text-xl text-left hover:text-primary transition-colors group-open:text-primary [&::-webkit-details-marker]:hidden">
                                        {faq.question}
                                        <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" aria-hidden />
                                    </summary>
                                    <p className="text-muted-foreground text-base md:text-lg leading-relaxed pb-6">
                                        {faq.answer}
                                    </p>
                                </details>
                            ))}
                    </div>
                </Reveal>
            </div></div>
        </section>
    );
};

export default FAQSection;
