# Kayıt hizmetini (sunucu.js) kuran parçalar. site/kur.sh ve site/hesap.sh içinden okunur, tek başına çalıştırılmaz.
# Yazdığı yerler: /opt/germ-gang (hizmet ve kendi Node'u), /etc/germ-gang-hesap.json (anahtarlar), /var/lib/germ-gang (hesaplar), /etc/systemd/system/germ-gang.service. Sunucudaki başka Node kurulumlarına dokunmaz.
OPT=/opt/germ-gang; NODE=$OPT/node/bin/node; GIZLI=/etc/germ-gang-hesap.json; BIRIM=/etc/systemd/system/germ-gang.service; KAPI=/run/germ-gang/api.sock; KISI=germ-gang
NODE_SURUM=v24.24.0; NODE_x64=dde10a3a9dc4b3a942ecd0aef322dd9ed3ad869eebe7988cfba8101efd6ea937; NODE_arm64=b6f6681e3560e4d61ffbcd6686e25640624276f4b6b28015647bbeee0fb9a5a8

node_kur(){ local m t s; [ "$("$NODE" --version 2>/dev/null || true)" != "$NODE_SURUM" ] || return 0
  case "$(uname -m)" in x86_64|amd64) m=x64 ;; aarch64|arm64) m=arm64 ;; *) stop "Bu işlemci için hazır Node yok: $(uname -m)" ;; esac; s="NODE_$m"; t="$(mktemp -d)"
  say "Node $NODE_SURUM indiriliyor."; curl -fsSL -m 600 -o "$t/node.tar.gz" "https://nodejs.org/dist/$NODE_SURUM/node-$NODE_SURUM-linux-$m.tar.gz" || { rm -rf "$t"; stop "Node indirilemedi (nodejs.org)."; }
  printf '%s  %s\n' "${!s}" "$t/node.tar.gz" | sha256sum -c --status || { rm -rf "$t"; stop "İnen Node dosyası beklenen dosya değil, kurmadım."; }
  mkdir -p "$OPT"; rm -rf "$OPT/node.yeni"; mkdir "$OPT/node.yeni"; tar -xzf "$t/node.tar.gz" -C "$OPT/node.yeni" --strip-components=1 --no-same-owner "node-$NODE_SURUM-linux-$m/bin/node" "node-$NODE_SURUM-linux-$m/LICENSE"; rm -rf "$t"; chmod -R go=rX "$OPT/node.yeni"; chmod 755 "$OPT"
  "$OPT/node.yeni/bin/node" --version >/dev/null 2>&1 || { rm -rf "$OPT/node.yeni"; stop "Node bu sistemde çalışmadı. Sistem çok eski olabilir (glibc 2.28 gerekir)."; }; rm -rf "$OPT/node"; mv "$OPT/node.yeni" "$OPT/node"; }

