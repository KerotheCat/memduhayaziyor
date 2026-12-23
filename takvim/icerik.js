/* ===== İÇERİK: her gün için "ay-gün" anahtarıyla bir kayıt ekleyin =====
   gorsel isteğe bağlıdır: gorsel:'img/01-05-ad.webp', alt:'Görselin açıklaması', yer:'sol' (solda) 'dar' (sağda, dikey resim) ya da 'genis' (sağda, yatay resim) */
const ICERIK = {
  '01-01': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>J. D. Salinger</b> (1 Ocak 1919, New York – 27 Ocak 2010, Cornish, New Hampshire), 1951 tarihli <i>Çavdar Tarlasında Çocuklar</i> başlıklı romanıyla ve münzevi yaşam tarzıyla tanınan Amerikalı yazar.' },
      { baslik:'Günün ressamı', metin:'<b>Qi Baishi</b> (1 Ocak 1864 – 16 Eylül 1957), hayal gücü yüksek, muzip üslubuyla tanınan Çinli ressam.' }
    ],
    yaz: 'Yılın ilk günüydü…'
  },
  '01-02': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>Abdülhak Hâmit Tarhan</b> (2 Ocak 1852 – Nisan 1937, İstanbul), Osmanlı İmparatorluğu’nun son döneminde ve Cumhuriyet Türkiyesi’nin ilk yıllarında eserler vermiş, modern edebiyatın doğuşunda etkin bir isimdir. Türk edebiyatının en büyük eserlerinden biri kabul edilen <i>Makber</i>’in şairidir. TBMM III., IV. ve V. dönemlerde İstanbul milletvekili olarak görev yapmıştır.' },
      { baslik:'Günün ressamı', gorsel:'img/01-02-raskaj.webp', alt:'Slava Raškaj’ın nilüferli suluboya resmi', yer:'dar', metin:'<b>Slava Raškaj</b> (2 Ocak 1877 – 29 Mart 1906), 19. yüzyılın sonları ve 20. yüzyılın başlarındaki en büyük Hırvat suluboya ressamı olarak kabul edilir.' },
      { baslik:'Günün kelimesi', metin:'<b>Makber:</b> mezaristan, kabirlik, sinlik.' }
    ],
    yaz: 'Mezarlığın yanından geçerken…',
    kaynak: 'Yazar ve ressam metinleri: <a href="https://tr.wikipedia.org">Vikipedi</a> (<a href="https://creativecommons.org/licenses/by-sa/4.0/deed.tr">CC BY-SA 4.0</a>), kısaltılıp düzenlenmiştir.'
  },
  '01-03': {
    bolumler: [
      { baslik:'Günün yazarı', metin:'<b>John Ronald Reuel Tolkien</b> (3 Ocak 1892, Bloemfontein – 2 Eylül 1973, Bournemouth), İngiliz yazar, şair, filolog ve akademisyendir. <i>Hobbit</i> ve <i>Yüzüklerin Efendisi</i> gibi fantastik kurgu eserleriyle tanınır. 1925’ten 1945’e kadar Oxford Üniversitesi’nde Rawlinson ve Bosworth Anglosakson Profesörü ve Pembroke Koleji üyesiydi.' },
      { baslik:'Günün ressamı', metin:'<b>Óscar M. Domínguez</b> (3 Ocak 1906, Tenerife – 31 Aralık 1957, Paris), İspanya doğumlu Fransız sürrealist ressam, ticari sanatçı, duvar halısı tasarımcısı, grafik sanatçısı, illüstratör, fotoğrafçı, heykeltıraş ve tekstil sanatçısıydı.' }
    ],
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
  }
};
