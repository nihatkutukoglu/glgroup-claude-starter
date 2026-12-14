import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { l } from '@/lib/i18n';
import type { CategoryId } from '@/lib/catalog';

export const company = {
  name: 'GL Group İç ve Dış Ticaret Ltd. Şti.',
  email: 'info@glgroup.com.tr',
  phone: '+90 232 421 11 34',
  mobile: '+90 533 367 12 00',
  office: '1401 Sokak No:18, K:2 D:10, Hikmet Duğles Apt., 35220 Alsancak / İzmir',
  warehouse: '2840 Sokak No:16/A, 1. Sanayi Sitesi, 35110 Konak / İzmir',
};

type SiteImage = { src: string; width: number; height: number };
type SiteMedia = Partial<Record<CategoryId | 'hero' | 'glx' | 'logo', SiteImage>>;
const configuredMedia: SiteMedia = {
  "logo": {
    "src": "/brand/gl-group.jpeg",
    "width": 1600,
    "height": 522
  },
  "glx": {
    "src": "/brand/glx.png",
    "width": 500,
    "height": 500
  },
  "hero": {
    "src": "/media/hero.webp",
    "width": 1600,
    "height": 640
  },
  "marine": {
    "src": "/media/marine.webp",
    "width": 1280,
    "height": 721
  },
  "rail": {
    "src": "/media/rail.webp",
    "width": 1280,
    "height": 721
  },
  "automotive": {
    "src": "/media/automotive.webp",
    "width": 1247,
    "height": 710
  },
  "gaskets": {
    "src": "/media/gaskets.webp",
    "width": 500,
    "height": 500
  }
};

export const media: SiteMedia = Object.fromEntries(
  Object.entries(configuredMedia).filter(([, image]) => existsSync(resolve(process.cwd(), 'public', image.src.slice(1)))),
);

export const descriptions = {
  about: l('Şirketin İzmir’de başlayan tedarik faaliyetleri ve GLX Engine Parts markasına uzanan gelişimi.', 'Our sourcing activities started in İzmir and later expanded to include the GLX Engine Parts brand.', 'Die Beschaffungstätigkeit begann in İzmir und wurde später um die Marke GLX Engine Parts erweitert.'),
  quality: l('GL Group’un kalite politikasında, tedarik edilen ürünler için ilgili ulusal ve uluslararası standartlar esas alınır. Süreçte tutarlı kalite ve müşteri memnuniyeti gözetilir.', 'GL Group’s quality policy takes relevant national and international standards as the basis for sourcing. The policy focuses on consistent quality and customer satisfaction.', 'Die Qualitätspolitik von GL Group orientiert sich bei der Beschaffung an den einschlägigen nationalen und internationalen Normen. Im Mittelpunkt stehen gleichbleibende Qualität und Kundenzufriedenheit.'),
  contact: l('Ürün, belge ve tedarik talepleriniz için İzmir’deki ekibimizle iletişime geçin.', 'Contact our team in İzmir for product, document and sourcing enquiries.', 'Kontaktieren Sie unser Team in İzmir für Produkt-, Dokumentations- und Beschaffungsanfragen.'),
  documents: l('Katalog, teknik çizim veya ürün belgesi ihtiyacınızı ürün adı ya da parça numarasıyla iletin.', 'Request a catalogue, technical drawing or product document using the product name or part number.', 'Fordern Sie Kataloge, technische Zeichnungen oder Produktunterlagen mit Produktname oder Teilenummer an.'),
  quote: l('Listenize ürün ekleyin veya aradığınız parçayı tarif edin. Varsa parça numarasını ve uygulamayı belirtin.', 'Add products to your list or describe the part you need. Include a part number and application if available.', 'Fügen Sie Produkte zu Ihrer Liste hinzu oder beschreiben Sie das gesuchte Teil. Geben Sie nach Möglichkeit Teilenummer und Anwendung an.'),
  privacy: l('İletişim ve teklif formlarındaki bilgiler, talebi işlemek ve yanıtlamak amacıyla kullanılır. Güncel veri işleme koşulları için aydınlatma sayfasına bakabilirsiniz.', 'Information submitted in contact and quote forms is used to process and respond to the request. See the privacy notice for information about handling enquiries.', 'Angaben in Kontakt- und Angebotsformularen dienen der Bearbeitung und Beantwortung Ihrer Anfrage. Weitere Angaben finden Sie in den Datenschutzhinweisen.'),
  cookies: l('Teklif listesi bu tarayıcıda ürün kimliği ve miktar ile saklanır. Form alanları bu depoya yazılmaz. Listeyi teklif sayfasından temizleyebilirsiniz. Dil seçimi bir yıl süreyle bir tercih çerezinde saklanır. Bu sürümde analiz ve reklam izleyicileri kullanılmaz.', 'The quote list stores product identifiers and quantities in this browser. Form fields are excluded from this storage. Clear the list on the quote page. A preference cookie remembers your chosen language for one year. This version does not use analytics or advertising trackers.', 'Die Anfrageliste speichert Produktkennungen und Mengen in diesem Browser. Formularfelder werden dort nicht gespeichert. Die Liste lässt sich auf der Angebotsseite leeren. Ein Cookie speichert die gewählte Sprache ein Jahr lang. Diese Version verwendet keine Analyse- oder Werbetracker.'),
  notice: l('Teklif ve iletişim formlarında ad, firma, e-posta ve talep ayrıntıları işlenir. Önizleme formuna örnek bilgiler girin. Veri işleme koşulları, saklama süreleri ve hak başvurusu metni yayından önce GL Group tarafından onaylanacaktır.', 'Quote and contact forms handle your name, company, email and request details. Use sample information in preview forms. GL Group will approve the processing terms, retention periods and rights notice before publication.', 'Angebots- und Kontaktformulare verarbeiten Name, Unternehmen, E-Mail und Anfragedaten. Verwenden Sie in der Vorschau Beispieldaten. GL Group genehmigt die Verarbeitungshinweise, Speicherfristen und Betroffenenrechte vor der Veröffentlichung.'),
};
