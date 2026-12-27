// Germ Gang: the words of the pages around the game. {yayinci} (a sentence, or nothing while the publisher is not named), {iletisim} and {tarih} are filled in by tools/site.js.
// What stands here has to be true of the game as it is. Before an ad network, a payment or a server is connected, these pages change first.
'use strict';
const dizi = (...l) => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`;
module.exports = {
  gizlilik:{ dil:'tr', es:'privacy', renk:'puf', resim:'puf', baslik:'Gizlilik', tanim:'Germ Gang hangi bilgileri saklar, nerede saklar ve nasıl silersin.', govde:`
<p class="kisa">Germ Gang senden hesap açmanı istemez ve kim olduğunu öğrenmeye çalışmaz. İlerlemen yalnızca kendi cihazında durur.</p>
<h2>Cihazında saklananlar</h2>
<p>Oyun, kaldığın yerden sürebilmek için tarayıcının yerel deposuna şunları yazar:</p>
${dizi('Karakterlerin, iksirin, maddelerin, kupaların, canların ve görevlerin', 'Yazdıysan oyuncu adın ve seçtiğin resim', 'Ses, kamera ve tuş yeri gibi ayarların')}
<p>Bunlar bize ya da başka birine gönderilmez. Biz de göremeyiz.</p>
<h2>Toplamadıklarımız</h2>
<p>Oyun çerez, izleme aracı ve istatistik kullanmaz. Konumunu, rehberini, fotoğraflarını, kameranı ya da mikrofonunu istemez.</p>
<h2>Sitenin sunucusu</h2>
<p>Sayfa açılırken tarayıcın, her sitede olduğu gibi, IP adresini ve tarayıcı türünü sitenin barındırıldığı sunucuya iletir. Barındırma şirketi bunları güvenlik için kısa süreli kayıtlarda tutabilir. Biz bu kayıtları oyuncuları tanımak ya da reklam için kullanmayız.</p>
<h2>Reklam ve satın alma</h2>
<p>Bu sürümde reklam ağı ve ödeme yoktur, para alınmaz. Mağazada “Yakında” yazanlar henüz satılmıyor. İleride eklenirse önce bu sayfa yenilenir.</p>
<h2>Düello kodları</h2>
<p>Arkadaşına gönderdiğin kodda harita, karakter ve turun sonucu vardır. Adın yoktur. Kodu yalnızca sen gönderirsen başkasına gider.</p>
<h2>Çocuklar</h2>
<p>Oyun kimseden kişisel bilgi istemez, çocuklardan da istemez. Bir çocuğun bize e-postayla bilgi gönderdiğini düşünüyorsan yaz, sileriz.</p>
<h2>Bilgilerini silmek</h2>
<p>Ayarlar’daki “Baştan başla” ilerlemeni siler. Her şeyi silmek için tarayıcının ayarlarından bu sitenin verilerini temizle. Bize yazdığın e-postaların silinmesini de isteyebilirsin.</p>
<h2>Bize ulaş</h2>
<p>{yayinci}Gizlilikle ilgili sorun ya da isteğin için: {iletisim}</p>
<p class="not">Son güncelleme: {tarih}</p>` },

  privacy:{ dil:'en', es:'gizlilik', renk:'puf', resim:'puf', baslik:'Privacy', tanim:'What Germ Gang stores, where it is stored and how to delete it.', govde:`
<p class="kisa">Germ Gang does not ask you to sign up and does not try to find out who you are. Your progress stays on your own device.</p>
<h2>What is stored on your device</h2>
<p>To let you continue where you left off, the game writes these to your browser’s local storage:</p>
${dizi('Your characters, elixir, substances, cups, lives and tasks', 'The player name you typed, if any, and the picture you chose', 'Settings such as sound, camera and button positions')}
<p>None of this is sent to us or to anyone else. We cannot see it.</p>
<h2>What we do not collect</h2>
<p>The game uses no cookies, no tracking and no analytics. It does not ask for your location, contacts, photos, camera or microphone.</p>
<h2>The web server</h2>
<p>As on any website, your browser sends its IP address and browser type to the server that hosts the page. The hosting company may keep these in short-term logs for security. We do not use them to identify players or for advertising.</p>
<h2>Ads and purchases</h2>
<p>This version has no ad network and no payments, and no money is taken. Items marked “Yakında” (coming soon) in the shop are not on sale yet. If this changes, this page will be updated first.</p>
<h2>Duel codes</h2>
<p>A code you send to a friend contains the map, the character and the result of the round. It does not contain your name. It only reaches someone else if you send it.</p>
<h2>Children</h2>
<p>The game asks no one for personal information, and that includes children. If you think a child has sent us information by email, write to us and we will delete it.</p>
<h2>Deleting your data</h2>
<p>“Baştan başla” (Start over) in the settings deletes your progress. To delete everything, clear this site’s data in your browser settings. You can also ask us to delete emails you sent us.</p>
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
<p>İlerlemen, oynadığın tarayıcıda durur. Site verilerini silersen, gizli sekmede oynarsan ya da başka bir telefona geçersen gelmez. Silinen ilerlemeyi biz de geri getiremeyiz.</p>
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
<p>Your progress is kept in the browser you play in. It does not come along if you clear the site’s data, play in a private tab or switch to another phone. We cannot restore deleted progress either.</p>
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

  yok:{ dil:'tr', renk:'sipir', resim:'sipir', baslik:'Burada bir şey yok', tanim:'Aradığın sayfa bulunamadı.', govde:`
<p class="kisa">Aradığın sayfa taşınmış ya da hiç olmamış olabilir.</p>
<p><a class="yaz" href="{kok}">Oyuna dön</a></p>` }
};
