// Germ Gang: the words of the pages around the game. {yayinci} (a sentence, or nothing while the publisher is not named), {iletisim} and {tarih} are filled in by tools/site.js.
// What stands here has to be true of the game as it is. Before an ad network, a payment or a server is connected, these pages change first.
// There are two sets: sade for a site without accounts, hesapli (h) for a server on which players can sign in. site/kur.sh puts the second in place together with the sign-in itself, never one without the other. {ulke}: the country of that server.
'use strict';
const dizi = (...l) => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`;
const yap = h => ({
  gizlilik:{ dil:'tr', es:'privacy', renk:'puf', resim:'puf', baslik:'Gizlilik', tanim:'Germ Gang hangi bilgileri saklar, nerede saklar ve nasıl silersin.', govde:`
<p class="kisa">${h ? 'Oynamak için hesap gerekmez, ilerlemen kendi cihazında durur. İstersen Google ya da Apple ile girersin, o zaman bir kopyası da hesabında saklanır.' : 'Germ Gang senden hesap açmanı istemez ve kim olduğunu öğrenmeye çalışmaz. İlerlemen yalnızca kendi cihazında durur.'}</p>
<h2>Cihazında saklananlar</h2>
<p>Oyun, kaldığın yerden sürebilmek için tarayıcının yerel deposuna şunları yazar:</p>
${dizi('Karakterlerin, iksirin, maddelerin, kupaların, canların ve görevlerin', 'Yazdıysan oyuncu adın ve seçtiğin resim', 'Ses, kamera ve tuş yeri gibi ayarların')}
${h ? `<p>Hesabına girmediysen bunlar bize ya da başka birine gönderilmez.</p>
<h2>Hesabına girersen</h2>
<p>Giriş isteğe bağlıdır ve yalnızca 16 yaşını doldurmuş olanlara açılır. Girersen şunları Germ Gang’in kendi sunucusunda saklarız:</p>
${dizi('Google ya da Apple hesabının numarasından üretilmiş bir kod. Numaranın kendisini saklamayız', 'Oyundaki ilerlemen, yazdıysan oyuncu adın, seçtiğin resim ve virüs', 'Hesabını açtığın gün, son kaydın saati ve girdiğin cihazların son giriş günü', 'Apple ile girdiysen, hesabını silerken Apple’daki izni de kaldırabilmek için Apple’ın verdiği bir anahtar. Şifreli durur')}
<p>Google’dan ya da Apple’dan adını, e-postanı ve fotoğrafını istemeyiz, saklamayız.</p>
<p>Bunları yalnızca ilerlemeni sana geri verebilmek için kullanırız. Satmayız, reklamda kullanmayız, sunucuyu barındıran şirketten başkasına vermeyiz. Sunucunun bulunduğu ülke: {ulke}.</p>
<p>Girişten önce doğum yılın sorulur. Yılı ne saklarız ne göndeririz; cihazında yalnızca hesap açıp açamayacağın yazar.</p>
<p>Giriş sayfaları Google’a ve Apple’a aittir, orada onların kuralları geçerlidir: <a href="https://policies.google.com/privacy?hl=tr">Google gizlilik</a>, <a href="https://www.apple.com/legal/privacy/tr/">Apple gizlilik</a>.</p>
<h2>Hesabını silmek</h2>
<p>Hesabın sen silene kadar durur. Ayarlar’daki “Hesabın” penceresinden ya da <a href="../hesap-sil/">hesap silme sayfasından</a> silersin. Silince sunucudaki ilerlemen ve günlük kopyaları hemen silinir, geri gelmez. Cihazındaki oyun kalır.</p>
<h2>Hakların</h2>
<p>Hakkında ne sakladığımızı sorabilir, düzeltilmesini ya da silinmesini isteyebilir, işlenmesine itiraz edebilirsin. Yanıtımız sana yetmezse ülkendeki veri koruma kurumuna başvurabilirsin; Türkiye’de bu, Kişisel Verileri Koruma Kurumu’dur.</p>` : '<p>Bunlar bize ya da başka birine gönderilmez. Biz de göremeyiz.</p>'}
<h2>Toplamadıklarımız</h2>
<p>${h ? 'Oyun izleme aracı ve istatistik kullanmaz. Çerezi yalnızca giriş için kullanır: hesabına girince bu cihazı tanıyan bir çerez konur, çıkınca silinir.' : 'Oyun çerez, izleme aracı ve istatistik kullanmaz.'} Konumunu, rehberini, fotoğraflarını, kameranı ya da mikrofonunu istemez.</p>
<h2>Sitenin sunucusu</h2>
<p>Sayfa açılırken tarayıcın, her sitede olduğu gibi, IP adresini ve tarayıcı türünü sitenin barındırıldığı sunucuya iletir. Barındırma şirketi bunları güvenlik için kısa süreli kayıtlarda tutabilir. Biz bu kayıtları oyuncuları tanımak ya da reklam için kullanmayız.</p>
<h2>Reklam ve satın alma</h2>
<p>Bu sürümde reklam ağı ve ödeme yoktur, para alınmaz. Mağazada “Yakında” yazanlar henüz satılmıyor. İleride eklenirse önce bu sayfa yenilenir.</p>
<h2>Düello kodları</h2>
<p>Arkadaşına gönderdiğin kodda harita, karakter ve turun sonucu vardır. Adın yoktur. Kodu yalnızca sen gönderirsen başkasına gider.</p>
<h2>Çocuklar</h2>
<p>${h ? '16 yaşını doldurmamış olanlara hesap açılmaz. Oyunun tamamını hesapsız oynarlar ve ilerlemeleri bize gelmez.' : 'Oyun kimseden kişisel bilgi istemez, çocuklardan da istemez.'} Bir çocuğun bize e-postayla bilgi gönderdiğini düşünüyorsan yaz, sileriz.</p>
<h2>Bilgilerini silmek</h2>
<p>Ayarlar’daki “Baştan başla” ilerlemeni siler${h ? ', girdiysen hesabındakini de' : ''}. Her şeyi silmek için tarayıcının ayarlarından bu sitenin verilerini temizle. Bize yazdığın e-postaların silinmesini de isteyebilirsin.</p>
<h2>Bize ulaş</h2>
<p>{yayinci}Gizlilikle ilgili sorun ya da isteğin için: {iletisim}</p>
<p class="not">Son güncelleme: {tarih}</p>` },

  privacy:{ dil:'en', es:'gizlilik', renk:'puf', resim:'puf', baslik:'Privacy', tanim:'What Germ Gang stores, where it is stored and how to delete it.', govde:`
