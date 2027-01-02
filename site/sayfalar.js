// Germ Gang: the words of the pages around the game. {yayinci} (a sentence, or nothing while the publisher is not named), {iletisim} and {tarih} are filled in by tools/site.js.
// What stands here has to be true of the game as it is. Before an ad network, a payment or a server is connected, these pages change first.
// r: words that change once there are ads, first without, then with them. Both stand in the page, the second as a comment that no browser shows; site/sunucu/reklam.sh swaps them together with the ads themselves, never one without the other.
// There are two sets: sade for a site without accounts, hesapli (h) for a server on which players can sign in. site/kur.sh puts the second in place together with the sign-in itself, never one without the other. {ulke}: the country of that server.
'use strict';
const dizi = (...l) => `<ul>${l.map(x => `<li>${x}</li>`).join('')}</ul>`;
const r = (yok, var_) => `\n<!--reklamsiz-->\n${yok}\n<!--/reklamsiz-->\n<!--reklamli\n${var_}\n/reklamli-->\n`;
const yap = h => ({
  gizlilik:{ dil:'tr', es:'privacy', renk:'puf', resim:'puf', baslik:'Gizlilik', tanim:'Germ Gang hangi bilgileri saklar, nerede saklar ve nasıl silersin.', govde:`
<p class="kisa">${h ? 'Oynamak için hesap gerekmez, ilerlemen kendi cihazında durur. İstersen Google ya da Apple ile girersin, o zaman bir kopyası da hesabında saklanır.' : 'Germ Gang senden hesap açmanı istemez ve kim olduğunu öğrenmeye çalışmaz. İlerlemen yalnızca kendi cihazında durur.'}</p>
<h2>Cihazında saklananlar</h2>
<p>Oyun, kaldığın yerden sürebilmek için tarayıcının yerel deposuna şunları yazar:</p>
${dizi('Karakterlerin, iksirin, maddelerin, kupaların, canların ve görevlerin', 'Yazdıysan oyuncu adın ve seçtiğin resim', 'Ses, kamera ve tuş yeri gibi ayarların')}
${h ? `<p>Hesabına girmediysen ve canlı maç oynamıyorsan bunlar bize ya da başka birine gönderilmez.</p>
<h2>Hesabına girersen</h2>
<p>Giriş isteğe bağlıdır ve yalnızca 16 yaşını doldurmuş olanlara açılır. Girersen şunları Germ Gang’in kendi sunucusunda saklarız:</p>
${dizi('Google ya da Apple hesabının numarasından üretilmiş bir kod. Numaranın kendisini saklamayız', 'Oyundaki ilerlemen, yazdıysan oyuncu adın, seçtiğin resim ve virüs', 'Hesabını açtığın gün, son kaydın saati ve girdiğin cihazların son giriş günü', 'Aylık sıralamaya katıldıysan takma adın, bu ayki ve geçen ayki kupan', 'Arkadaş listeni açtıysan arkadaş kodun, arkadaşların, bekleyen isteklerin ve engellediklerin', 'Apple ile girdiysen, hesabını silerken Apple’daki izni de kaldırabilmek için Apple’ın verdiği bir anahtar. Şifreli durur')}
<p>Google’dan ya da Apple’dan adını, e-postanı ve fotoğrafını istemeyiz, saklamayız.</p>
<p>Bunları yalnızca ilerlemeni sana geri verebilmek ve katıldıysan sıralamadaki yerini göstermek için kullanırız. Satmayız, reklamda kullanmayız, sunucuyu barındıran şirketten başkasına vermeyiz. Sunucunun bulunduğu ülke: {ulke}.</p>
<p>Girişten önce doğum yılın sorulur. Yılı ne saklarız ne göndeririz; cihazında yalnızca hesap açıp açamayacağın yazar.</p>
<p>Giriş sayfaları Google’a ve Apple’a aittir, orada onların kuralları geçerlidir: <a href="https://policies.google.com/privacy?hl=tr">Google gizlilik</a>, <a href="https://www.apple.com/legal/privacy/tr/">Apple gizlilik</a>.</p>
<h2>Aylık sıralama</h2>
<p>Sıralamaya yalnızca sen istersen, hesabınla katılırsın. Katılınca takma adını, virüsünü, rengini ve bu ayki kupanı oyunu açan herkes görür. Takma adı oyun senin için üretir. Kendi yazdığın ad ve seçtiğin resim görünmez.</p>
<p>“Sıralamadan çık”a basınca takma adın ve sıralamadaki kupan sunucudan hemen silinir. Kupası oynayarak kazanılamayacak kadar hızlı artan bir hesabı sıralamadan çıkarabiliriz. Yanlış olduğunu düşünüyorsan bize yaz.</p>
<h2>Arkadaşlar</h2>
<p>Arkadaş listesi isteğe bağlıdır ve hesap ister. Kimse seni adınla arayamaz. İstek gönderen kişi ya arkadaş kodunu bilir ya da seninle aynı canlı maçta oynamıştır. Biriniz istek gönderince ikiniz de ötekinin oyuncu adını, virüsünü ve rengini görür. Kabul edilince buna kupa ve o an oyunda olup olmadığı eklenir. Kimin oyunda olduğu ve odaya çağrılar yalnızca sunucunun belleğinde durur, hiçbir yere yazılmaz.</p>
<p>Bir arkadaşı listenden çıkarabilir ya da engelleyebilirsin. Engellediğin kişi sana istek gönderemez, engellediğin ona söylenmez. Hesabını silince arkadaşlarının listesinden de çıkarsın.</p>
<h2>Hesabını silmek</h2>
<p>Hesabın sen silene kadar durur. Profilindeki “Hesabın” penceresinden ya da <a href="../hesap-sil/">hesap silme sayfasından</a> silersin. Silince sunucudaki ilerlemen ve günlük kopyaları hemen silinir, geri gelmez. Cihazındaki oyun kalır.</p>
<h2>Hakların</h2>
<p>Hakkında ne sakladığımızı sorabilir, düzeltilmesini ya da silinmesini isteyebilir, işlenmesine itiraz edebilirsin. Yanıtımız sana yetmezse ülkendeki veri koruma kurumuna başvurabilirsin; Türkiye’de bu, Kişisel Verileri Koruma Kurumu’dur.</p>` : '<p>Canlı maç oynamadıkça bunlar bize ya da başka birine gönderilmez. Biz de göremeyiz.</p>'}
<h2>Toplamadıklarımız</h2>
${r(`<p>${h ? 'Oyun izleme aracı ve istatistik kullanmaz. Çerezi yalnızca giriş için kullanır: hesabına girince bu cihazı tanıyan bir çerez konur, çıkınca silinir.' : 'Oyun çerez, izleme aracı ve istatistik kullanmaz.'} Konumunu, rehberini, fotoğraflarını, kameranı ya da mikrofonunu istemez.</p>`,
  `<p>${h ? 'Oyunun kendisi izleme aracı ve istatistik kullanmaz. Kendi çerezini yalnızca giriş için kullanır: hesabına girince bu cihazı tanıyan bir çerez konur, çıkınca silinir.' : 'Oyunun kendisi çerez, izleme aracı ve istatistik kullanmaz.'} Reklamları gösteren Google’ın koyabileceği çerezler aşağıda “Reklam” başlığında yazar. Konumunu, rehberini, fotoğraflarını, kameranı ya da mikrofonunu istemez.</p>`)}
<h2>Sitenin sunucusu</h2>
<p>Sayfa açılırken tarayıcın, her sitede olduğu gibi, IP adresini ve tarayıcı türünü sitenin barındırıldığı sunucuya iletir. Barındırma şirketi bunları güvenlik için kısa süreli kayıtlarda tutabilir. Biz bu kayıtları oyuncuları tanımak ya da reklam için kullanmayız.</p>
${r(`<h2>Reklam ve satın alma</h2>
<p>Sitedeki oyunda reklam ağı ve ödeme yoktur, para alınmaz. Mağazada “Yakında” yazanlar sitede satılmıyor. İleride eklenirse önce bu sayfa yenilenir.</p>`,
`<h2>Reklam</h2>
<p>Oyundaki reklamları Google gösterir. Ödül veren reklam yalnızca sen “Reklam izle” gibi bir düğmeye basınca açılır. Turların arasında da kısa bir reklam çıkabilir.</p>
<p>Bunun için oyun açılınca Google’ın reklam aracı yüklenir. Google o sırada IP adresini, tarayıcının ve cihazının türünü ve bu sitede olduğunu görür. Gösterilen reklamları saymak, aynı reklamı sık göstermemek ve sahte tıklamaları ayıklamak için tarayıcına çerez ya da benzeri bir kayıt koyabilir. Ayrıntısı Google’ın sayfasındadır: <a href="https://policies.google.com/technologies/partner-sites?hl=tr">Google iş ortağı sitelerde bilgiyi nasıl kullanır</a>.</p>
<p>Google’dan yalnızca çocuklara uygun ve kişiselleştirilmemiş reklam isteriz. Adını, hesabını ve ilerlemeni Google’ın reklamlarına göndermeyiz.</p>
<p>Avrupa Ekonomik Alanı’nda, Birleşik Krallık’ta ya da İsviçre’deysen reklamdan önce Google’ın izin penceresi çıkar.</p>
<h2>Satın alma</h2>
<p>Sitedeki oyunda ödeme yoktur, para alınmaz. Mağazada “Yakında” yazanlar sitede satılmıyor. İleride eklenirse önce bu sayfa yenilenir.</p>`)}
<h2>iPhone uygulamasındaki reklamlar</h2>
<p>Germ Gang’in iPhone uygulamasında reklamları Google AdMob ve Unity Ads gösterir. Her reklam için ikisi teklif verir, seçimi Google yapar. Ödül veren reklam orada da yalnızca sen bir düğmeye basınca açılır, turların arasında kısa bir reklam çıkabilir.</p>
<p>Uygulama açılınca ikisinin reklam aracı da çalışır. IP adresini, cihazının türünü ve ayarlarını, hangi uygulamada olduğunu ve reklamı izleyip izlemediğini ya da ona dokunup dokunmadığını görürler. IP adresinden yaklaşık olarak nerede olduğunu çıkarabilirler. Kendi araçlarının ne kadar hızlı çalıştığını ve çöküp çökmediğini de kaydederler. Bunları reklam seçmek, gösterimleri saymak, sahte tıklamaları ayıklamak ve araçlarını iyileştirmek için kullanırlar. Uygulama senden Apple’ın izleme iznini istemez, bu yüzden cihazının reklam kimliğini alamazlar.</p>
<p>İkisinden de yalnızca çocuklara uygun ve kişiselleştirilmemiş reklam isteriz. Adını, hesabını ve ilerlemeni onlara göndermeyiz. Kendi kuralları: <a href="https://policies.google.com/technologies/ads?hl=tr">Google</a>, <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unity</a>.</p>
<h2>iPhone uygulamasında satın alma</h2>
<p>Uygulamada iksir, sınırsız can, Premium, Sezon Kartı, Başlangıç paketi ve Reklamsız satın alınabilir. Oynamak için bir şey almak gerekmez. Ödemeyi Apple alır. Kart bilgini ve Apple hesabını görmeyiz. Bir çocuğun alımlarını Apple’ın Aile Paylaşımı ayarlarından onayına bağlayabilirsin.</p>
<p>Alımları doğrulamak ve geri yükleyebilmek için RevenueCat’in hizmetini kullanırız. Uygulama açılınca, bir şey almasan da, RevenueCat’e bağlanır. RevenueCat sana rastgele bir numara verir, IP adresini, cihazının türünü, sistem sürümünü ve bölgeni görür. Bir şey alınca buna ürünün adı, fiyatı, tarihi ve Apple’ın işlem numarası eklenir. Oyuncu adını, Germ Gang hesabını ve ilerlemeni RevenueCat’e göndermeyiz. Kendi kuralları: <a href="https://www.revenuecat.com/privacy">RevenueCat</a>.</p>
<p>Aldıkların ve işlem numaraları ilerlemende de yazar${h ? ', hesabına girdiysen hesabındaki kopyasında da' : ''}. RevenueCat’teki kaydının silinmesini istersen bize yaz.</p>
<h2>Canlı maç</h2>
<p>Gerçek oyuncularla oynamak isteğe bağlıdır ve hesap istemez. Bir canlı maça ya da odaya girince oyun, sen çıkana kadar Germ Gang’in kendi sunucusuna bağlanır ve şunları gönderir:</p>
${dizi('Profiline yazdığın oyuncu adı, yazmadıysan oyunun ürettiği bir takma ad', 'Virüsün, rengi ve taktığın desenler', 'Mod, harita, maçtaki hareketlerin ve evrim seçimlerin', ...(h ? ['Arkadaş listeni açtıysan arkadaş kodun. Aynı maçtakiler maçtan sonra sana istek gönderebilsin diye oyunlarına iletilir'] : []))}
<p>Aynı maçtaki oyuncular bunları görür, tanımadıkların da. Bu yüzden adına soyadını, telefonunu ya da adresini yazma. Kaba sözler, telefon numaraları ve site adresleri gösterilmez, yerine takma ad geçer. Yazışma ve sesli konuşma yoktur. Maç bilgileri yalnızca sunucunun belleğinde durur, sen çıkınca silinir ve hiçbir yere yazılmaz. IP adresini, bir yerden açılan bağlantı sayısını sınırlamak için bağlantı sürdükçe kullanırız.</p>
<h2>Düello kodları</h2>
<p>Arkadaşına gönderdiğin kodda harita, karakter ve turun sonucu vardır. Adın yoktur. Kodu yalnızca sen gönderirsen başkasına gider.</p>
<h2>Çocuklar</h2>
<p>${h ? '16 yaşını doldurmamış olanlara hesap açılmaz. Oyunu hesapsız oynarlar, ilerlemeleri bize gelmez, aylık sıralamada yer almazlar ve arkadaş listesi açamazlar.' : 'Oyun kimseden kişisel bilgi istemez, çocuklardan da istemez.'} Canlı maçta oyuncular birbirinin oyuncu adını görür ama birbirine yazamaz. Çocuğun gerçek adının görünmesini istemiyorsan profilinden değiştir ya da boş bırak, o zaman takma ad görünür. Bir çocuğun bize e-postayla bilgi gönderdiğini düşünüyorsan yaz, sileriz.</p>
<h2>Bilgilerini silmek</h2>
<p>Ayarlar’daki “Baştan başla” ilerlemeni siler${h ? ', girdiysen hesabındakini de' : ''}. Parayla aldıkların kalır. Her şeyi silmek için tarayıcının ayarlarından bu sitenin verilerini temizle. Bize yazdığın e-postaların silinmesini de isteyebilirsin.</p>
<h2>Bize ulaş</h2>
<p>{yayinci}Gizlilikle ilgili sorun ya da isteğin için: {iletisim}</p>
${r('<p class="not">Son güncelleme: {tarih}</p>', '<p class="not">Son güncelleme: {reklamTarih}</p>')}` },

  privacy:{ dil:'en', es:'gizlilik', renk:'puf', resim:'puf', baslik:'Privacy', tanim:'What Germ Gang stores, where it is stored and how to delete it.', govde:`
<p class="kisa">${h ? 'You can play without an account, and your progress stays on your own device. If you choose to sign in with Google or Apple, a copy is also kept in your account.' : 'Germ Gang does not ask you to sign up and does not try to find out who you are. Your progress stays on your own device.'}</p>
<h2>What is stored on your device</h2>
<p>To let you continue where you left off, the game writes these to your browser’s local storage:</p>
${dizi('Your characters, elixir, substances, cups, lives and tasks', 'The player name you typed, if any, and the picture you chose', 'Settings such as sound, camera and button positions')}
${h ? `<p>If you are not signed in and do not play live rounds, none of this is sent to us or to anyone else.</p>
<h2>If you sign in</h2>
<p>Signing in is optional and only open to players who are 16 or older. If you do, we keep the following on Germ Gang’s own server:</p>
${dizi('A code made from the number of your Google or Apple account. We do not keep the number itself', 'Your progress in the game, the player name you typed, if any, and the picture and germ you chose', 'The day you opened the account, the time of the last save and the day each signed-in device was last used', 'If you joined the monthly ranking, your nickname and your cups of this month and the last', 'If you opened your friends list, your friend code, your friends, open requests and the players you blocked', 'If you signed in with Apple, a key from Apple that lets us withdraw the permission at Apple when you delete the account. It is stored encrypted')}
<p>We do not ask Google or Apple for your name, email address or photo, and we do not keep them.</p>
<p>We use this only to give your progress back to you and, if you joined, to show your place in the ranking. We do not sell it, we do not use it for ads, and we share it with no one but the company that hosts the server. Country of the server: {ulke}.</p>
<p>Before you sign in, the game asks for your year of birth. The year is neither stored nor sent; your device only remembers whether you may open an account.</p>
<p>The sign-in pages belong to Google and Apple, and their own rules apply there: <a href="https://policies.google.com/privacy?hl=en">Google privacy</a>, <a href="https://www.apple.com/legal/privacy/">Apple privacy</a>.</p>
<h2>Monthly ranking</h2>
<p>You are in the ranking only if you choose to join with your account. Once you join, everyone who opens the game can see your nickname, your germ, its colour and your cups of this month. The game makes up the nickname for you. The name you typed and the picture you chose are not shown.</p>
<p>“Sıralamadan çık” (Leave the ranking) deletes your nickname and your cups in the ranking from the server at once. We may remove an account from the ranking if its cups grow faster than playing allows. If you think this is a mistake, write to us.</p>
<h2>Friends</h2>
<p>The friends list is optional and needs an account. Nobody can search for you by name. Whoever sends you a request either knows your friend code or has played in the same live round. Once a request is sent, both of you see the other’s player name, germ and colour. When it is accepted, you also see each other’s cups and whether the other is in the game right now. Who is in the game and calls into a room are kept only in the memory of the server and are not written down anywhere.</p>
<p>You can remove a friend or block a player. A blocked player cannot send you requests and is not told about it. When you delete your account, you also disappear from your friends’ lists.</p>
<h2>Deleting your account</h2>
<p>Your account stays until you delete it. You can do that in your profile under “Hesabın” (Your account) or on the <a href="../delete-account/">account deletion page</a>. Your progress on the server and its daily copies are deleted at once and cannot be restored. The game on your device stays.</p>
<h2>Your rights</h2>
<p>You can ask what we keep about you, have it corrected or deleted, and object to its use. If our answer is not enough, you can turn to the data protection authority of your country.</p>` : '<p>Unless you play live rounds, none of this is sent to us or to anyone else. We cannot see it.</p>'}
<h2>What we do not collect</h2>
${r(`<p>${h ? 'The game uses no tracking and no analytics. It uses cookies only for signing in: one that recognises this device is set when you sign in and removed when you sign out.' : 'The game uses no cookies, no tracking and no analytics.'} It does not ask for your location, contacts, photos, camera or microphone.</p>`,
  `<p>${h ? 'The game itself uses no tracking and no analytics. Its own cookie is only for signing in: one that recognises this device is set when you sign in and removed when you sign out.' : 'The game itself uses no cookies, no tracking and no analytics.'} The cookies that Google may set to show ads are described below under “Ads”. The game does not ask for your location, contacts, photos, camera or microphone.</p>`)}
<h2>The web server</h2>
<p>As on any website, your browser sends its IP address and browser type to the server that hosts the page. The hosting company may keep these in short-term logs for security. We do not use them to identify players or for advertising.</p>
${r(`<h2>Ads and purchases</h2>
<p>The game on this website has no ad network and no payments, and no money is taken. Items marked “Yakında” (coming soon) in the shop are not on sale here. If this changes, this page will be updated first.</p>`,
`<h2>Ads</h2>
<p>The ads in the game are shown by Google. An ad that gives a reward opens only when you press a button such as “Reklam izle” (Watch an ad). A short ad may also appear between rounds.</p>
<p>For this, Google’s ad script is loaded when the game opens. Google then sees your IP address, the type of your browser and device, and that you are on this site. It may store a cookie or a similar record in your browser to count the ads shown, to avoid repeating the same ad too often and to filter out fake clicks. Google explains the details here: <a href="https://policies.google.com/technologies/partner-sites?hl=en">How Google uses information from sites that use its services</a>.</p>
<p>We ask Google only for ads that are suitable for children and not personalised. We do not send your name, your account or your progress to Google’s ads.</p>
<p>If you are in the European Economic Area, the United Kingdom or Switzerland, Google asks for your consent before an ad is shown.</p>
<h2>Purchases</h2>
<p>The game on this website has no payments, and no money is taken. Items marked “Yakında” (coming soon) in the shop are not on sale here. If this changes, this page will be updated first.</p>`)}
<h2>Ads in the iPhone app</h2>
<p>In the iPhone app of Germ Gang, ads are shown by Google AdMob and Unity Ads. Both bid for each ad and Google picks the winner. There, too, an ad that gives a reward opens only when you press a button, and a short ad may appear between rounds.</p>
<p>The ad tools of both run when the app opens. They see your IP address, the type and settings of your device, which app you are in, and whether you watched or tapped an ad. From the IP address they can tell roughly where you are. They also record how fast their own tools run and whether they crash. They use this to choose ads, to count the ads shown, to filter out fake clicks and to improve their tools. The app does not ask for Apple’s tracking permission, so they cannot get the advertising identifier of your device.</p>
<p>We ask both only for ads that are suitable for children and not personalised. We do not send them your name, your account or your progress. Their own rules: <a href="https://policies.google.com/technologies/ads?hl=en">Google</a>, <a href="https://unity.com/legal/game-player-and-app-user-privacy-policy">Unity</a>.</p>
<h2>Purchases in the iPhone app</h2>
<p>In the app you can buy elixir, unlimited lives, Premium, the Season Card, the starter pack and the ad-free option. You never have to buy anything to play. Apple takes the payment. We do not see your card details or your Apple account. You can make a child’s purchases depend on your approval in Apple’s Family Sharing settings.</p>
<p>To verify purchases and to be able to restore them, we use the service of RevenueCat. The app connects to RevenueCat when it opens, even if you buy nothing. RevenueCat gives you a random number and sees your IP address, the type of your device, its system version and your region. When you buy something, the name of the product, its price, the date and Apple’s transaction number are added. We do not send your player name, your Germ Gang account or your progress to RevenueCat. Its own rules: <a href="https://www.revenuecat.com/privacy">RevenueCat</a>.</p>
<p>What you bought and the transaction numbers are also written in your progress${h ? ', and in the copy in your account if you are signed in' : ''}. If you want your record at RevenueCat to be deleted, write to us.</p>
<h2>Live rounds</h2>
<p>Playing with real players is optional and needs no account. When you enter a live round or a room, the game connects to Germ Gang’s own server until you leave, and sends:</p>
${dizi('The player name you typed in your profile, or a nickname made up by the game if you typed none', 'Your germ, its colour and the patterns it wears', 'Mode, map, your moves and the evolutions you choose', ...(h ? ['If you opened your friends list, your friend code. It is passed on to the games of the others in the round, so that they can send you a request afterwards'] : []))}
<p>The players in the same round can see these, including people you do not know, so leave your surname, telephone number and address out of your name. Rude words, telephone numbers and web addresses are not shown; a nickname takes their place. There is no chat and no voice. The round is kept only in the memory of the server, is gone when you leave and is not written down anywhere. We use your IP address while you are connected, to limit the number of connections from one place.</p>
<h2>Duel codes</h2>
<p>A code you send to a friend contains the map, the character and the result of the round. It does not contain your name. It only reaches someone else if you send it.</p>
<h2>Children</h2>
<p>${h ? 'Players under 16 cannot open an account. They play without one, their progress does not reach us, they are not in the monthly ranking and they have no friends list.' : 'The game asks no one for personal information, and that includes children.'} In live rounds players see each other’s player name but cannot write to each other. If you do not want a child’s real name to be seen, change it in the profile or leave it empty, and a made-up nickname is shown instead. If you think a child has sent us information by email, write to us and we will delete it.</p>
<h2>Deleting your data</h2>
<p>“Baştan başla” (Start over) in the settings deletes your progress${h ? ', also in your account if you are signed in' : ''}. What you paid for stays. To delete everything, clear this site’s data in your browser settings. You can also ask us to delete emails you sent us.</p>
<h2>Contact</h2>
<p>{yayinci}For privacy questions or requests: {iletisim}</p>
${r('<p class="not">Last updated: {tarih}</p>', '<p class="not">Last updated: {reklamTarih}</p>')}` },

  destek:{ dil:'tr', es:'support', renk:'lumen', resim:'lumen', baslik:'Destek', tanim:'Germ Gang için sık sorulanlar ve bize ulaşma yolu.', govde:`
<p class="kisa">Takıldığın yer aşağıda yoksa bize yaz. Telefonunun modelini, kullandığın tarayıcıyı ve ne olduğunu yazarsan daha hızlı buluruz.</p>
<p>{dugme}</p>
<h2>Oyun takılıyor ya da ısınıyor</h2>
<p>Ayarlar’da “Sade görüntü”yü aç. Hareketli süsler durur, oyun hafifler.</p>
<h2>Oyun açılmıyor</h2>
<p>Tarayıcını güncelle ve sayfayı yenile. Oyun, WebGL 2 destekleyen güncel bir tarayıcı ister: Chrome, Safari, Firefox ya da Edge.</p>
<h2>İlerlemem kayboldu</h2>
<p>İlerlemen, oynadığın tarayıcıda durur. Site verilerini silersen, gizli sekmede oynarsan ya da başka bir telefona geçersen gelmez.${h ? ' Daha önce hesabına girdiysen profilindeki “Giriş yap” ile yeniden gir, ilerlemen geri gelir. Hesapsız' : ''} ${h ? 'silinen' : 'Silinen'} ilerlemeyi biz de geri getiremeyiz.</p>${h ? `
<h2>Hesabımı silmek istiyorum</h2>
<p>Profilindeki “Hesabın” penceresinden ya da <a href="../hesap-sil/">hesap silme sayfasından</a> silebilirsin.</p>` : ''}
<h2>Bir harita açılmıyor</h2>
<p>Uyuyan haritaları rütben uyandırır. Haritayı seçince hangi rütbede açılacağı ve kaç kupa kaldığı yazar.</p>
<h2>Canım bitti</h2>
<p>Her 15 dakikada bir can yenilenir, oyun kapalıyken de. İlk üçe girersen ya da 3v3’te takımın kazanırsa harcadığın can geri gelir.</p>
<h2>Canlı maça giremiyorum</h2>
<p>Canlı maç internet ister. Bağlantın kısa süre koparsa yerin korunur, o sırada virüsünü bilgisayar yönetir. “Sayfayı yenile” yazıyorsa oyun yenilenmiştir, yenileyip yeniden dene. Oda kodu, odadaki son oyuncu çıkınca bir süre sonra kapanır.</p>
<h2>Canlı maçta kimse yok</h2>
<p>Yaklaşık 15 saniye içinde başka oyuncu gelmezse boş yerleri bilgisayar doldurur ve maç başlar. İlk 90 saniyede gelen olursa maça katılır, bir bilgisayarın yerine geçer. Süren bir maça sen katılırsan canın gitmez, kupan düşmez. Arkadaşlarınla oynamak için bir oda kurup kodunu gönder.</p>${h ? `
<h2>Nasıl arkadaş eklerim?</h2>
<p>Hesabına gir, profilinden ya da “Çevrimiçi” sekmesinden “Arkadaşların”ı aç ve “Arkadaş ekle”ye bas. Kodunu gönder ya da arkadaşının kodunu yaz. Canlı maçtan sonra birlikte oynadıklarını da ekleyebilirsin. Karşındaki kabul edince listende görünür, bir oda kurunca onu tek dokunuşla çağırırsın.</p>
<h2>Biri beni rahatsız ediyor</h2>
<p>İsteğini reddet. Arkadaşınsa listende adına dokunup “Engelle”ye bas, bir daha istek gönderemez. Uygunsuz bir ad gördüysen bize yaz.</p>
<h2>Aylık sıralamada görünmüyorum</h2>
<p>Sıralama sekmesinde “Oyuncular”ı aç ve “Sıralamaya katıl”a bas. Katıldıktan sonra kupa kazandığın ilk turla yerin belli olur. Sıralama her ayın ilk gece yarısı yeniden başlar.</p>` : ''}
<h2>Tuşlar elime uymuyor</h2>
<p>Ayarlar’daki “Tuşları yerleştir” ile yön kolunu, güç düğmesini ve haritayı istediğin yere taşı. “Kamera açısı” ile oyuna daha uzaktan da bakabilirsin.</p>
<h2>Ses gelmiyor</h2>
<p>Ayarlar’da “Ses”in açık olduğuna bak. Tarayıcılar sesi ilk dokunuşa kadar kapalı tutar. iPhone’da sessiz anahtarı da sesi keser.</p>
<h2>Bilgisayarda nasıl oynanır?</h2>
<p>Ok tuşları ya da WASD ile yürü. Boşluk gücünü kullanır, E sürüyü böler, 1, 2 ve 3 evrim seçer, M haritayı kapatır, P duraklatır.</p>
${r('', `<h2>Reklam gelmiyor</h2>
<p>Google’da her an gösterilecek reklam olmayabilir, biraz sonra yeniden dene. Reklam engelleyici kullanıyorsan reklam ve ödülü gelmez. Uygunsuz bir reklam görürsen bize yaz.</p>`)}<h2>Satın alma ve reklam</h2>
<p>Sitedeki oyunda para alınmaz. Mağazada “Yakında” yazanlar sitede satılmıyor.</p>
<p>iPhone uygulamasında ödemeyi Apple alır. Telefon değiştirdiysen ya da aldığın görünmüyorsa Ayarlar’daki “Satın alımları geri yükle”ye bas: Reklamsız, Başlangıç paketi, süren Premium ve sınırsız can ile bu ayın Sezon Kartı geri gelir. Harcadığın iksir geri gelmez.</p>
<p>Paranı geri istemek için Apple’ın <a href="https://reportaproblem.apple.com">sorun bildirme sayfasını</a> kullan. İadeye Apple karar verir.</p>` },

  support:{ dil:'en', es:'destek', renk:'lumen', resim:'lumen', baslik:'Support', tanim:'Common questions about Germ Gang and how to reach us.', govde:`
<p class="kisa">If your question is not answered below, write to us. Tell us your phone model, your browser and what happened, and we can find it faster.</p>
<p>{dugme}</p>
<p class="not">The game itself is in Turkish for now.</p>
<h2>The game stutters or the phone gets warm</h2>
<p>Turn on “Sade görüntü” (Simple graphics) in the settings. Moving decorations stop and the game gets lighter.</p>
<h2>The game does not open</h2>
<p>Update your browser and reload the page. The game needs a current browser with WebGL 2: Chrome, Safari, Firefox or Edge.</p>
<h2>My progress is gone</h2>
<p>Your progress is kept in the browser you play in. It does not come along if you clear the site’s data, play in a private tab or switch to another phone. ${h ? 'If you had signed in, sign in again with “Giriş yap” (Sign in) in your profile and it comes back. We cannot restore progress that was deleted without an account.' : 'We cannot restore deleted progress either.'}</p>${h ? `
<h2>I want to delete my account</h2>
<p>You can do that in your profile under “Hesabın” (Your account) or on the <a href="../delete-account/">account deletion page</a>.</p>` : ''}
<h2>A map does not open</h2>
<p>Your rank wakes sleeping maps. Select a map to see which rank opens it and how many cups are left.</p>
<h2>I am out of lives</h2>
<p>One life comes back every 15 minutes, even when the game is closed. If you finish in the top three, or your team wins in 3v3, you get the life you spent back.</p>
<h2>I cannot join a live round</h2>
<p>Live rounds need the internet. If your connection drops for a moment, your place is kept and the computer plays your germ meanwhile. If the game asks you to reload the page, it has been updated: reload and try again. The code of a room closes some time after the last player has left.</p>
<h2>Nobody is in the live round</h2>
<p>If no other player comes within about 15 seconds, the computer takes the empty places and the round starts. Whoever comes in the first 90 seconds joins it and takes over from the computer. If you are the one who joins a running round, it costs no life and no cups. To play with friends, open a room and send its code.</p>${h ? `
<h2>How do I add a friend?</h2>
<p>Sign in, open “Arkadaşların” (Your friends) in your profile or in the “Çevrimiçi” (Online) tab and press “Arkadaş ekle” (Add a friend). Send your code or type your friend’s code. After a live round you can also add the people you played with. Once they accept, they are in your list, and you can call them into your room with one tap.</p>
<h2>Someone is bothering me</h2>
<p>Turn down the request. If you are already friends, tap the name in your list and press “Engelle” (Block); no further requests can be sent to you. If you see an offensive name, write to us.</p>
<h2>I am not in the monthly ranking</h2>
<p>Open “Oyuncular” (Players) in the “Sıralama” (Ranking) tab and press “Sıralamaya katıl” (Join the ranking). Your place appears after the first round in which you win cups. The ranking starts again at midnight on the first of each month, Turkish time.</p>` : ''}
<h2>The buttons do not suit my hand</h2>
<p>With “Tuşları yerleştir” (Place the buttons) in the settings you can move the thumb stick, the power button and the map. “Kamera açısı” (Camera angle) lets you look from further away.</p>
<h2>There is no sound</h2>
<p>Check that “Ses” (Sound) is on in the settings. Browsers keep sound off until your first tap. On an iPhone the silent switch mutes it too.</p>
<h2>How do I play on a computer?</h2>
<p>Move with the arrow keys or WASD. Space uses your power, E splits the swarm, 1, 2 and 3 choose an evolution, M closes the map, P pauses.</p>
${r('', `<h2>No ad appears</h2>
<p>Google does not have an ad to show at every moment; try again a little later. With an ad blocker neither the ad nor its reward appears. If you see an ad that is not suitable, write to us.</p>`)}<h2>Purchases and ads</h2>
<p>No money is taken in the game on this website. Items marked “Yakında” (coming soon) are not on sale here.</p>
<p>In the iPhone app, Apple takes the payment. If you changed phones or something you bought is missing, press “Satın alımları geri yükle” (Restore purchases) in the settings: the ad-free option, the starter pack, Premium and unlimited lives that are still running, and this month’s Season Card come back. Elixir you have spent does not.</p>
<p>To ask for your money back, use Apple’s <a href="https://reportaproblem.apple.com">report a problem page</a>. Apple decides on refunds.</p>` },

  // the page the stores ask for: deleting the account without opening the game. hesap-sil.js fills #silme
  ...(h && { 'hesap-sil':{ dil:'tr', es:'delete-account', renk:'puf', resim:'puf', betik:'hesap-sil.js', baslik:'Hesabını sil', tanim:'Germ Gang hesabını ve orada saklanan ilerlemeni sil.', govde:`
<p class="kisa">Hesabını silince orada saklanan ilerlemen de silinir ve geri gelmez.</p>
<div id="silme" aria-live="polite"><noscript><p>Bu sayfa JavaScript ister. Açamıyorsan bize yaz: {iletisim}</p></noscript></div>
<h2>Neler silinir?</h2>
${dizi('Google ya da Apple hesabının numarasından üretilmiş kod', 'Hesabındaki ilerleme, oyuncu adın, resmin ve virüsün', 'Katıldıysan aylık sıralamadaki takma adın ve kupan', 'Arkadaş kodun ve listen. Arkadaşlarının listesinden de çıkarsın', 'Girdiğin bütün cihazların girişi', 'Bunların sunucudaki günlük kopyaları')}
<p>Hepsi hemen silinir. Apple ile girdiysen Apple’daki izin de kaldırılır.</p>
<h2>Neler kalır?</h2>
<p>Cihazındaki oyun kalır. Onu da silmek için Ayarlar’daki “Baştan başla”ya bas ya da tarayıcının ayarlarından bu sitenin verilerini temizle.</p>
<p>iPhone uygulamasında bir şey aldıysan Apple’daki ve RevenueCat’teki satın alma kaydı da kalır. RevenueCat’tekinin silinmesini istersen bize yaz.</p>
<h2>Oyunun içinden silmek</h2>
<p>Ana ekranda sol üstteki resmine, “Hesabın”a, sonra “Hesabı sil”e bas.</p>
<h2>Olmuyorsa</h2>
<p>Bize yaz: {iletisim}</p>` },

  'delete-account':{ dil:'en', es:'hesap-sil', renk:'puf', resim:'puf', betik:'hesap-sil.js', baslik:'Delete your account', tanim:'Delete your Germ Gang account and the progress kept in it.', govde:`
<p class="kisa">When you delete your account, the progress kept in it is deleted too and cannot be restored.</p>
<div id="silme" aria-live="polite"><noscript><p>This page needs JavaScript. If you cannot open it, write to us: {iletisim}</p></noscript></div>
<h2>What is deleted?</h2>
${dizi('The code made from the number of your Google or Apple account', 'The progress in your account, your player name, picture and germ', 'If you joined, your nickname and cups in the monthly ranking', 'Your friend code and your friends list. You also disappear from your friends’ lists', 'The sign-in on all your devices', 'The daily copies of these on the server')}
<p>Everything is deleted at once. If you signed in with Apple, the permission at Apple is withdrawn too.</p>
<h2>What stays?</h2>
<p>The game on your device stays. To delete that too, press “Baştan başla” (Start over) in the settings or clear this site’s data in your browser settings.</p>
<p>If you bought something in the iPhone app, the purchase records at Apple and RevenueCat stay as well. If you want the one at RevenueCat to be deleted, write to us.</p>
<h2>Deleting from inside the game</h2>
<p>Tap your picture at the top left of the first screen, press “Hesabın” (Your account), then “Hesabı sil” (Delete account).</p>
<h2>If it does not work</h2>
<p>Write to us: {iletisim}</p>` } }),

  yok:{ dil:'tr', renk:'sipir', resim:'sipir', baslik:'Burada bir şey yok', tanim:'Aradığın sayfa bulunamadı.', govde:`
<p class="kisa">Aradığın sayfa taşınmış ya da hiç olmamış olabilir.</p>
<p><a class="yaz" href="{kok}">Oyuna dön</a></p>` }
});
module.exports = { sade:yap(false), hesapli:yap(true) };
