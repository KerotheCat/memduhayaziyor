/* ===== İÇERİK: her gün için "ay-gün" anahtarıyla bir kayıt ekleyin =====
   gorsel isteğe bağlıdır: gorsel:'img/01-05-ad.webp', alt:'Görselin açıklaması', yer:'sol' (solda) 'dar' (sağda, dikey resim) 'genis' (sağda, büyük) ya da 'tam' (tam genişlik) 
   Günün eki (isteğe bağlı, istediğiniz günlere):
   sarki: { ad:'Şarkı', sanatci:'Sanatçı', link:'Spotify bağlantısı', not:'Kısa cümle' }
   siir:  { ad:'Şiirin adı', sair:'Şair', metin:`dizeler alt alta` }
   soz:   { metin:'Söz', kisi:'Söyleyen', eser:'Geçtiği eser' } */
const ICERIK = {
  '01-01': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>J. D. Salinger</b> (1 Ocak 1919, New York – 27 Ocak 2010, Cornish, New Hampshire), 1951 tarihli <i>Çavdar Tarlasında Çocuklar</i> başlıklı romanıyla ve münzevi yaşam tarzıyla tanınan Amerikalı yazar.' },
      { baslik:'Günün ressamı', metin:'<b>Qi Baishi</b> (1 Ocak 1864 – 16 Eylül 1957), hayal gücü yüksek, muzip üslubuyla tanınan Çinli ressam.' }
    ],
    sarki: { ad:'Yeni Başlangıçlar', sanatci:'İncesaz', link:'https://open.spotify.com/track/5Z4ZGm8jdDGdGYxW8OejyV' },
    yaz: 'Yılın ilk günüydü…'
  },
  '01-02': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>Abdülhak Hâmit Tarhan</b> (2 Ocak 1852 – Nisan 1937, İstanbul), Osmanlı İmparatorluğu’nun son döneminde ve Cumhuriyet Türkiyesi’nin ilk yıllarında eserler vermiş, modern edebiyatın doğuşunda etkin bir isimdir. Türk edebiyatının en büyük eserlerinden biri kabul edilen <i>Makber</i>’in şairidir. TBMM III., IV. ve V. dönemlerde İstanbul milletvekili olarak görev yapmıştır.' },
      { baslik:'Günün ressamı', gorsel:'img/01-02-raskaj.webp', alt:'Slava Raškaj’ın nilüferli suluboya resmi', yer:'dar', metin:'<b>Slava Raškaj</b> (2 Ocak 1877 – 29 Mart 1906), 19. yüzyılın sonları ve 20. yüzyılın başlarındaki en büyük Hırvat suluboya ressamı olarak kabul edilir.' },
      { baslik:'Günün kelimesi', metin:'<b>Makber:</b> mezaristan, kabirlik, sinlik.' }
    ],
    sarki: { ad:'Makber', sanatci:'Sertab Erener', link:'https://open.spotify.com/track/1s8d3pqjySul1mJLrb0jNr', not:'Günün şairinin ünlü eseriyle aynı adı taşıyan bir şarkı.' },
    yaz: 'Mezarlığın yanından geçerken…',
    kaynak: 'Yazar ve ressam metinleri: <a href="https://tr.wikipedia.org">Vikipedi</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.tr">CC BY-SA 4.0</a>), kısaltılıp düzenlenmiştir.'
  },
  '01-03': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>John Ronald Reuel Tolkien</b> (3 Ocak 1892, Bloemfontein – 2 Eylül 1973, Bournemouth), İngiliz yazar, şair, filolog ve akademisyendir. <i>Hobbit</i> ve <i>Yüzüklerin Efendisi</i> gibi fantastik kurgu eserleriyle tanınır. 1925’ten 1945’e kadar Oxford Üniversitesi’nde Rawlinson ve Bosworth Anglosakson Profesörü ve Pembroke Koleji üyesiydi.' },
      { baslik:'Günün ressamı', metin:'<b>Óscar M. Domínguez</b> (3 Ocak 1906, Tenerife – 31 Aralık 1957, Paris), İspanya doğumlu Fransız sürrealist ressam, ticari sanatçı, duvar halısı tasarımcısı, grafik sanatçısı, illüstratör, fotoğrafçı, heykeltıraş ve tekstil sanatçısıydı.' }
    ],
    sarki: { ad:'Samwise the Brave', sanatci:'Howard Shore', link:'https://open.spotify.com/track/0TpzAepHab0NofzyqV6As8', not:'<i>Yüzüklerin Efendisi</i> film müziklerinden.' },
    yaz: 'Yemyeşil çimlerin üzerinde…',
    kaynak: 'Yazar ve ressam metinleri: <a href="https://tr.wikipedia.org">Vikipedi</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.tr">CC BY-SA 4.0</a>), kısaltılıp düzenlenmiştir.'
  },
  '01-04': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>Natalie Goldberg</b> (4 Ocak 1948, Brooklyn, New York), Amerikalı popüler bir yazar ve konuşmacıdır. Yazmayı bir Zen pratiği olarak ele alan kitap dizisiyle tanınır.' },
      { baslik:'Günün ressamı', gorsel:'img/01-04-lentulov.webp', alt:'Aristarkh Lentulov’un soğan kubbeli kiliseleri ve gökkuşağını gösteren resmi', yer:'genis', metin:'<b>Aristarkh Vasilyevich Lentulov</b> (eski takvimle 4 Ocak, yeni takvimle 16 Ocak 1882 – 15 Nisan 1943, Moskova), tiyatro için set tasarımları üzerinde de çalışan, Kübist yönelimli büyük bir Rus avangard sanatçısıydı.' }
    ],
    yaz: 'Güneş batarken, şehrin kubbeleri gibi ben de…',
    kaynak: 'Yazar ve ressam metinleri: <a href="https://tr.wikipedia.org">Vikipedi</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.tr">CC BY-SA 4.0</a>), kısaltılıp düzenlenmiştir.'
  },
  '01-05': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>Umberto Eco</b> (5 Ocak 1932 – 2016), <i>Gülün Adı</i> romanıyla tanınan İtalyan yazar.' },
      { baslik:'Günün ressamı', gorsel:'img/01-05-tanguy.webp', alt:'Tanguy’nin resmi: gri, boş bir düzlükte garip biçimler, uzun gölgeler ve kara bir duman', yer:'genis', metin:'<b>Yves Tanguy</b> (5 Ocak 1900 – 15 Ocak 1955), düş gibi, uçsuz bucaksız manzaralar çizen Fransız sürrealist ressam.<br><i>Anne, Babam Yaralandı!</i>, 1927' }
    ],
    yaz: 'Bombalar şehri delik deşik ederken…'
  },
  '01-06': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>Halil Cibran</b> (6 Ocak 1883 – 10 Nisan 1931), <i>Ermiş</i> kitabıyla tanınan Lübnanlı şair, yazar ve ressam.' },
      { baslik:'Günün ressamı', gorsel:'img/01-06-dore.webp', alt:'Gustave Doré’nin resmi: yatakta kurdun yanında yorganına sarılan Kırmızı Başlıklı Kız', yer:'tam', metin:'<b>Gustave Doré</b> (6 Ocak 1832 – 23 Ocak 1883), masalları ve klasikleri resimleyen Fransız sanatçı.<br><i>Kırmızı Başlıklı Kız</i>, 1862 dolayları' }
    ],
    soz: { metin:'Sevinciniz, maskesini çıkarmış kederinizdir.<br>Kahkahanızın yükseldiği o kuyu, çoğu zaman gözyaşlarınızla dolmuştur.<br>Başka türlü nasıl olabilirdi ki?<br>Keder benliğinizi ne kadar derin oyarsa, o kadar çok sevinç sığdırabilirsiniz içinize.', kisi:'Halil Cibran', eser:'Ermiş' },
    yaz: 'Sandalyeden hızla kalktı…'
  },
  '01-07': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>Zora Neale Hurston</b> (7 Ocak 1891 – 28 Ocak 1960), halk hikâyelerini derleyen Amerikalı romancı.' },
      { baslik:'Günün ressamı', gorsel:'img/01-07-bierstadt.webp', alt:'Bierstadt’ın resmi: dağların arasından ışık süzülen bir göl ve kıyısında geyikler', yer:'tam', metin:'<b>Albert Bierstadt</b> (7 Ocak 1830 – 1902), dağları ve ışığı görkemle resmeden Alman asıllı Amerikalı ressam.<br><i>Sierra Nevada Dağlarında, Kaliforniya</i>, 1868' }
    ],
    yaz: 'Burnuma gelen kokuyu hatırladım…'
  },
  '01-08': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>Wilkie Collins</b> (8 Ocak 1824 – 23 Eylül 1889), <i>Aytaşı</i> ve <i>Beyazlı Kadın</i> romanlarıyla tanınan İngiliz yazar.' },
      { baslik:'Günün ressamı', gorsel:'img/01-08-alma-tadema.webp', alt:'Alma-Tadema’nın resmi: mermer bir balkonda Homeros okuyan genci dinleyenler', yer:'tam', metin:'<b>Lawrence Alma-Tadema</b> (8 Ocak 1836 – 25 Haziran 1912), antik çağ sahneleriyle ünlü Hollanda asıllı İngiliz ressam.<br><i>Homeros’tan Bir Okuma</i>, 1885' }
    ],
    yaz: 'Bazen…'
  },
  '01-09': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>Karel Čapek</b> (9 Ocak 1890 – 25 Aralık 1938), “robot” kelimesini dünyaya tanıtan Çek yazar.' },
      { baslik:'Günün ressamı', gorsel:'img/01-09-austen.webp', alt:'Oval gravür: başında dantelli bonesiyle sandalyede oturan Jane Austen', yer:'genis', metin:'<b>Cassandra Austen</b> (9 Ocak 1773 – 1845), Jane Austen’ın ablası ve suluboya ressamı.<br><i>Jane Austen</i>, Cassandra’nın çiziminden yola çıkılarak yapılan gravür, 1870' }
    ],
    soz: { metin:'Genç bir hanımın başına kendi köyünde serüven gelmiyorsa, gidip onu başka yerde aramalıdır.', kisi:'Jane Austen', eser:'Northanger Manastırı' },
    yaz: 'Hep böyle olurdu zaten…'
  },
  '01-10': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>Annette von Droste-Hülshoff</b> (10 Ocak 1797 – 1848), Alman şair ve yazar.' },
      { baslik:'Günün ressamı', gorsel:'img/01-10-ducornet.webp', alt:'Ducornet’nin otoportresi: ressam ayağıyla tuttuğu fırçayla bir portre yapıyor', yer:'genis', metin:'<b>Louis Joseph César Ducornet</b> (10 Ocak 1806 – 1856), kolları olmadan doğan ve ayağıyla resim yapan Fransız ressam.<br><i>Otoportre</i>, 1852' }
    ],
    yaz: '“Gitmek zorunda mıyım?” diye sordu…'
  },
  '01-11': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>Alan Paton</b> (11 Ocak 1903 – 1988), <i>Ağla Sevgili Yurdum</i> romanıyla tanınan Güney Afrikalı yazar.' },
      { baslik:'Günün ressamı', gorsel:'img/01-11-parmigianino.webp', alt:'Parmigianino’nun yuvarlak otoportresi: aynaya yakın eli kocaman görünen genç ressam', yer:'genis', metin:'<b>Parmigianino</b> (11 Ocak 1503 – 24 Ağustos 1540), zarif ve uzun figürleriyle tanınan İtalyan ressam.<br><i>Dışbükey Aynada Otoportre</i>, 1524 dolayları' }
    ],
    yaz: 'Bir kerecik olsun…'
  },
  '01-12': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>Jack London</b> (12 Ocak 1876 – 22 Kasım 1916), <i>Martin Eden</i> ve <i>Vahşetin Çağrısı</i> romanlarının Amerikalı yazarı.' },
      { baslik:'Günün ressamı', gorsel:'img/01-12-sargent.webp', alt:'Sargent’ın resmi: çiçekler arasında kâğıt fener yakan iki çocuk', yer:'genis', metin:'<b>John Singer Sargent</b> (12 Ocak 1856 – 14 Nisan 1925), portreleriyle ünlü Amerikalı ressam.<br><i>Karanfil, Zambak, Zambak, Gül</i>, 1885-86' }
    ],
    yaz: 'Süre dolmak üzereydi…'
  },
  '01-13': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>Necati Cumalı</b> (13 Ocak 1921, Florina – 10 Ocak 2001, İstanbul), <i>Susuz Yaz</i>’ın yazarı, şair, öykücü ve oyun yazarı.' },
      { baslik:'Günün ressamı', gorsel:'img/01-13-soutine.webp', alt:'Soutine’in resmi: yeşil bir yamaçta eğilip bükülen evler', yer:'tam', metin:'<b>Chaïm Soutine</b> (13 Ocak 1893 – 9 Ağustos 1943), coşkulu renkleri ve kıvrılan biçimleriyle tanınan dışavurumcu ressam.<br><i>Evler</i>, 1921' }
    ],
    yaz: 'Islak ayaklarımın altında…'
  },
  '01-14': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>Pierre Loti</b> (14 Ocak 1850 – 10 Haziran 1923), İstanbul’a tutkusuyla bilinen Fransız yazar ve deniz subayı.' },
      { baslik:'Günün ressamı', gorsel:'img/01-14-morisot.webp', alt:'Berthe Morisot’nun Beşik adlı resmi: beşikteki bebeğini izleyen bir kadın', yer:'genis', metin:'<b>Berthe Morisot</b> (14 Ocak 1841 – 2 Mart 1895), İzlenimciliğin öncü kadın ressamlarından.<br><i>Beşik</i>, 1872' }
    ],
    sarki: { ad:'İstanbul', sanatci:'Levent Yüksel', link:'https://open.spotify.com/track/3mConVbASANImY2qYU0JEH', not:'Pierre Loti’nin gönül verdiği şehir için.' },
    yaz: 'Sonunda sessizliği bozdu…'
  }
};