<p class="kisa">${h ? 'You can play without an account, and your progress stays on your own device. If you choose to sign in with Google or Apple, a copy is also kept in your account.' : 'Germ Gang does not ask you to sign up and does not try to find out who you are. Your progress stays on your own device.'}</p>
<h2>What is stored on your device</h2>
<p>To let you continue where you left off, the game writes these to your browser’s local storage:</p>
${dizi('Your characters, elixir, substances, cups, lives and tasks', 'The player name you typed, if any, and the picture you chose', 'Settings such as sound, camera and button positions')}
${h ? `<p>If you are not signed in, none of this is sent to us or to anyone else.</p>
<h2>If you sign in</h2>
<p>Signing in is optional and only open to players who are 16 or older. If you do, we keep the following on Germ Gang’s own server:</p>
${dizi('A code made from the number of your Google or Apple account. We do not keep the number itself', 'Your progress in the game, the player name you typed, if any, and the picture and germ you chose', 'The day you opened the account, the time of the last save and the day each signed-in device was last used', 'If you signed in with Apple, a key from Apple that lets us withdraw the permission at Apple when you delete the account. It is stored encrypted')}
<p>We do not ask Google or Apple for your name, email address or photo, and we do not keep them.</p>
<p>We use this only to give your progress back to you. We do not sell it, we do not use it for ads, and we share it with no one but the company that hosts the server. Country of the server: {ulke}.</p>
<p>Before you sign in, the game asks for your year of birth. The year is neither stored nor sent; your device only remembers whether you may open an account.</p>
<p>The sign-in pages belong to Google and Apple, and their own rules apply there: <a href="https://policies.google.com/privacy?hl=en">Google privacy</a>, <a href="https://www.apple.com/legal/privacy/">Apple privacy</a>.</p>
<h2>Deleting your account</h2>
<p>Your account stays until you delete it. You can do that in the settings under “Hesabın” (Your account) or on the <a href="../delete-account/">account deletion page</a>. Your progress on the server and its daily copies are deleted at once and cannot be restored. The game on your device stays.</p>
<h2>Your rights</h2>
<p>You can ask what we keep about you, have it corrected or deleted, and object to its use. If our answer is not enough, you can turn to the data protection authority of your country.</p>` : '<p>None of this is sent to us or to anyone else. We cannot see it.</p>'}
<h2>What we do not collect</h2>
<p>${h ? 'The game uses no tracking and no analytics. It uses cookies only for signing in: one that recognises this device is set when you sign in and removed when you sign out.' : 'The game uses no cookies, no tracking and no analytics.'} It does not ask for your location, contacts, photos, camera or microphone.</p>
<h2>The web server</h2>
<p>As on any website, your browser sends its IP address and browser type to the server that hosts the page. The hosting company may keep these in short-term logs for security. We do not use them to identify players or for advertising.</p>
<h2>Ads and purchases</h2>
<p>This version has no ad network and no payments, and no money is taken. Items marked “Yakında” (coming soon) in the shop are not on sale yet. If this changes, this page will be updated first.</p>
<h2>Duel codes</h2>
<p>A code you send to a friend contains the map, the character and the result of the round. It does not contain your name. It only reaches someone else if you send it.</p>
<h2>Children</h2>
<p>${h ? 'Players under 16 cannot open an account. They play the whole game without one, and their progress does not reach us.' : 'The game asks no one for personal information, and that includes children.'} If you think a child has sent us information by email, write to us and we will delete it.</p>
<h2>Deleting your data</h2>
<p>“Baştan başla” (Start over) in the settings deletes your progress${h ? ', also in your account if you are signed in' : ''}. To delete everything, clear this site’s data in your browser settings. You can also ask us to delete emails you sent us.</p>
<h2>Contact</h2>
<p>{yayinci}For privacy questions or requests: {iletisim}</p>
<p class="not">Last updated: {tarih}</p>` },

  destek:{ dil:'tr', es:'support', renk:'lumen', resim:'lumen', baslik:'Destek', tanim:'Germ Gang için sık sorulanlar ve bize ulaşma yolu.', govde:`
