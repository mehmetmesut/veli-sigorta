import React from 'react';
import Link from 'next/link';
import { getDb } from '@/lib/db';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import type { Metadata } from 'next';
import { buildPageMetadata, getBaseUrl } from '@/lib/page-metadata';
import { YapisalVeri } from '@/components/YapisalVeri';
import { getBreadcrumbSchema, getWebPageSchema } from '@/lib/schema';

// Eski sitenin /gizlilik, /aydinlatma-metni ve /cerez-politikasi adresleri Google'da 404 veriyordu;
// ikincisi buraya, üçüncüsü #cerezler bölümüne yönlendirilir (next.config.ts).
// Metin sitenin gerçek veri işleyişine göre yazıldı ve hukukçu tarafından onaylandı (30.11.2026).
// Veri işleyişi değişirse (yeni form, yeni çerez, yeni aktarım) metin de güncellenip yeniden onaylatılmalı.
export const revalidate = 3600;

const GUNCELLEME = '30 Kasım 2026';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'Gizlilik ve KVKK Aydınlatma Metni | Veli Sigorta',
    description: 'Veli Sigorta Aracılık Hizmetleri’nin kişisel verileri hangi amaçla işlediği, kimlere aktardığı, çerez kullanımı ve KVKK kapsamındaki haklarınız.',
    path: '/gizlilik',
  });
}

function Bolum({ id, baslik, children }: { id?: string; baslik: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-3">
      <h2 className="text-xl font-serif font-bold text-slate-900">{baslik}</h2>
      <div className="space-y-3 text-sm text-slate-700 leading-relaxed">{children}</div>
    </section>
  );
}

