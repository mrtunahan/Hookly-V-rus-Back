# Google reklamlarını siteye yazan parçalar. site/kur.sh ve site/reklam.sh içinden okunur, tek başına çalıştırılmaz. Denetimi tests/reklam.test.js
# Ayar "pub-1234567890123456 durum" biçimindedir, kapalıyken 0'dır. Durumlar:
#   basvuru  yalnızca yayıncı numarası sitede durur (ads.txt ve ana sayfanın başlığı). Google'dan hiçbir şey yüklenmez, oyun eskisi gibidir
#   deneme   Google'ın deneme reklamları
#   acik     gerçek reklamlar
reklam_gecerli(){ [[ "$1" =~ ^(0|pub-[0-9]{10,20}\ (basvuru|deneme|acik))$ ]]; }
# klasördeki sayfaları ayara uydurur. Reklam ve onu anlatan gizlilik metni hep birlikte açılır; kullanılmayan metin sayfadan çıkar
reklam_yaz(){ local d="$1" pub="${2% *}" ne="${2#* }" f; reklam_gecerli "$2" || return 1; local metin='/^<!--reklamli$/,/^\/reklamli-->$/d; /^<!--\/\?reklamsiz-->$/d'
  if [ "$ne" = deneme ] || [ "$ne" = acik ]; then metin='/^<!--reklamsiz-->$/,/^<!--\/reklamsiz-->$/d; /^<!--reklamli$/d; /^\/reklamli-->$/d'; sed -i "s|data-reklam=\"\"|data-reklam=\"$pub $ne\"|" "$d/index.html"; fi
  while IFS= read -r f; do sed -i "$metin" "$f"; done < <(grep -rlE --include='*.html' '^<!--reklamli$' "$d"); [ "$2" != 0 ] || return 0
  sed -i "s|^<meta name=\"theme-color\"|<meta name=\"google-adsense-account\" content=\"ca-$pub\">\n&|" "$d/index.html"; printf 'google.com, %s, DIRECT, f08c47fec0942fa0\n' "$pub" > "$d/ads.txt"; }