<p class="kisa">Takıldığın yer aşağıda yoksa bize yaz. Telefonunun modelini, kullandığın tarayıcıyı ve ne olduğunu yazarsan daha hızlı buluruz.</p>
<p>{dugme}</p>
<h2>Oyun takılıyor ya da ısınıyor</h2>
<p>Ayarlar’da “Sade görüntü”yü aç. Hareketli süsler durur, oyun hafifler.</p>
<h2>Oyun açılmıyor</h2>
<p>Tarayıcını güncelle ve sayfayı yenile. Oyun, WebGL 2 destekleyen güncel bir tarayıcı ister: Chrome, Safari, Firefox ya da Edge.</p>
<h2>İlerlemem kayboldu</h2>
<p>İlerlemen, oynadığın tarayıcıda durur. Site verilerini silersen, gizli sekmede oynarsan ya da başka bir telefona geçersen gelmez.${h ? ' Daha önce hesabına girdiysen Ayarlar’daki “İlerlemeni koru” ile yeniden gir, ilerlemen geri gelir. Hesapsız' : ''} ${h ? 'silinen' : 'Silinen'} ilerlemeyi biz de geri getiremeyiz.</p>${h ? `
<h2>Hesabımı silmek istiyorum</h2>
<p>Ayarlar’daki “Hesabın” penceresinden ya da <a href="../hesap-sil/">hesap silme sayfasından</a> silebilirsin.</p>` : ''}
<h2>Bir harita açılmıyor</h2>
<p>Uyuyan haritaları rütben uyandırır. Haritayı seçince hangi rütbede açılacağı ve kaç kupa kaldığı yazar.</p>
<h2>Canım bitti</h2>
<p>Her 15 dakikada bir can yenilenir, oyun kapalıyken de. İlk üçe girersen ya da 3v3’te takımın kazanırsa harcadığın can geri gelir.</p>
<h2>Tuşlar elime uymuyor</h2>
<p>Ayarlar’daki “Tuşları yerleştir” ile yön kolunu, güç düğmesini ve haritayı istediğin yere taşı. “Kamera açısı” ile oyuna daha uzaktan da bakabilirsin.</p>
<h2>Ses gelmiyor</h2>
<p>Ayarlar’da “Ses”in açık olduğuna bak. Tarayıcılar sesi ilk dokunuşa kadar kapalı tutar. iPhone’da sessiz anahtarı da sesi keser.</p>
<h2>Bilgisayarda nasıl oynanır?</h2>
<p>Ok tuşları ya da WASD ile yürü. Boşluk gücünü kullanır, E sürüyü böler, 1, 2 ve 3 evrim seçer, M haritayı kapatır, P duraklatır.</p>
<h2>Satın alma ve reklam</h2>
<p>Bu sürümde para alınmaz. Mağazada “Yakında” yazanlar henüz satılmıyor.</p>` },

  support:{ dil:'en', es:'destek', renk:'lumen', resim:'lumen', baslik:'Support', tanim:'Common questions about Germ Gang and how to reach us.', govde:`