export default async function GizlilikPage() {
  const db = await getDb();
  const company = db.companyInfo;
  const eposta = company.emails[0] || 'info@velisigorta.com.tr';
  const baseUrl = getBaseUrl();
  const semalar = [
    getWebPageSchema({ tur: 'WebPage', ad: 'Gizlilik ve KVKK Aydınlatma Metni', aciklama: 'Kişisel verilerin işlenmesi, çerezler ve ilgili kişi hakları.', yol: '/gizlilik', baseUrl }),
    getBreadcrumbSchema([{ name: 'Ana Sayfa', url: '/' }, { name: 'Gizlilik ve KVKK', url: '/gizlilik' }], baseUrl),
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      <YapisalVeri etkin={db.settings.enableStructuredData} semalar={semalar} />
      <Header phones={company.phones} whatsappNumber={company.whatsappNumber} />

      <main className="flex-1">
        <section className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
          <div className="max-w-4xl mx-auto space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-blue-300">
              <Link href="/" className="hover:text-white">Ana Sayfa</Link>
              <span>/</span>
              <span className="text-white font-bold">Gizlilik ve KVKK</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-serif">Gizlilik ve KVKK Aydınlatma Metni</h1>
            <p className="text-sm text-slate-300">Son güncelleme: {GUNCELLEME}</p>
          </div>
        </section>

        <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl p-5 sm:p-10 border border-slate-200 shadow-2xs space-y-10">
            <Bolum baslik="Veri sorumlusu">
              <p>
                6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında veri sorumlusu{' '}
                <strong>{company.name}</strong>’dir ({company.address}; Vergi No: {company.taxNumber}; MERSİS No: {company.mersisNo}).
              </p>
            </Bolum>

            <Bolum baslik="Hangi kişisel verileri işliyoruz?">
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Site ziyaretleri:</strong> ziyaret edilen sayfa, siteye gelinen adres, tarayıcı ve cihaz türü, rastgele
                  bir oturum kimliği ve IP adresinizin geri döndürülemez biçimde özetlenmiş (karma) hâli. IP adresinin kendisi saklanmaz.
                </li>
                <li>
                  <strong>İletişim:</strong> telefon, WhatsApp veya e-posta ile bize ilettiğiniz ad, iletişim bilgisi ve talebinizin içeriği.
                  Sitedeki teklif formu bilgilerinizi kaydetmez; yalnızca WhatsApp’ta size hazır bir mesaj açar.
                </li>
                <li>
                  <strong>Müşterilerimiz:</strong> sigorta teklifi ve poliçe işlemleri için gereken kimlik, iletişim ve adres bilgileri ile
                  sigortalanacak araç, konut, işyeri veya kişiye ilişkin bilgiler. Sağlık sigortalarında sağlık beyanı, özel nitelikli
                  kişisel veri olarak yalnızca açık rızanızla ve teklif/poliçe için gerekli olduğu ölçüde işlenir.
                </li>
              </ul>
            </Bolum>

            <Bolum baslik="Hangi amaçlarla ve hangi hukuki sebeplere dayanarak?">
              <ul className="list-disc pl-5 space-y-2">
                <li>Teklif hazırlanması, poliçe düzenlenmesi, yenilenmesi ve hasar süreçlerinde destek verilmesi — sözleşmenin kurulması ve ifası (KVKK m.5/2-c).</li>
                <li>Sigortacılık ve vergi mevzuatından doğan kayıt ve bildirim yükümlülükleri — hukuki yükümlülük (KVKK m.5/2-ç).</li>
                <li>Sitenin güvenliği, işleyişi ve hangi sayfaların kullanıldığının ölçülmesi — meşru menfaat (KVKK m.5/2-f).</li>
                <li>Poliçe yenileme hatırlatmaları gibi bilgilendirmeler — mevcut müşteri ilişkisi kapsamında; ticari ileti niteliğindeki gönderimler yalnızca onayınızla.</li>
              </ul>
            </Bolum>

            <Bolum baslik="Kişisel veriler kimlere aktarılır?">
              <p>
                Teklif ve poliçe işlemleri için verileriniz, acentesi olduğumuz sigorta şirketlerine ve sigortacılık mevzuatı gereği
                Sigorta Bilgi ve Gözetim Merkezi’ne; talep halinde yetkili kamu kurum ve kuruluşlarına aktarılabilir. Site kullanım
                ölçümü için Google LLC’nin sunduğu Google Analytics hizmeti kullanılır; bu hizmet kapsamındaki veriler yurt dışındaki
                sunuculara aktarılabilir. WhatsApp üzerinden yazışma tercih ettiğinizde ileti, WhatsApp (Meta) altyapısı üzerinden iletilir.
              </p>
            </Bolum>

            <Bolum id="cerezler" baslik="Çerezler">
              <p>
                Sitemiz, ziyaret ölçümü için Google Analytics ve Google Etiket Yöneticisi çerezlerini (ör. <code>_ga</code>,{' '}
                <code>_ga_*</code>) kullanır. Bu çerezler sayfa görüntüleme ve etkileşim sayılarını (telefon/WhatsApp tıklamaları gibi)
                ölçmeye yarar; sizi kişisel olarak tanımlamak için kullanılmaz. Kendi ziyaret ölçümümüz çerez kullanmaz; oturum
                bilgisini yalnızca tarayıcı sekmesi açık kaldığı sürece tarayıcınızın oturum belleğinde tutar.
              </p>
              <p>
                Çerezleri tarayıcınızın ayarlarından silebilir veya engelleyebilirsiniz; bu durumda site çalışmaya devam eder.
              </p>
            </Bolum>

            <Bolum baslik="Saklama süresi">
              <p>
                Kişisel veriler, işlendikleri amacın gerektirdiği süre ve ilgili mevzuatta öngörülen zamanaşımı ile saklama süreleri
                boyunca saklanır; süre sona erdiğinde silinir, yok edilir veya anonim hâle getirilir.
              </p>
            </Bolum>

            <Bolum baslik="KVKK kapsamındaki haklarınız">
              <p>KVKK’nın 11. maddesi uyarınca; kişisel verinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme
                amacını ve amaca uygun kullanılıp kullanılmadığını öğrenme, aktarıldığı üçüncü kişileri bilme, eksik veya yanlış
                işlenmişse düzeltilmesini, şartları oluştuğunda silinmesini veya yok edilmesini isteme, bu işlemlerin aktarılan
                üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemlerle analiz sonucu aleyhinize bir sonuca itiraz
                etme ve kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini talep etme haklarına sahipsiniz.</p>
              <p>
                Başvurularınızı <a href={`mailto:${eposta}`} className="text-blue-800 underline">{eposta}</a> adresine veya yukarıdaki
                posta adresimize yazılı olarak iletebilirsiniz. Başvurular en geç 30 gün içinde ücretsiz olarak yanıtlanır.
              </p>
            </Bolum>
          </div>
        </div>
      </main>

      <Footer company={company} />
    </div>
  );
}
