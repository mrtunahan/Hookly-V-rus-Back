// The gallery is independent from the shipping app. All player-facing text lives here.
export const languages = ['tr', 'en', 'es', 'pt', 'de', 'ar'];
const list = (rows) => rows.map((row) => row.split('|'));
const maps = list([
  'Oyuncu Klavyesi|Dev Pizza|Köpüklü Küvet|Doğum Günü Pastası|Donut Kutusu|Kahvaltı Tavası|Oyuncak Odası|Telefon Ekranı|Dondurma Kasesi|Banyo Lavabosu|Ressam Paleti|Saksı Bahçesi|Suşi Bandı|Peluş Ayıcık|Laboratuvar',
  'Gaming Keyboard|Giant Pizza|Bubble Bath|Birthday Cake|Donut Box|Breakfast Pan|Toy Room|Phone Screen|Ice Cream Bowl|Bathroom Sink|Paint Palette|Flower Pot|Sushi Belt|Teddy Bear|Laboratory',
  'Teclado gamer|Pizza gigante|Baño de burbujas|Tarta de cumpleaños|Caja de donas|Sartén|Juguetería|Pantalla móvil|Helado|Lavabo|Paleta de pintor|Maceta|Cinta de sushi|Osito de peluche|Laboratorio',
  'Teclado gamer|Pizza gigante|Banho de espuma|Bolo de aniversário|Caixa de donuts|Frigideira|Quarto de brinquedos|Tela do celular|Sorvete|Pia|Paleta de pintura|Vaso de flores|Esteira de sushi|Ursinho|Laboratório',
  'Gaming-Tastatur|Riesenpizza|Schaumbad|Geburtstagstorte|Donutbox|Bratpfanne|Spielzimmer|Handydisplay|Eisbecher|Waschbecken|Farbpalette|Blumentopf|Sushi-Band|Teddybär|Labor',
  'لوحة الألعاب|بيتزا عملاقة|حوض الفقاعات|كعكة العيد|علبة الدونات|مقلاة الفطور|غرفة الألعاب|شاشة الهاتف|بوظة|المغسلة|لوحة الألوان|أصيص الزهور|حزام السوشي|دب محشو|المختبر',
]);
const traps = list([
  'Dev parmak|Dilim kalkıyor|Girdap|Mum fırtınası|Şeker yağmuru|Kızgın yağ|Tren geçiyor|Ekrana dokunuş|Eriyen dondurma|Su baskını|Boya fırçası|Sağanak|Hızlanan bant|Fermuar|Mutasyon',
  'Giant finger|Slice lift|Whirlpool|Candle gust|Sugar shower|Hot oil|Crossing train|Screen tap|Meltdown|Flood|Paintbrush|Downpour|Belt rush|Zipper|Mutation',
  'Dedo gigante|Porción al aire|Remolino|Ráfaga|Lluvia de azúcar|Aceite caliente|Tren|Toque|Deshielo|Inundación|Pincel|Aguacero|Cinta veloz|Cremallera|Mutación',
  'Dedo gigante|Fatia no ar|Redemoinho|Sopro|Chuva de açúcar|Óleo quente|Trem|Toque|Degelo|Inundação|Pincel|Temporal|Esteira veloz|Zíper|Mutação',
  'Riesenfinger|Stück hebt ab|Strudel|Windstoß|Zuckerregen|Heißes Öl|Zugfahrt|Antippen|Schmelze|Flut|Pinsel|Platzregen|Tempo|Reißverschluss|Mutation',
  'إصبع عملاق|ارتفاع الشريحة|دوامة|عاصفة|مطر السكر|زيت ساخن|قطار|لمسة|ذوبان|فيضان|فرشاة|مطر|حزام سريع|سحاب|طفرة',
]);
const powers = list([
  'Şok dalgası|Yıldız atılışı|Görünmezlik|Fener|Çekim|Çember',
  'Shock wave|Star dash|Invisibility|Beacon|Magnet|Circle',
  'Onda|Impulso|Invisibilidad|Faro|Imán|Círculo',
  'Onda|Arranque|Invisível|Farol|Ímã|Círculo',
  'Schockwelle|Sternsprint|Unsichtbar|Leuchtfeuer|Magnet|Ring',
  'موجة صدمة|اندفاع|اختفاء|منارة|مغناطيس|حلقة',
]);
const characters = list([
  'Pofuduk|Diken|Hayalet|Zırhlı|Vantuz|Mutant',
  'Puff|Spike|Ghost|Shell|Gloop|Mutant',
  'Bolita|Pincho|Fantasma|Coraza|Ventosa|Mutante',
  'Fofinho|Espinho|Fantasma|Casco|Ventosa|Mutante',
  'Flausch|Stachel|Geist|Panzer|Saugnapf|Mutant',
  'منفوش|شوكة|شبح|درع|شفاط|متحور',
]);
const teams = list([
  'Sen|Mercan|Nane|Buz|Gece|Menekşe|Gül|Çimen',
  'You|Coral|Mint|Ice|Night|Violet|Rose|Grass',
  'Tú|Coral|Menta|Hielo|Noche|Violeta|Rosa|Hierba',
  'Você|Coral|Menta|Gelo|Noite|Violeta|Rosa|Grama',
  'Du|Koralle|Minze|Eis|Nacht|Violett|Rose|Gras',
  'أنت|مرجان|نعناع|جليد|ليل|بنفسج|وردة|عشب',
]);
const evo = list([
  'Hafif kanat|Geniş iz|Sıkı saf|Çağrı|Yurt|Bereket|Kapma|Taze güç|Üçe bölün|Ağır zemin|Uyandıran|Son şans',
  'Light wings|Wide trail|Close ranks|Call|Home|Growth|Absorb|Recharge|Triple split|Slow ground|Awaken|Last chance',
  'Alas|Rastro ancho|En grupo|Llamada|Hogar|Crecer|Absorber|Recarga|Triple|Freno|Despertar|Última vida',
  'Asas|Rastro largo|União|Chamado|Lar|Crescer|Absorver|Recarga|Triplo|Lentidão|Despertar|Última vida',
  'Flügel|Breite Spur|Zusammen|Ruf|Heimat|Ernte|Raub|Ladung|Dreiteilung|Bremse|Wecken|Rettung',
  'أجنحة|أثر عريض|تجمع|نداء|وطن|نمو|امتصاص|شحن|انقسام ثلاثي|بطء|صحوة|فرصة أخيرة',
]);
const details = list([
  'Daha hızlı uç|Daha geniş boya|Toplanınca güçlen|Işıkları uzaktan çek|Kendi renginde hızlan|Alanında ışık üret|Daha hızlı ışık kap|Daha hızlı dol|İki grup fırlat|Rakipleri yavaşlat|Anıtları hızla aç|Bir kez kurtul',
  'Fly faster|Paint more ground|Gather for strength|Attract distant lights|Speed on home turf|Grow lights on land|Steal light faster|Shorter cooldown|Launch two groups|Slow down rivals|Wake landmarks faster|Escape once',
  'Vuela más rápido|Pinta más terreno|Fuerza en grupo|Atrae luces|Velocidad en casa|Genera luces|Roba más rápido|Carga antes|Lanza dos grupos|Frena rivales|Activa antes|Escapa una vez',
  'Voe mais rápido|Pinte mais área|Força em grupo|Atraia luzes|Velocidade em casa|Gere luzes|Roube mais rápido|Carregue antes|Lance dois grupos|Atrase rivais|Ative antes|Escape uma vez',
  'Schneller fliegen|Mehr Fläche malen|Stärker im Team|Licht anziehen|Heimvorteil|Licht erzeugen|Licht rauben|Schneller laden|Zwei Gruppen|Rivalen bremsen|Früher aktivieren|Einmal fliehen',
  'طيران أسرع|لون أكثر|قوة جماعية|اجذب الضوء|أسرع في أرضك|أنتج الضوء|اسرق الضوء أسرع|شحن أسرع|أطلق مجموعتين|أبطئ الخصوم|تنشيط أسرع|اهرب مرة',
]);
const keys =
  'start split map pick pause resume again home sound graph auto high low lang previous next evolve result menu settings back test effect bonus speed shield grow warn play hint gallery sorry close stage finish soundoff'.split(
    ' '
  );