<p class="kisa">If your question is not answered below, write to us. Tell us your phone model, your browser and what happened, and we can find it faster.</p>
<p>{dugme}</p>
<p class="not">The game itself is in Turkish for now.</p>
<h2>The game stutters or the phone gets warm</h2>
<p>Turn on “Sade görüntü” (Simple graphics) in the settings. Moving decorations stop and the game gets lighter.</p>
<h2>The game does not open</h2>
<p>Update your browser and reload the page. The game needs a current browser with WebGL 2: Chrome, Safari, Firefox or Edge.</p>
<h2>My progress is gone</h2>
<p>Your progress is kept in the browser you play in. It does not come along if you clear the site’s data, play in a private tab or switch to another phone. ${h ? 'If you had signed in, sign in again under “İlerlemeni koru” (Keep your progress) in the settings and it comes back. We cannot restore progress that was deleted without an account.' : 'We cannot restore deleted progress either.'}</p>${h ? `
<h2>I want to delete my account</h2>
<p>You can do that in the settings under “Hesabın” (Your account) or on the <a href="../delete-account/">account deletion page</a>.</p>` : ''}
<h2>A map does not open</h2>
<p>Your rank wakes sleeping maps. Select a map to see which rank opens it and how many cups are left.</p>
<h2>I am out of lives</h2>
<p>One life comes back every 15 minutes, even when the game is closed. If you finish in the top three, or your team wins in 3v3, you get the life you spent back.</p>
<h2>The buttons do not suit my hand</h2>
<p>With “Tuşları yerleştir” (Place the buttons) in the settings you can move the thumb stick, the power button and the map. “Kamera açısı” (Camera angle) lets you look from further away.</p>
<h2>There is no sound</h2>
<p>Check that “Ses” (Sound) is on in the settings. Browsers keep sound off until your first tap. On an iPhone the silent switch mutes it too.</p>
<h2>How do I play on a computer?</h2>
<p>Move with the arrow keys or WASD. Space uses your power, E splits the swarm, 1, 2 and 3 choose an evolution, M closes the map, P pauses.</p>
<h2>Purchases and ads</h2>
<p>No money is taken in this version. Items marked “Yakında” (coming soon) are not on sale yet.</p>` },

  // the page the stores ask for: deleting the account without opening the game. hesap-sil.js fills #silme
  ...(h && { 'hesap-sil':{ dil:'tr', es:'delete-account', renk:'puf', resim:'puf', betik:'hesap-sil.js', baslik:'Hesabını sil', tanim:'Germ Gang hesabını ve orada saklanan ilerlemeni sil.', govde:`
<p class="kisa">Hesabını silince orada saklanan ilerlemen de silinir ve geri gelmez.</p>
<div id="silme" aria-live="polite"><noscript><p>Bu sayfa JavaScript ister. Açamıyorsan bize yaz: {iletisim}</p></noscript></div>
<h2>Neler silinir?</h2>
${dizi('Google ya da Apple hesabının numarasından üretilmiş kod', 'Hesabındaki ilerleme, oyuncu adın, resmin ve virüsün', 'Girdiğin bütün cihazların girişi', 'Bunların sunucudaki günlük kopyaları')}
<p>Hepsi hemen silinir. Apple ile girdiysen Apple’daki izin de kaldırılır.</p>
<h2>Neler kalır?</h2>
<p>Cihazındaki oyun kalır. Onu da silmek için Ayarlar’daki “Baştan başla”ya bas ya da tarayıcının ayarlarından bu sitenin verilerini temizle.</p>
<h2>Oyunun içinden silmek</h2>
<p>Ayarlar’ı aç, “Hesabın”a, sonra “Hesabı sil”e bas.</p>
<h2>Olmuyorsa</h2>
<p>Bize yaz: {iletisim}</p>` },

  'delete-account':{ dil:'en', es:'hesap-sil', renk:'puf', resim:'puf', betik:'hesap-sil.js', baslik:'Delete your account', tanim:'Delete your Germ Gang account and the progress kept in it.', govde:`
<p class="kisa">When you delete your account, the progress kept in it is deleted too and cannot be restored.</p>
<div id="silme" aria-live="polite"><noscript><p>This page needs JavaScript. If you cannot open it, write to us: {iletisim}</p></noscript></div>
<h2>What is deleted?</h2>
${dizi('The code made from the number of your Google or Apple account', 'The progress in your account, your player name, picture and germ', 'The sign-in on all your devices', 'The daily copies of these on the server')}
<p>Everything is deleted at once. If you signed in with Apple, the permission at Apple is withdrawn too.</p>
<h2>What stays?</h2>
<p>The game on your device stays. To delete that too, press “Baştan başla” (Start over) in the settings or clear this site’s data in your browser settings.</p>
<h2>Deleting from inside the game</h2>
<p>Open the settings, press “Hesabın” (Your account), then “Hesabı sil” (Delete account).</p>
<h2>If it does not work</h2>
<p>Write to us: {iletisim}</p>` } }),

  yok:{ dil:'tr', renk:'sipir', resim:'sipir', baslik:'Burada bir şey yok', tanim:'Aradığın sayfa bulunamadı.', govde:`
<p class="kisa">Aradığın sayfa taşınmış ya da hiç olmamış olabilir.</p>
<p><a class="yaz" href="{kok}">Oyuna dön</a></p>` }
});
module.exports = { sade:yap(false), hesapli:yap(true) };
