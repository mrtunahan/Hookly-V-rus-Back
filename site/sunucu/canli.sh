# Canlı maç hizmetini (canli.js) kuran parçalar. site/kur.sh içinden, hizmet.sh'den sonra okunur, tek başına çalıştırılmaz.
# Yazdığı yerler: /opt/germ-gang/canli (hizmet ve oyunun kuralları), /etc/systemd/system/germ-gang-canli.service. Hizmet ayrı bir kullanıcıyla çalışır, hesaplara ulaşamaz ve diske bir şey yazmaz.
# Oyun canlı maçsız da eksiksiz çalışır. Bu yüzden buradaki bir aksilik siteyi durdurmaz: canlı maç oyunda görünmez, neden yazılır.
CANLI_YER=$OPT/canli; CANLI_BIRIM=/etc/systemd/system/germ-gang-canli.service; CANLI_KAPI=/run/germ-gang-canli/ws.sock
canli_hazir(){ local i; for i in $(seq 1 40); do curl -s -m 3 --unix-socket "$CANLI_KAPI" http://localhost/canli/durum 2>/dev/null | grep -q '"tamam":true' && return 0; sleep .25; done; return 1; }
canli_kapat(){ [ -f "$CANLI_BIRIM" ] || return 0; systemctl disable --quiet --now germ-gang-canli 2>/dev/null || true; }

# hizmeti kurar ya da yeniler. Yalnızca bir dosyası değiştiyse yeniden başlar, süren maçlar boş yere kesilmez. Yenisi açılmazsa 1 döner
canli_kur(){ local src="$1" oyun="$2" ad="$3" y="$CANLI_YER.yeni" f ayni=1; [ -d /run/systemd/system ] || { say "Canlı maç için systemd gerekiyor."; return 1; }
  ( node_kur ) || return 1; rm -rf "$y"; mkdir -p "$y/oyun" || return 1; install -m 644 "$src/canli.js" "$y/canli.js" || return 1; for f in veri dunya tel; do install -m 644 "$oyun/$f.js" "$y/oyun/$f.js" || return 1; done
  cat > "$y/birim" <<U || return 1
# Germ Gang canlı maç hizmeti. site/kur.sh yazdı.
[Unit]
Description=Germ Gang canlı maç hizmeti
Wants=network-online.target
After=network-online.target

[Service]
DynamicUser=yes
User=germ-gang-canli
Environment="ADRES=https://$ad http://$ad capacitor://localhost"
ExecStart=$NODE --max-old-space-size=256 $CANLI_YER/canli.js
Restart=always
RestartSec=3
RuntimeDirectory=germ-gang-canli
RuntimeDirectoryMode=0755
InaccessiblePaths=-/var/lib/germ-gang -$GIZLI
UMask=0077
MemoryMax=512M
CPUWeight=50
LimitNOFILE=4096
NoNewPrivileges=yes
CapabilityBoundingSet=
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectControlGroups=yes
RestrictAddressFamilies=AF_UNIX
RestrictNamespaces=yes
LockPersonality=yes

[Install]
WantedBy=multi-user.target
U
  chmod -R go=rX "$y"; for f in canli.js birim oyun/veri.js oyun/dunya.js oyun/tel.js; do cmp -s "$y/$f" "$CANLI_YER/$f" || ayni=; done; cmp -s "$y/birim" "$CANLI_BIRIM" || ayni=
  if [ -n "$ayni" ] && systemctl is-active --quiet germ-gang-canli && canli_hazir; then rm -rf "$y"; systemctl enable --quiet germ-gang-canli; say "Canlı maç hizmeti güncel."; return 0; fi
  rm -rf "$CANLI_YER"; mv "$y" "$CANLI_YER" || return 1; install -m 644 "$CANLI_YER/birim" "$CANLI_BIRIM" || return 1; systemctl daemon-reload; systemctl enable --quiet germ-gang-canli; systemctl restart germ-gang-canli || true
  if canli_hazir; then say "Canlı maç hizmeti çalışıyor."; return 0; fi; journalctl -u germ-gang-canli -n 12 --no-pager 2>/dev/null || true; canli_kapat; return 1; }

# sitede canlı maç yok: sayfaya yazılan işaret geri alınır
canli_yok(){ sed -i 's|data-canli="1"|data-canli=""|' "$ROOT/index.html"; canli_kapat; say "UYARI: Canlı maç açılmadı (nedeni yukarıda). Sitenin geri kalanı açık, oyunda canlı maç görünmez. Bu çıktıyı Claude'a göster."; }