const words = list([
  'Başla|Böl|Haritalar|Liderini seç|Mola|Devam et|Tekrar oyna|Ana menü|Ses|Grafik|Otomatik|Yüksek|Düşük|Dil|Önceki|Sonraki|Evrimini seç|Tur sonucu|Menü|Ayarlar|Geri|Yük testi|Harita olayı|Bonus|Hız|Kalkan|Çoğalma|Dikkat|Önizleme|Hareket için sürükle|Görsel prova|WebGL 2 açılamadı. Güncel bir tarayıcı kullan.|Kapat|Arena|Turu bitir|Sessiz',
  'Start|Split|Maps|Pick your leader|Paused|Resume|Replay|Home|Sound|Graphics|Auto|High|Low|Language|Previous|Next|Pick an evolution|Results|Menu|Settings|Back|Stress test|Map event|Bonus|Speed|Shield|Grow|Watch out|Preview|Drag to move|Visual preview|WebGL 2 unavailable. Try a current browser.|Close|Arena|End round|Muted',
  'Jugar|Dividir|Mapas|Elige un líder|Pausa|Continuar|Repetir|Inicio|Sonido|Gráficos|Auto|Alto|Bajo|Idioma|Anterior|Siguiente|Elige evolución|Resultados|Menú|Ajustes|Volver|Prueba de carga|Evento|Bono|Rapidez|Escudo|Crecimiento|Cuidado|Vista previa|Arrastra para mover|Vista previa|WebGL 2 no disponible. Actualiza el navegador.|Cerrar|Arena|Fin de ronda|Silencio',
  'Jogar|Dividir|Mapas|Escolha o líder|Pausa|Continuar|Repetir|Início|Som|Gráficos|Auto|Alta|Baixa|Idioma|Anterior|Próximo|Escolha a evolução|Resultados|Menu|Ajustes|Voltar|Teste de carga|Evento|Bônus|Velocidade|Escudo|Crescer|Cuidado|Prévia|Arraste para mover|Prévia visual|WebGL 2 indisponível. Atualize o navegador.|Fechar|Arena|Fim da rodada|Mudo',
  'Start|Teilen|Karten|Anführer wählen|Pause|Weiter|Noch mal|Startseite|Ton|Grafik|Auto|Hoch|Niedrig|Sprache|Zurück|Weiter|Evolution wählen|Ergebnis|Menü|Optionen|Zurück|Lasttest|Ereignis|Bonus|Tempo|Schild|Wachstum|Achtung|Vorschau|Zum Bewegen ziehen|Vorschau|WebGL 2 fehlt. Browser aktualisieren.|Schließen|Arena|Runde beenden|Stumm',
  'ابدأ|انقسام|الخرائط|اختر قائدك|استراحة|متابعة|إعادة|الرئيسية|الصوت|الرسوم|تلقائي|عالٍ|منخفض|اللغة|السابق|التالي|اختر التطور|النتائج|القائمة|الإعدادات|عودة|اختبار الضغط|حدث الخريطة|مكافأة|سرعة|درع|تكاثر|انتباه|معاينة|اسحب للحركة|معاينة|حدّث المتصفح لدعم WebGL 2.|إغلاق|الساحة|إنهاء الجولة|صامت',
]);
export function dictionary(lang) {
  const n = Math.max(languages.indexOf(lang), 0);
  return {
    rank: ['{n}. sıra', '#{n}', 'Puesto {n}', '{n}º', 'Platz {n}', 'المركز {n}'][n],
    maps: maps[n],
    traps: traps[n],
    powers: powers[n],
    teams: teams[n],
    characters: characters[n],
    evo: evo[n],
    details: details[n],
    ...Object.fromEntries(keys.map((k, i) => [k, words[n][i]])),
  };
}