kisi_kur(){ id "$KISI" >/dev/null 2>&1 || useradd --system --user-group --no-create-home --home-dir /nonexistent --shell /usr/sbin/nologin "$KISI"; }
hazir(){ local i; for i in $(seq 1 40); do curl -s -m 3 --unix-socket "$KAPI" http://localhost/api/durum 2>/dev/null | grep -q '"tamam":true' && return 0; sleep .25; done; return 1; }

# hizmeti kurar ya da yeniler. Yenisi açılmazsa eskisine döner
hizmet_kur(){ local src="$1" eski=; [ -d /run/systemd/system ] || stop "Hizmet için systemd gerekiyor."; node_kur; kisi_kur; chown root:"$KISI" "$GIZLI"; chmod 640 "$GIZLI"; if [ -f "$OPT/sunucu.js" ]; then cp "$OPT/sunucu.js" "$OPT/sunucu.js.eski"; eski=1; fi; install -m 644 "$src/sunucu.js" "$OPT/sunucu.js"
  cat > "$BIRIM.yeni" <<U
# Germ Gang hesap hizmeti. site/kur.sh yazdı.
[Unit]
Description=Germ Gang hesap hizmeti
Wants=network-online.target
After=network-online.target

[Service]
User=$KISI
Group=$KISI
ExecStart=$NODE --max-old-space-size=256 $OPT/sunucu.js
Restart=always
RestartSec=3
StateDirectory=germ-gang
StateDirectoryMode=0700
RuntimeDirectory=germ-gang
RuntimeDirectoryMode=0755
UMask=0077
MemoryMax=512M
NoNewPrivileges=yes
CapabilityBoundingSet=
ProtectSystem=strict
ProtectHome=yes
PrivateTmp=yes
PrivateDevices=yes
ProtectKernelTunables=yes
ProtectKernelModules=yes
ProtectControlGroups=yes
RestrictAddressFamilies=AF_UNIX AF_INET AF_INET6
RestrictNamespaces=yes
LockPersonality=yes

[Install]
WantedBy=multi-user.target
U
  mv "$BIRIM.yeni" "$BIRIM"; systemctl daemon-reload; systemctl enable --quiet germ-gang; systemctl restart germ-gang || true; if hazir; then say "Hesap hizmeti çalışıyor."; return 0; fi
  journalctl -u germ-gang -n 12 --no-pager 2>/dev/null || true; if [ -n "$eski" ]; then mv "$OPT/sunucu.js.eski" "$OPT/sunucu.js"; systemctl restart germ-gang || true; if hazir; then stop "Yeni hizmet açılmadı (nedeni yukarıda), eskisine döndüm. Site eski hâliyle açık."; fi; fi; stop "Hesap hizmeti açılmadı (nedeni yukarıda). Site eski hâliyle açık, oyuncuların kayıtlarına dokunulmadı."; }

# web sunucusu bir yolu hizmetlerden birine geçirir. $1: hesap (/api/) ya da canli (/canli/), $2: hizmetin kapısı. Ayar dosyasına bir kez yazılır, dosyanın önceki hâli yanında kalır
kapi_ac(){ local ne="$1" k="$2" f="$CONF" once ek yol=api; [ "$ne" = hesap ] || yol=canli; [ "$WEB" = nginx ] || { [ -f "${CONF%.conf}-le-ssl.conf" ] && f="${CONF%.conf}-le-ssl.conf"; }; if grep -q "$k" "$f"; then return 0; fi; once="$f.hesaptan-once"; [ "$ne" = hesap ] || once="$f.canlidan-once"; cp "$f" "$once"
  if [ "$WEB" = nginx ]; then if [ "$ne" = hesap ]; then ek='        proxy_set_header Connection "";\n        client_max_body_size 256k;\n'; else ek='        proxy_set_header Upgrade $http_upgrade;\n        proxy_set_header Connection "upgrade";\n'; fi
    awk -v k="$k" -v y="$yol" -v ek="$ek" '!n && /^[ \t]*location \/ \{ try_files/ { n = 1; print "    location ^~ /" y "/ {\n        proxy_pass http://unix:" k ":;\n        proxy_http_version 1.1;\n" ek "        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n        proxy_read_timeout 60s;\n        access_log off;\n        add_header X-Robots-Tag noindex;\n    }" } { print }' "$once" > "$f"
  else a2enmod -q proxy proxy_http headers >/dev/null; ek=; [ "$ne" = hesap ] || ek=' upgrade=websocket'; awk -v k="$k" -v y="$yol" -v ek="$ek" '{ print } !n && /^[ \t]*DocumentRoot/ { n = 1; print "    ProxyPass \"/" y "/\" \"unix:" k "|http://localhost/" y "/\"" ek "\n    <Location \"/" y "/\">\n        RequestHeader unset X-Real-IP\n    </Location>" }' "$once" > "$f"; fi
  if ! grep -q "$k" "$f"; then cp "$once" "$f"; stop "$f dosyasını tanıyamadım, dokunmadım. Bu dosyayı Claude'a göster."; fi; if ! test_ >/dev/null 2>&1; then test_ || true; cp "$once" "$f"; stop "Yeni ayar web sunucusuna uymadı, geri aldım. Site açık."; fi
  if [ "$WEB" = apache2 ]; then systemctl restart apache2 2>/dev/null || apache2ctl restart; else reload_; fi; say "$WEB /$yol/ isteklerini hizmete geçiriyor: $f"; }
