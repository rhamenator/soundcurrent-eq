<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="tr" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> (şu anda seçili)</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation> (ilk model; SS-CS5M2 değil)</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> (geri yüklenen seçim)</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [özel]</translation>
    </message>
    <message>
      <source> and </source>
      <translation> ve </translation>
    </message>
    <message>
      <source> · mono</source>
      <translation> · mono</translation>
    </message>
    <message>
      <source> · no USB microphone detected</source>
      <translation> · USB mikrofon algılanmadı</translation>
    </message>
    <message>
      <source> · stereo</source>
      <translation> · stereo</translation>
    </message>
    <message>
      <source>%1

Technical details:
%2</source>
      <translation>%1

Teknik ayrıntılar:
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
Dizin bulunamadı.
Lütfen doğru dizin adının verildiğini doğrulayın.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
Dosya bulunamadı.
Lütfen doğru dosya adının verildiğini doğrulayın.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
Uygulama açık kalır; ayarlarınız korunmuştur.</translation>
    </message>
    <message>
      <source>%1 %2%3 dB</source>
      <translation>%1 %2%3 dB</translation>
    </message>
    <message>
      <source>%1 / %2
%3
Import into your library?</source>
      <translation>%1 / %2
%3
Kitaplığınıza aktarılsın mı?</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz: ölçülen %2%3 dB; önerilen %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz: sinyal %2, arka plan %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz: ölçüm için çok düşük ses düzeyi</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 halihazırda var.
Değiştirmek istiyor musunuz?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 bağlantısı kesildi. </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>İşlem başarısız: %1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 zaten çalışıyor veya örnek kilidi kullanılamıyor</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 çalışıyor. SoundCurrent uygulamasını kullanmadan önce kapatın.</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>%1 kurulumu tamamlanmadı. %2 uygulaması yüklüdür. Yeniden denemek için Başlat menüsündeki %3 seçeneğini kullanın; nedeni kurulum ayrıntılarında görebilirsiniz.</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>%1 kurulumu tamamlanmadı. Başlat menüsündeki kısayolu kullanarak yeniden deneyin.</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>“%1” yazma korumalı.
Yine de silmek istiyor musunuz?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>Bir bileşen iki kez veya kendisinden çıkarılamaz.</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>Ölçülmüş zincir yanıtı gerekli; düzeltme filtreleri çıkarılamaz.</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>Ölçülmüş bileşen yanıtı gerekli; düzeltme filtreleri çıkarılamaz.</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>Kullanıcıya özel bir çalışma zamanı dizini gerekiyor</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>Durdur</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>Vurgu rengi</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>Akustik</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>Aktif / pasif / bilinmeyen</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>Kayıtlı kitaplığa bir JSON profili ekleyin.</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>Nokta ekle</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>EQ sonrasındaki çıkışı −60 ile +12 dB arasında ayarlayın. Daha yüksek kazanç kırpılmaya neden olabilir.</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>Bu frekans bandını doğal ses profiline göre ayarlayın</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>PipeWire için ayarlanabilir sistem geneli ekolayzır</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>Gelişmiş</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>Gelişmiş ses efekti kontrolleri</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>Havadarlık</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>Tüm markalar</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>Tüm ekipman</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>Tüm seriler</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>Tüm dosyalar (*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>Tüm üreticiler</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>Tüm hoparlör türleri</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>Tüm alt türler</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>Oynatma kaynağı olarak gerçek bir çıkışa izin ver</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>VB-CABLE'ı da kaldır (resmî kaldırıcısını kullanır; yeniden başlatma gerekir)</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>Kehribar</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>Amplifikatör ayrıntıları</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>Amplifikatör</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>Amplifikatör / alıcı</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>Amplifikatör modeli profili</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>Amplifikatör profili ayrıntıları</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>Amplifikatör profilleri; bilinen hoparlör yükü, giriş ve ton ayarlarıyla elektriksel ölçümler gerektirir. Ölçülmüş bir düzeltme dosyası aktarın; pazarlama özelliklerinden amplifikatör eğrileri türetilmez.</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>Genlik</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>Bir uygulama güncellemesi yüklendi. Yüklemek için uygulamadan çıkıp yeniden açın; bu pencereyi kapatmak eski sürümü çalışır durumda bırakır.</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>Analiz &amp;&amp; kalibrasyon</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>Analiz örnekleme hızı</translation>
    </message>
    <message>
      <source>Another SoundCurrent EQ sink is already running</source>
      <translation>Başka bir SoundCurrent EQ çıkışı zaten çalışıyor</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>Başka bir SoundCurrent uygulaması veya ses sürücüsü kurulumu çalışıyor. Bu uygulamayı açmadan önce onu kapatın.</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>Başka bir SoundCurrent ekolayzırı çalışıyor. Diğer uygulamayı açmadan önce EQ veya Studio'dan çıkın.</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>Başka bir SoundCurrent mikrofon filtresi çalışıyor</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>Başka bir ekolayzırın ses yolu mevcut: %1. SoundCurrent'ı kullanmadan önce ondan çıkın.</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>Görünüm</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>Uygulama güncellemesi</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>Uygulama güncellemeleri</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>Uygulandı</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>Uygula</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>Amplifikatör düzeltmesi uygulansın mı?</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>Değişiklikleri uygula</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>Yalnızca bu koşullar sisteminizle eşleşiyorsa uygulayın.</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>Profili uygula</translation>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>Önerilen EQ'yu uygula</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>“%1” silinecek, emin misiniz?</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>Ok tuşları seçili noktayı ayarlar; Delete onu kaldırır.</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>Ses köprüsü başlatılamadı</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>Ses arabelleği</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>Ses sürücüsü kurulumu</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>Ses sürücüsü kurulumu tamamlandı. SoundCurrent kullanmadan önce Windows’u yeniden başlatın.</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>Ses sürücüsü kurulumu tamamlanmadı: %1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>Ses hatası: %1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>Ses kurtarma yardımcısı</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>Ses yolu kurtarma yardımcısı başlatılamadı. SoundCurrent uygulamasını onarın veya yeniden yükleyin.</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>Ses kurulumu</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>Ses kurulumu tamamlanamadı</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>Ses kurulumu başarısız oldu. VB-CABLE yeni yüklendiyse Windows'u yeniden başlatıp tekrar deneyin.</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>Ses kurulum aracı eksik. SoundCurrent'ı onarın veya yeniden yükleyin.</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>Ses kurulumu çalışıyor. İşleme duraklatıldı; uygulama açık kalır.</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>Otomatik seviye payı %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>Otomatik</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>Otomatik (SoundCurrent Microphone)</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>Otomatik (bağlı cihazlara göre)</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>Otomatik (bağlı mikrofonlara göre)</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>Otomatik ses yönlendirmesi kullanılamıyor</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>Otomatik aralık</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>Bağlı mikrofonun sesini otomatik düzeltin; mikrofon EQ'sunu atlamak için tıklayın</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>Ortalama</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>Ortalamalı spektrum</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>Geri</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>Arka plan rengi</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>Denge</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>Denge konumu</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>Dengeli</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>%1 bandı kazancı</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>Bantlar</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>Kaydırıcıların yanındaki göstergeler tahmini EQ sonrası seviyeleri gösterir. Kırmızı tepe metni olası kırpılmaya karşı uyarır.</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>Bas artırma</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>Bas azaltma</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>Bas güçlendirme</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>Bas güçlendirme düşük frekanslara ağırlık katar; belirginlik yüksek frekanslara ayrıntı katar; stereo genişliği stereo görüntüyü genişletir; oda yankısı oda yansımaları ekler; sıkıştırma seviyeleri dengeler ve daha sessiz bölümleri bir tepe tavanının altında yükseltir. Bunlar çıkış seviyesini artırabilir.</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>Bas frekansı</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>Bas gitar</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>Siyah</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>Mavi</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>Raf tipi hoparlör</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>Kutulu tını</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>Marka</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>Marka, seri ve model zorunludur (her biri en fazla 120 karakter).</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>Parlak</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>Kahverengi</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>Kahverengi gürültü</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>Tüm ekipman profillerine göz at / düzenleyici</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>Bordo</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>Kablo paketi yakalama tamponunun kapasitesini aşıyor</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>Sanal kablonun kayıt uç noktası paylaşımlı modda 48 kHz stereo kayan noktalı sesi desteklemiyor</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>Kalibrasyon test sinyali</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>Kalibrasyon tonu seviyesi</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>Kalibrasyon grafik görünümleriyle çalışır. Akort cihazı dışında bir görünüm seçin.</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>İptal</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>Ortak SoundCurrent oturum kilidi alınamıyor.</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>Amplifikatör profili klasörü oluşturulamıyor.</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>Profil klasörü oluşturulamıyor.</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>Ortak SoundCurrent oturum kilidi oluşturulamıyor.</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>Kullanıcı ayarları dizini oluşturulamıyor</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Çalışan ekolayzırların denetimi tamamlanamıyor; SoundCurrent işlemeyi etkinleştirmeyecek.</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>Amplifikatör profilinin kaydı tamamlanamıyor.</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>Profil kitaplığının kaydı tamamlanamıyor.</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>Çalışan ekolayzırlar denetlenemiyor; SoundCurrent işlemeyi etkinleştirmeyecek.</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>Profil kitaplığı okunamıyor.</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>Profil okunamıyor veya dosya 1 MiB sınırını aşıyor.</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>Frekans yanıtı okunamıyor veya dosya 1 MiB sınırını aşıyor.</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>Amplifikatör profili kaydedilemiyor.</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>Profil kitaplığı kaydedilemiyor.</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>Profil kaydedilemiyor.</translation>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>Ölçüm başlatılamıyor: %1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>Kaydedilen bayt: %1, gürültü baytı: %2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>Referansı yakala</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>Viyolonsel</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>Orta</translation>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>Merkez hoparlör</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>Varsayılan ses uç noktasını değiştirme</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>Ayrıntılı görünüm kipine geç</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>Liste görünümü kipine geç</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>Değişiklikler hemen uygulanır. Koyu, SoundCurrent'ın özgün görünümüdür. Sistemi izle, sistem ayarınıza göre Koyu ve Açık arasında geçiş yapar ve açık olduğunda Yüksek karşıtlık kullanır. Her vurgu rengi her temayla kullanılabilir ve metnin okunur kalması için gerektiğinde ayarlanır.</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>Kanal</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>Kanallar</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>Güncellemeleri denetle</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>%1 Hz kontrol ediliyor</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>Yayımlanan güncellemeler denetleniyor…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>Yayımlanan sürümleri ve indirilen yükleyicileri denetler. Hiçbir güncelleme otomatik yüklenmez.</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>Seç</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>Yerleşik bir hazır ayara ait olmayan bir ad seçin.</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>Bir oynatma kaynağı seçin</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>Yalnızca bir ses kurulum işlemi seçin.</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>Güncelleme klasörü seç…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>Kromatik</translation>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>Sinema hoparlörü</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>Netlik</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>Klasik müzik</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>Temiz ses</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>Aktarılan ekipman düzeltmelerini temizle</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>Ekolayzırı açmak veya kapatmak için tıklayın</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>Kırpılma riski · tahmini tepe %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>Kapat</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>İletişim kutusunu kapatın; uygulanan düzeltme korunsun.</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>Sütun tipi seslendirme hoparlörü</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>Hoparlör/amplifikatör/mikrofon/oda birleşik yanıtı; tek bir ekipmanın bağımsız ölçümü değildir. %1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>Sıkıştırma</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>Kompresör atak süresi</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>Kompresör oranı</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>Kompresör bırakma süresi</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>Kompresör eşiği</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>Koşullar</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>Ölçümden önce bir çıkış ve mikrofon bağlayın.</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>Ses bağlantısını kurun</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>Sabit ışın genişlikli hoparlör</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>Kopyala</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>Düzeltme EQ'su</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>Düzeltme filtreleri:</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>Düzeltme profili (*.json)</translation>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>Özel test klasörü oluşturulamadı</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>Mikrofon yapılandırma klasörü oluşturulamadı</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>Hazır ayar klasörü oluşturulamadı.</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>Frekansı sürekli değişen düşük seviyeli test sinyali oluşturulamadı</translation>
    </message>
    <message>
      <source>Could not create temporary audio configuration</source>
      <translation>Geçici ses yapılandırması oluşturulamadı</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>Test tonu oluşturulamadı</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>%1 için yerel etkinleştirme soketi oluşturulamadı: %2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>Dizin silinemedi.</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>Hazır ayarın kaydı tamamlanamadı.</translation>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>Windows ses COM sistemi başlatılamadı</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>Test ses dosyası açılamadı</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>Düşük seviyeli test sesi çalınamadı</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>Test sesi seçili çıkış üzerinden çalınamadı</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>Çıkış ses düzeyi okunamadı</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>%1 çalıştırılamadı</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>Hazır ayar kaydedilemedi.</translation>
    </message>
    <message>
      <source>Could not start PipeWire filter</source>
      <translation>PipeWire filtresi başlatılamadı</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>Ses kurulumu başlatılamadı: %1. Uygulama açık kalır.</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>Mikrofon kaydı başlatılamadı</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>Mikrofon filtresi başlatılamadı</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>Çıkış ses düzeyi güvenlik koruması başlatılamadı</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>Çalma izleme başlatılamadı</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>Ölçüm başlatılamadı.</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>Başlangıç ayarları güncellenemedi.</translation>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>Frekansı sürekli değişen test sinyali yazılamadı</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>Mikrofon yapılandırması yazılamadı</translation>
    </message>
    <message>
      <source>Could not write temporary audio configuration</source>
      <translation>Geçici ses yapılandırması yazılamadı</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>Test tonu yazılamadı</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>Ses uç noktalarını sayma</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>Yeni bir klasör Oluştur</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>Yeni bir düzeltme profili oluşturun.</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>Mikrofon profili oluştur</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>Yeni Klasör Oluştur</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>Profil oluştur</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>Geçerli EQ korundu.</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>Özel</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>#RRGGBB biçiminde özel vurgu rengi</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>Özel arka plan</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>#RRGGBB biçiminde özel arka plan rengi</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>Özel renk</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>%1 için özel kopya</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>Kes</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Dance</source>
      <translation>Dans müziği</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>Koyu</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>Değiştirilme Tarihi</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>Derin bas</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>Sil</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>Bu kayıtlı özel profili silin.</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>Kot</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>Türetme üst verileri 32 KiB sınırını aşıyor.</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>Türetme üst verileri tahmini profil gerektirir.</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>Ayrıntılı Görünüm</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>Dizinler</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>Dizin:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>Mikrofon erişimini devre dışı bırak</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>Değişiklikleri at</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>Görüntü üst sınırı</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>Görüntü hassasiyeti</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>Bağış yap</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>Oraya bant eklemek için grafikteki boş bir yere çift tıklayın.</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>%1 güncellemesi indiriliyor…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>%1 güncellemesi indiriliyor… %%2</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>Yükleyiciyi bu uygulamanın GitHub sürümünden indirir, sürümün imzasını ve SHA-256 sağlama toplamlarını denetler ve yüklemeden önce sorar.</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>Eğri noktalarını sürükleyin veya seçili bandı aşağıda ayarlayın.</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>Düzeltmeyi şekillendirmek için noktaları sürükleyin. Nokta eklemek için çift tıklayın.</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>Test sesi oynatımını tamamlama</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>Çizilen düzeltmeler dinleme ayarlarıdır, ekipman ölçümü değildir.</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>Sürücü</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>Sürücü kurulumu başarısız oldu (kod %1). Windows güvenlik ayarları değiştirilmedi.</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Yinelenen Studio ses bağlantısı</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>Alacakaranlık</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>Düzenle / kopya kaydet</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>Bir kopyayı düzenleyin; özgün dosya değişmesin.</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>Efektler</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>Elektronik müzik</translation>
    </message>
    <message>
      <source>Enhancements</source>
      <translation>Ses efektleri</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>Ses iyileştirmeleri desteklenen aralıkların dışında</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>Ses aygıtlarını listeleme</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>Uç noktaları listeleme</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>Ekolayzır</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>Ekolayzır ve yapılandırma sayfaları</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>Ekolayzırlar arasında çakışma</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>Ekolayzır eğrisi. Frekans ve kazancı değiştirmek için bir nokta seçin veya sürükleyin.</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>Ekolayzır kapalı. Windows fiziksel çıkışı doğrudan seçti.</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>Ekolayzır kapalı. Ses normal çıkışını kullanıyor.</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>Ekolayzır hâlâ çalışıyor. Yeniden açmak veya çıkmak için sistem tepsisi simgesini kullanın.</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>Ekolayzır kapalı</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>Ekolayzır açık</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>Ekolayzır açık veya kapalı</translation>
    </message>
    <message>
      <source>Equalizer sink disappeared</source>
      <translation>Ekolayzır çıkışı kayboldu</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>Ekipman markası</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>Ekipman serisi</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>Ekipman türü hoparlör, mikrofon veya amplifikatör olmalıdır.</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>Ekipman profili (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>Ekipman profili düzenleyicisi</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>Ekipman profilleri (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>Marka, seri ve modele göre ekipman profilleri</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>Ekipman profilleri — marka / seri / model</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>Ekipman kaynağı eksik.</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>Ekipman alt türü</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>Ekipman türü</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>Espresso</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>Profil tahmin et</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>%1 bandı yakınındaki tahmini çıkış seviyesi</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>%1 yakınındaki tahmini çıkış: %2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>Tahmini çıkış tepesi ve kırpılma riski</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>Tahmini genel çıkış seviyesi</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>Tahmini genel çıkış tepesi: %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>Tahmini tepe %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>Tahmini tepe: EQ kapalı</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>Tahmini tepe: ses bekleniyor</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>Bu frekans yakınındaki tahmini EQ sonrası seviye</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>Çıkış kazancı ve denge dâhil tahmini EQ sonrası çıkış tepesi</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>Tahmini profil</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>Şema 4 tahmini profil durumu gerektirir.</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>Tahmini profiller türetme üst verileri gerektirir.</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>Tahmini profiller yöntem ve sınırlamalar gerektirir.</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>Tahmini yanıt desteklenen aralığı aşıyor.</translation>
    </message>
    <message>
      <source>Exit SoundCurrent EQ and restore normal audio</source>
      <translation>SoundCurrent EQ'dan çık ve normal sesi geri yükle</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>Genişletilmiş test dili</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>Genişletme / sıkıştırma</translation>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>JSON ekipman profili bekleniyor. Frekans yanıtı metnini yanıt aktarma düğmesiyle aktarın.</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>Her veri satırında Hz cinsinden frekans ve dB cinsinden göreli ölçülmüş yanıt bekleniyor.</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>Dışa aktar</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>JSON dışa aktar</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>Profili dışa aktar</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>Seçili profili bir JSON dosyasına aktarın.</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>FFT boyutu</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>FPS ayak sesleri</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>Seri</translation>
    </message>
    <message>
      <source>File</source>
      <translation>Dosya</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>Dosya adı:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>Dosyalar</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>Şu türde dosyalar:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>Filtre kalite faktörü Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>Filtre değerleri sayı olmalıdır.</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>Filtreler frekans, kazanç veya Q sınırlarını aşıyor.</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>Dizin Bul</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>Düz yanıt</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>Yer tipi hoparlör</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>Klasör</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>Sistemi izle</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>Orman</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>İleri</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>Kare: %1 · FFT: %2 ms · Çözünürlük: %3 · Pencere: %4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>Görüntüyü dondur</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>Frekans</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>Frekans Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>Frekans ölçeği</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>Ön L/R kanal efektleri (mono desteklenir); diğer kanallar kendi Studio efektlerini korur. Sıfır değerleri her efekti atlar.</translation>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>Kazanç</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>Kazanç dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>Oyun</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>Geri git</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>İleri git</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>Üst dizine git</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>Altın</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>Grafit</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>Gri</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>Yeşil</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>Izgara</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>Gitar</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>Kulaklık</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>Funda</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>Yardım</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>Gelişmiş kontrolleri gizle</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>Yüksek karşıtlık</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>Tiz shelving filtresi</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>Hip-Hop</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>Geçmiş süresi</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>Grafiğin üst kenarının altında kaç desibel gösterdiği. Gürültü tabanını görmek için artırın. Grafik üzerinde Ctrl+fare tekerleği de bunu değiştirir.</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>Oda, mikrofon, giysi ve yerleşimin bilinmeyen etkilerinin bu tahminde kaldığını anlıyorum.</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>Buz</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>Yoksay</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>İçe aktar</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>JSON içe aktar</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>Ekipman profillerini içe aktar, oluştur ve düzenle</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>Ekipman profilini içe aktar</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>Ölçülmüş amplifikatör düzeltmesini içe aktar</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>Ölçülmüş profili içe aktar</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>Profil içe aktarılsın mı?</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>Göreli ölçülmüş yanıtı içe aktar</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>Yanıt metnini içe aktar</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>%1 içe aktarıldı; SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>Duvara gömme hoparlör</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>Önizleme sürümlerini dâhil et</translation>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>Ses yakalamayı başlatmaya hazırlama</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>Mikrofon kaydını başlatmaya hazırlama</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>Hoparlör çıkışını başlatmaya hazırlama</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>Test sesi oynatımını başlatmaya hazırlama</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>Ses sürücüsü kurulumu üzerinden SoundCurrent Audio’yu yükleyin, ardından mikrofon yolunu etkinleştirmek için uygulamayı yeniden açın.</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>VB-CABLE eksikse yükle (yönetici onayı)</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>Yeni paketleri bu sürümün üzerine yükleyin — kaldırmanız gerekmez. Hazır ayarlar ve profiller korunur. Çalışmanızı kaydedin, uygulamadan çıkın (pencereyi kapatmak uygulamayı çalışır durumda bırakır), güncellemeyi yükleyip yeniden açın.</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>%1 uygulamasını yükleyin veya güncelleyin. Eski bir sürümü kaldırmanız gerekmez. Ayarlarınız, hazır ayarlarınız ve ekipman profilleriniz korunacaktır.</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>Paylaşılan SoundCurrent Audio sürücüsünü yükle veya güncelle</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>Güncellemeyi yükle</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>Yüklü sürüm: %1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>Çalgı</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>Arayüz dili</translation>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Geçersiz Studio kanal sayısı</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Geçersiz Studio kanal adı veya filtre listesi</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Studio profilinde geçersiz kanal sayısı</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Geçersiz Studio ses bağlantısı</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>Geçersiz analiz ayarları. FFT penceresi en fazla 250 ms olmalı ve frekanslar yakalanan ses bandı içinde kalmalıdır.</translation>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>Ses kurulumu isteyen işlem geçersiz.</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>Geçersiz kalibrasyon sesi</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>Geçersiz ses iyileştirme parametresi sayısı</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>Ses iyileştirme parametresinin veri türü geçersiz</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancements</source>
      <translation>Geçersiz ses iyileştirmeleri</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>Geçersiz ekolayzır ayarları</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>Geçersiz ekipman alt türü veya güç türü</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>Geçersiz tahmini ekipman türü.</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>Geçersiz tahmini profil durumu.</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>Geçersiz filtre türü</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>Geçersiz filtre.</translation>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>Geçersiz ölçülmüş amplifikatör profili. Model, HTTPS ölçüm kaynağı, koşullar ve sınırlar içinde 1–16 PK/LS/HS filtresi gerekir. README'deki profil biçimine bakın.</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>Geçersiz mikrofon ayarı</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>Geçersiz veya sıralanmamış ölçülmüş yanıt.</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>Geçersiz veya sıralanmamış yanıt verileri.</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>Geçersiz profil kitaplığı.</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>pactl yanıtı geçersiz</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>Geçersiz yanıt noktası.</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>Geçersiz kanal indeksleri veya miks katsayısı</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>Ses bağlantısında geçersiz sayısal değer</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>Geçersiz hoparlör düzeltme filtresi sayısı</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>Geçersiz hoparlör filtresi türü</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>Geçersiz hoparlör kimliği</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>Geçersiz hoparlör miks biçimi</translation>
    </message>
    <message>
      <source>Jazz</source>
      <translation>Caz</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>Geçerli EQ'yu koru</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>Önceki oynatma kaynağı korundu.</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>Bilinen bileşen yanıtları</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>Dil ve bölgesel ayarlar</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>Lavanta</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>Sol</translation>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>Sol sağ dengesi</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>Seviye göstergesi yenileme aralığı</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>Seviye yenileme</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>Kitaplık 16 MiB sınırını aşıyor.</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>Açık</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>Sınırlayıcı</translation>
    </message>
    <message>
      <source>Linear</source>
      <translation>Doğrusal</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>Ses uç noktalarının listesini alma</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>Yerlerin ve yer imlerinin listesi</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>Liste Görünümü</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>Dinleme hazır ayarı</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>Canlı</translation>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>Lo-Fi</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>Ön ayar yükle</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>EQ'yu kilitle</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>Ekolayzır ayarlarını kilitle</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>Logaritmik</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>Arama konumu:</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>Düşük ses düzeyi ton telafisi</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>Bas shelving filtresi</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>Telafi kazancı</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>Profilleri yönet</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>Mandolin</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>Üretici</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>En yüksek frekans</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>En fazla 32 amplifikatör profili sınırına ulaşıldı.</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>En fazla stereo genişliği</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>Ölç</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>Hoparlörlerinizin ve odanın sesi nasıl değiştirdiğini mikrofonla ölçün, ardından önerilen oynatma EQ düzeltmelerini önizleyin.</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>Hoparlör, oda ve mikrofon yanıtını ölç</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>Ölçülen zincir</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>Ölçülen dinleme konumu</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>Ölçülmüş model düzeltmesi dinleme EQ'nuza eklenir. Yine bas ekleyebilir veya herhangi bir bandı ayarlayabilirsiniz. Temkinli kazanç sınırları içerir; oda ve amplifikatör etkileri tüm sistemin ölçülmesini gerektirir.</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>Ölçülen yanıt</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>Ölçülen yanıt, sağlandığında. Dikey ölçek göreli dB cinsindendir.</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>Ölçülmüş yanıtlar en az iki oktav örtüşmelidir.</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>Ölçüm koşulları zorunludur.</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>Ölçüm koşulları: %1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>Ölçüm verileri eksikti.</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>Ölçüm başarısız oldu. Daha yüksek bir test seviyesi deneyin veya mikrofonu yaklaştırın.</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>Ölçüm başarısız: %1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>Ölçüm durduruldu.</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>Ölçüm: %1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>Metal</translation>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>Mikrofon kazancı</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>Mikrofon</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>%1 mikrofon ayarı</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>Mikrofon EQ'su kapalı.</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>Mikrofon erişimi devre dışı.</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>Mikrofon ses köprüsü başlatılamadı</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>Mikrofon kaydı oynatma sırasında durdu</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>Mikrofon kaydı test sırasında durdu</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>Mikrofon hatası: %1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>Mikrofon filtresi görünmedi</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>Mikrofon filtresi kayboldu</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>Mikrofon kazancı ayarı</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>Mikrofon giriş cihazı</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>Mikrofon kaydının işlenmesi durakladı</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>Mikrofon kaydı kırpılıyor. Mikrofon kazancını veya ek yükseltmeyi azaltıp ölçümü tekrarlayın.</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>Mikrofon yanıtı</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>Mikrofon ses yolu</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>Mikrofon başlatma zaman aşımına uğradı</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>Gece yarısı</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>En düşük frekans</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>Nane</translation>
    </message>
    <message>
      <source>Mix</source>
      <translation>Karışım</translation>
    </message>
    <message>
      <source>Model</source>
      <translation>Model</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>Mono</translation>
    </message>
    <message>
      <source>Moss</source>
      <translation>Yosun</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>Daha geniş ayarlama için sağa kaydırın.</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>Karşı kanalı azaltmak için L veya R yönüne kaydırın; orta konum ikisini de tam seviyede tutar</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>Filmler</translation>
    </message>
    <message>
      <source>Music mode</source>
      <translation>Müzik modu</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>Sesi kapat</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>Ekipmanım</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>Ad</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>Doğal ses EQ'su</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>Doğal ses EQ'su açık · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>Doğal ses mikrofon ekolayzırını aç veya kapat</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>Lacivert</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>Yeni Klasör</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>Yeni profil</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>Gece dinleme</translation>
    </message>
    <message>
      <source>No</source>
      <translation>Hayır</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>Ses yolu bulunamadı</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>Aktarılan ekipman düzeltmesi seçili değil.</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>Ölçülmüş amplifikatör düzeltmesi seçili değil. Pazarlama amaçlı frekans aralığı özellikleri bir düzeltme eğrisi türetmek için yeterli değildir.</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>Mikrofon bağlı değil.</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>Model düzeltmesi seçili değil. Dinleme EQ'nuz normal çalışır.</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>Daha yeni yayımlanmış sürüm bulunamadı. İndirilen yükleyiciler de denetlenir.</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>Kullanılabilir çıkış cihazı yok.</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>Çıkış cihazı bağlı değil.</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>Oynatma kaynağı seçilmediği için %1 kullanılıyor. Oynatma kaynağı bölümünden değiştirebilirsiniz.</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>Tümüne hayır</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>Yok — kendi EQ'mu kullan</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>Yeterli geniş bant referans verisi yok.</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>Nota ızgarası</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>Şimdi çalıyor: %1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>Sayı ve tarih biçimi</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>Ekolayzır bandı sayısı</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>Tamam</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>Okyanus</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>Oktav</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>Çok yönlü hoparlör</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>Açık · %1 üzerinden oynatılıyor</translation>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>Oturum açıldığında yalnızca bir SoundCurrent uygulaması başlar. Bu seçeneği etkinleştirmek diğer uygulamanın başlangıç ayarını değiştirir. Sistem tepsisi simgesi kullanılabiliyorsa arka planda başlar.</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>Aç</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>Kablo gecikmesi ve iç örnekleme hızı için VB-Audio denetim masasını açın. Ses çalışırken bunları değiştirmek oynatmayı kesintiye uğratabilir.</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>VB-CABLE denetim masasını aç</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>Ses akışını açma</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>Sanal kablonun yakalama akışını açma</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>Sanal kablonun kayıt uç noktasını açma</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>Uç noktayı açma</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>Uç noktanın ses düzeyi arayüzünü açma</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>Mikrofon okuma arayüzünü açma</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>Sürüm indirmelerini aç</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>Hoparlör uç noktasını açma</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>Hoparlör oynatma akışını açma</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>Test sesi yazma arayüzünü açma</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>Tahmini yanıtı ve düzeltmeyi düzenleyicide açın. Henüz hiçbir şey kaydedilmez veya uygulanmaz.</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>Güncelleme klasörünü aç</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>%1 kurulumu açılıyor...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>Turuncu</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>Dış mekan hoparlörü</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output device</source>
      <translation>Çıkış cihazı</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>Çıkış cihazı artık kullanılamıyor</translation>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>Çıkışta ses düzeyi kanalları yok</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>Çıkış, arabellek, görünüm, dil, başlangıç ve güncellemeler</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>Genel çıkış</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>Açık mavi</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>Açık yeşil</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>Palet</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>Panel hoparlör</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>Kâğıt</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>Üst Dizin</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>Yapıştır</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>Tepe tavanı</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>Tepe tutma</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>Tepe işaretleri</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>Çan filtresi</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>Fosfor</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>Piyano</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>Pembe</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>Pembe gürültü</translation>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>Düşük seviyeli test sesi çal ve önerilen oynatma EQ değişikliklerini önizle</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>Oynatma</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>Çalma monitörü</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>Oynatma kaynağı</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>Oynatma kaynağı aygıtı</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>20 Hz ile 25 kHz arasında logaritmik tarama çalınıyor</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>Yaklaşık %1 saniye boyunca kahverengi gürültü çalınıyor</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>Yaklaşık %1 saniye boyunca pembe gürültü çalınıyor</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>Düşük seviyeli test sesi çalınıyor. Rahatsız ediyorsa durdurun.</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>Yaklaşık %1 saniye boyunca beyaz gürültü çalınıyor</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>Mikrofon profili seçmek için mikrofonunuzu bağlayın</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>Erik</translation>
    </message>
    <message>
      <source>Podcast</source>
      <translation>Podcast</translation>
    </message>
    <message>
      <source>Pop</source>
      <translation>Pop</translation>
    </message>
    <message>
      <source>Portable PA speaker</source>
      <translation>Taşınabilir PA hoparlörü</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>Çıkış kazancı</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>Ekolayzır sonrası çıkış kazancı</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>Desibel cinsinden çıkış kazancı değeri</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>Belirginlik</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>Belirginlik frekansı</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>Hazır ayar adı:</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>Hazır ayarlar, EQ bantları, çıkış kazancı ve dengede değişiklikleri önle</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>Önizleme</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>Önizleme geçicidir. Düzenleyiciyi kapatmak önceki düzeltmeyi geri yükler.</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>Profil</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>Profil ayrıntıları</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>Profil 1 MiB sınırını aşıyor.</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>Profil kitaplığı 16 MiB sınırını aşıyor.</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>Profil meta verileri çok uzun.</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>Profil okunabilir ve 64 KiB'den küçük olmalıdır.</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>Profiller seçildikleri anda uygulanır.</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>Profiller 1–32 düzeltme filtresi gerektirir.</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>Yayımlanan ölçüm kaynakları: &lt;a href="https://www.spinorama.org/"&gt;Hoparlör ölçümleri / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton seri numarasına göre kalibrasyon&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP seri numarasına göre kalibrasyon&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann mikrofon grafikleri&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 yanıt grafiği&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifikatör ölçümleri&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>Yayımlanan profiller bir HTTPS ölçüm kaynağı gerektirir.</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>Yayımlanan sürümler denetlenemedi. Sürüm indirmelerini aç seçeneğini kullanın; indirilen yükleyiciler yerel olarak algılanmaya devam eder.</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>Yayımlanan yanıt ve düzenlenebilir düzeltme eğrileri</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>Yayımlanan %1 güncellemesi kullanılabilir. Sürüm indirmelerini açın, bu sürümün üzerine yükleyip yeniden açın.</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>Yayımlanan %1 güncellemesi kullanılabilir. İndirmek, doğrulamak ve yüklemek için Güncellemeyi yükle'yi kullanın.</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>Vurucu bas</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>Mor</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>Düşük seviyeli logaritmik frekans taraması</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>Çık</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>Kaldırmadan önce %1 uygulamasından çıkın.</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>Güncellemeden önce %1 uygulamasından çıkın. Pencereyi kapatmak uygulamanın çalışmasını durdurmaz. Kaldırma işlemi gerekmez.</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent EQ</source>
      <translation>SoundCurrent EQ'dan çık</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>Paylaşılan sürücüyü değiştirmeden önce çalışan tüm SoundCurrent uygulamalarından çıkın. Bir uygulama kaldırıldığında, diğer uygulama sürücüyü hâlâ kullanıyorsa sürücü korunur.</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>Sürücü kurulumundan önce çalışan tüm ekolayzerlerden çıkın. Son SoundCurrent uygulaması kaldırılırken, kaldırma programı VB-CABLE’ı kaldırma seçeneği sunar. Diğer yazılımlar da kabloya ihtiyaç duyabilir. Ek A/B kabloları pakete dahil değildir.</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>Uygulamadan çık</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>Paylaşılan ses sürücüsünü değiştirmeden önce çalışan SoundCurrent uygulamalarını kapatın ve ses kurtarmanın tamamlanmasını bekleyin.</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>VB-CABLE’ı değiştirmeden önce şunları kapatın: %1.</translation>
    </message>
    <message>
      <source>R</source>
      <translation>R</translation>
    </message>
    <message>
      <source>R&amp;B</source>
      <translation>R&amp;B</translation>
    </message>
    <message>
      <source>Read audio endpoint</source>
      <translation>Ses uç noktasını okuma</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>Ses uç noktası kimliğini okuma</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>Ses uç noktası adını okuma</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>Ses uç noktası özelliklerini okuma</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>Sanal kablonun sesini okuma</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>Sanal kablonun yakalama arayüzünü alma</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>Sanal kablonun paket boyutunu okuma</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>Varsayılan çıkış kimliğini okuma</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>Varsayılan çıkış uç noktasını okuma</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>Mikrofon karıştırma biçimini okuma</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>Mikrofon paket boyutunu okuma</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>Mikrofon örneklerini okuma</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>Sanal kablonun sonraki paket boyutunu okuma</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>Sonraki mikrofon paketini okuma</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>Çıkış tamponunun doluluk düzeyini okuma</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>Çıkış düzeyini okuma</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>Çıkışın sessize alınma durumunu okuma</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>Hoparlör düzeyini okuma</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>Hoparlör karıştırma biçimini okuma</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>Hoparlörün sessize alınma durumunu okuma</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>Hoparlör oynatma arayüzünü alma</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>Hoparlör ses düzeyini okuma</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>Tampondaki test sesi çerçevelerinin sayısını okuma</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>Sanal çıkışın karıştırma biçimini okuma</translation>
    </message>
    <message>
      <source>Recent places</source>
      <translation>Son Yerler</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>Kırmızı</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>Yinele</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>Geri alınan son ekolayzır değişikliğini yinele</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>Referans karşılaştırmaları ses kaynağını, odayı ve referans mikrofonunu içerir. Bunlar bağımsız veya sertifikalı bir mikrofon ölçümü değildir.</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>Cihazları yenile</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>Göreli ölçümler hoparlör, oda ve mikrofon yanıtını içerir. Önerilen değişiklikler ölçülen her frekansta 3 dB ile sınırlıdır.

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>Sanal kablonun ses paketini serbest bırakma</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>Mikrofon paketini serbest bırakma</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>Hoparlör tamponunu serbest bırakma</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>Test sesi oynatma tamponunu serbest bırakma</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>Güncellemeler kullanılabilir olduğunda veya yeniden başlatma gerektiğinde hatırlat</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>VB-CABLE kaldırılsın mı?</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>Noktayı kaldır</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>Paylaşılan VB-CABLE sürücüsü de kaldırılsın mı? Diğer kullanıcılar, kayıt uygulamaları veya sesli iletişim araçları buna ihtiyaç duyabilir. Resmî kaldırıcıyı açmak için onaylayın, ardından Remove Driver düğmesine tıklayın. Kabloyu koruyup yalnızca SoundCurrent’ı kaldırmak için reddedin.</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>Yeniden Adlandır</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>Eksik VB-CABLE kurulumunu onar</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>Sıfırla</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>Vurgu rengini sıfırla</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>Ses efektlerini sıfırla</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>Mikrofon tonunu sıfırla</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>Düz yanıta sıfırla</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>Yanıt verileri (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>Yanıt 4096 noktayı aşıyor.</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>Yanıt frekansları artmalı; değerler sonlu ve sınırlar içinde olmalıdır.</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>Yanıtta kullanılabilir ses aralığı yok.</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>Yanıt içe aktarma</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>Yanıt 2–4096 ölçülmüş nokta gerektirir.</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>VB-CABLE kullanmadan önce Windows’u yeniden başlatın. Ses kurulumu tamamlandı ancak sürücü ve ayarları sistemin yeniden başlatılmasını gerektiriyor.</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>Ekolayzırı veya VB-CABLE ayarlarını kullanmadan önce Windows'u yeniden başlatın. Ses sürücüsü değişiklikleri sistemin yeniden başlatılmasını gerektirir.</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>Seçilen dil ve biçimlerle şimdi yeniden başlat. Uygulama yeniden başlarken ses kısa bir süre kesilir.</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>Varsayılanları geri yükle</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>Geri aldığınız EQ ayarını geri yükle (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>Önceki EQ ayarını geri yükle (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>Yeniden dene</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>Yankı sönümlemesi</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>Yankı sönüm süresi</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>Tahmini profili incele</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>Sağ</translation>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>Sağdan sola test dili</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>Rock</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>Oda yankısı</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>Gül</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>Adaçayı</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>Kum</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>Kaydet</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>Tümünü kaydet</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>EQ hazır ayarını kaydet</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>Farklı Kaydet</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>Kopyayı kaydet</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>Görüntüyü kaydet</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>Değiştirilen profil kaydedilsin mi?</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>Hazır ayarı kaydet</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>Profili kaydet</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>Sistem yanıt profilini kaydet</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>Devam etmeden önce çalışmanızı kaydedin ve çalışan uygulamadan çıkın. Penceresini kapatmak uygulamanın arka planda çalışmasını durdurmaz.</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>“%1” hazır ayarı kaydedildi.</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>Kaydırma hızı</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>Marka, seri, model veya ölçüm koşullarını ara</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>Mikrofon EQ'su için ikinci sanal kablo</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>Tümünü seç</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>%1 bandını seç</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>Bir ile sekiz arasında bilinen bileşen yanıtı seçin.</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>Frekans, kazanç ve Q'yu düzenlemek için bu bandı seçin</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>Seçili ses cihazı kullanılamıyor</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>Seçili bant</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>Seçili bandın filtre Q'su</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>Seçili bandın frekansı</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>Seçili bandın kazancı</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>Seçili çıkış cihazı artık kullanılamıyor</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>Seçili çıkışın bağlantısı kesildi. Otomatik çıkışa geçildi.</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>Seçilen hoparlörlerin bağlantısı kesildi</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>Ayrı düşük seviyeli tonlar</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>Ekolayzır için hoparlör düzeyini en yükseğe ayarlama</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>Çıkış düzeyini ayarlama</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>Çıkışın sessize alınma durumunu ayarlama</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>%2 için %1 kurulumu.</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>Paylaşılan %1 sürücüsü kuruluyor...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>Ayarlar</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>Ayarlar &amp;&amp; kalibrasyon</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>Kurulum programı sürücüyü denetleyemedi. Uygulamadaki veya Başlat menüsündeki %1 ile yeniden deneyebilirsiniz.</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>Kurulum, VB-Audio’nun imzalı yükleme programını açar. Install Driver düğmesine tıklayın, ardından ekolayzeri veya VB-CABLE ayarlarını kullanmadan önce Windows’u yeniden başlatın.</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>Ortak EQ ve kanal EQ’su 96 filtreyi aşıyor; bazı kanal filtrelerini kaldırın</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>Paylaşılan ses sürücüsünün kaldırılması tamamlanmadı. Yeniden deneyebilmeniz için bu uygulama korundu. Çalışan tüm SoundCurrent uygulamalarından çıkın ve kaldırmayı yeniden deneyin.</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>Kısayol</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>Daha kısa aralıklar seviyeleri daha sık günceller ve daha fazla CPU kullanır; ses aktarımı gerçek hızı sınırlayabilir</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>EQ yanıt eğrisini göster</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>Her frekans seviyesinde azalan tepe tutma çizgisini göster</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>Gelişmiş kontrolleri göster</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>Akorları göster</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>Değiştirilme tarihini göster</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>Gizli dosyaları göster</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>Çalanı göster</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>Frekans seviyelerinde tepe işaretlerini göster</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>Sessiz notaları göster</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>Yalnızca kayıtlı özel profilleri gösterin.</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>Boyutu göster</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>Türü göster</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>Kenar Çubuğu</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>Boyut</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>Yakalama tamponunun boyutunu belirleme</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>Çıkış tamponunun boyutunu belirleme</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>Test sesi oynatma tamponunun boyutunu belirleme</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>Gökyüzü</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>Arduvaz</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>Küçük hoparlörler</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>Küçük arabellekler gecikmeyi azaltır ancak çıtırtıya neden olabilir. Otomatik, Linux varsayılanlarını korur ve Windows’ta 40 ms ister. Aygıtlar isteği uyarlayabilir. Uygula, etkin sesi kısa süreliğine yeniden başlatır.</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>Yumuşak tiz</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>Ses efektleri</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio zaten mevcut. Sürücü kurulumu etkin kalırsa kurulum programı bu uygulamayı kaydeder ve paylaşılan sürücüyü diğer SoundCurrent uygulaması için kullanılabilir tutar.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio hazır. Uygulamayı açıp hoparlörlerinizi veya kulaklığınızı seçin.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>SoundCurrent Audio yüklendiğinde kendi mikrofon ses yolunu sağlar. VB-CABLE ile eşzamanlı mikrofon ve hoparlör EQ'su, ayrıca yüklenmiş ikinci bir kablo (A veya B) gerektirir. Kayıt uygulamalarında bu kabloyu seçin. Otomatik seçim, kullanılabiliyorsa SoundCurrent ses yolunu tercih eder.</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio, oynatılan sesi uygulama üzerinden yönlendirir. Uygulama içinde fiziksel hoparlörlerinizi veya kulaklığınızı seçin. Donanım sürücüleri korunur.</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent, oynatmanızı yönlendirmek için sanal bir ses uç noktasına ihtiyaç duyar ve herhangi birini yüklemez. Üreticisinin web sitesinden sanal bir ses sürücüsü yükleyin, ardından Windows’u yeniden başlatın.</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>SoundCurrent tarama veya ton ölçümü; medyana göre; mikrofon EQ’su atlandı. Oynatma EQ’su dahil olabilir.</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>SoundCurrent virtual output requires 48 kHz stereo float audio</source>
      <translation>SoundCurrent sanal çıkışı 48 kHz stereo kayan noktalı ses gerektirir</translation>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>Ses çubuğu</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>Kaynak</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>Kaynak: %1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>Hoparlör</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>Hoparlör &amp;&amp; oda kalibrasyonu</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>Hoparlör ve oda denetimi</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>Hoparlör ve oda ölçümü</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>Hoparlör filtresi temkinli sınırların dışında</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>Hoparlör üreticisi</translation>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>Hoparlör modeli profili</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>Hoparlör profili ayrıntıları</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>Hoparlör profili kaynağı eksik</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>Hoparlör türü</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>Hoparlör/amfi model düzeltmesi</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>Spektrogram</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>Spektrum</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ: düzeltme kazancı %1, Q ise %2 ile sınırlıdır. %3 altındaki yükseltmeler atlanır. Dinleme ön ayarınız ayrıca eklenir.</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>Sanal kablodan ses yakalamayı başlatma</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>Mikrofon kaydını başlatma</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>Düşük seviyede başlayın. Yalnızca mikrofon tonları duyamıyorsa yükseltin.</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>Hoparlör çıkışını başlatma</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>Test sesi oynatımını başlatma</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>Oturum açınca başlat</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>Başlangıç</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>Çelik</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>Değeri azalt</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>Değeri artır</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>Stereo</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>Stereo genişliği</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>Taş</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>Ses sürücüsünü değiştirmeden önce mikrofon kalibrasyonunu durdurun.</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>Tonları durdur</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Studio profilinde geçersiz bir mantıksal alan var</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Studio profilinde geçersiz bir sayısal alan var</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>Bilinen ölçülmüş yanıtları zincir yanıtından çıkarın ve tahmini düzeltmeyi inceleyin.</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>Önerilen EQ uygulandı. Korumak için Hazır ayarı kaydet seçeneğini kullanın.</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>Oynatma EQ'sunda önerilen değişiklikler</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>Çevresel ses hoparlörü</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>Sistem vurgu rengi</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>Sistem yanıt profili düzenleyicisi açıldı. Kaydedilen profiller ekipman kitaplığında bulunur.</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>Sistem ses düzeyi</translation>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>TV diyalogları</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>Camgöbeği</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>Test seviyesi</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>Test seviyesi izin verilen aralığın dışında</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>Bu nokta mevcut bir banda çok yakın. Bunun yerine o bandı sürükleyin.</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>VB-CABLE paketi eksik. SoundCurrent kurulumunu onarın.</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>Ses işlemcisi beklenmedik şekilde durdu.</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>Ses hazırlık denetimi yardımcısı eksik. SoundCurrent kurulumunu onarın.</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>Özel kitaplık en fazla 256 profil tutar.</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>İndirilen yükleyici doğrulandıktan sonra değişti. Hiçbir şey yüklenmedi.</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>İndirilen yükleyici, sürümün yayımlanan sağlama toplamıyla eşleşmiyor ve silindi. Hiçbir şey yüklenmedi.</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>İndirilen yükleyicinin dijital imzası geçersiz ve silindi. Hiçbir şey yüklenmedi.</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>Sürücü yöneticisi imzalı değil. İmzalı bir SoundCurrent sürümü yükleyin.</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>Sürücü paketi eksik veya Windows imzasını doğrulayamıyor.</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>Ekolayzırda zaten en fazla bant var (%1).</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>Eksik VB-CABLE kurulumu kaldırıldı. Windows’u yeniden başlatın, %1 öğesini tekrar açın, Install Driver düğmesine tıklayın ve bir kez daha yeniden başlatın.</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>Yükleyici başlatılamadı. Güncelleme klasörünü açın ve çıktıktan sonra çalıştırın.</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>Ses yönlendirmesini koruyan kurulum yardımcısı eksik.</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>Paylaşılan sürücü yöneticisi eksik. Uygulama kurulumunu onarın.</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>Güncelleme, güncelleme klasörüne kaydedilemedi. Hiçbir şey yüklenmedi.</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>Yayımlanan sağlama toplamı eksik olduğu için güncelleme doğrulanamadı. Hiçbir şey yüklenmedi.</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>Güncellemenin indirilmesi tamamlanmadı. Hiçbir şey yüklenmedi.</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>Güncelleme yanıtı geçersizdi. Hiçbir yükleyici açılmadı.</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>Güncellemenin sürüm imzası eksik veya geçersiz. Hiçbir şey yüklenmedi.</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>Tema</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>Tema varsayılanı</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>Bu işlem ölçülmüş YANITI içe aktarır; önceden tersine çevrilmiş EQ kazançlarını değil. Ekipman türünü doğrulayın. Mutlak SPL içe aktarmadan önce normalleştirilmelidir.</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>Bu, sertifikalı bir ekipman ölçümü değil, tahmini artık yanıttır. Oda, mikrofon, giysi, yerleşim veya arayüzün bilinmeyen etkileri kalır. Yayımlanmış eğriler kurulumunuza uymayabilir. Derin iptalleri veya ölçülmemiş frekansları düzeltmeyin.</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>Bu profil değişti. Ayrılmadan önce özel bir kopya kaydedilsin mi?</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>Ekolayzır çıkışını beklerken zaman aşımı: %1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>Mikrofona çok az test sesi ulaştı. Mikrofonu yaklaştırın veya test seviyesini biraz yükseltin.</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Studio kanalında çok fazla filtre var</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Çok fazla Studio ses bağlantısı var</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>Turne tipi PA hoparlörü</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>Geçici ses işaretleri</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>Çeviri kapsamı: %2 iletinin %1 tanesi. Eksik çeviriler İngilizceyi kullanır. Dil paketleri doğrulanmamıştır ve ana dili konuşan kişilerin incelemesini bekler.</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>Tiz ayrıntısı</translation>
    </message>
    <message>
      <source>Tuner</source>
      <translation>Akort cihazı</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>Ekolayzırı kapat</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>Ekolayzırı aç</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>Ölçülen tepki verilerini bir düzeltme eğrisine dönüştürün.</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>Önizlemeden önce ekolayzırı veya mikrofon EQ’sunu açın.</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>Tür</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>Ukulele</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>Sınıflandırılmamış ekipman</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>Geri al</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>Son ekolayzır değişikliğini geri al</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>Kaldır</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>Bilinmiyor</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>EQ kilidini aç</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>Profilleri düzenlemeden önce kontrollerin kilidini açın ve ölçümü bitirin.</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>Ekolayzır için hoparlörün sesini açma</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>Desteklenmeyen Studio profil biçimi</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>Desteklenmeyen ekipman profili şeması (beklenen 2/3).</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>Desteklenmeyen ekipman profil şeması (2/3/4 bekleniyor).</translation>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>Desteklenmeyen filtre türü.</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>Desteklenmeyen mikrofon kanal düzeni</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>Desteklenmeyen kayıt biçimi</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>Desteklenmeyen hoparlör kanal düzeni veya örnekleme hızı</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>Desteklenmeyen hoparlör miks örnek biçimi</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>Desteklenmeyen hoparlör profili şeması</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>Güncelle</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>%1 güncellemesi indirildi ve doğrulandı: %2.</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>%1 güncellemesi indirildi: %2. Çıkın, mevcut uygulamanın üzerine yükleyip yeniden açın.</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>%1 güncellemesi SoundCurrent sürüm anahtarıyla imzalanmış ve yayımlanan sağlama toplamlarıyla eşleşiyor.

%2 kapanacak ve yükleyici açılacak. Şimdi yüklensin mi?</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>Güncelleme indirme klasörü</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>Sessiz bir oda kullanın. Hoparlör, oda ve mikrofon birlikte ölçülür; sonuçlar mikrofon yanıtını içerir.</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>Tüm zincirin içe aktarılmış ölçümünü kullanın. Yalnızca bu zincirdeki bileşenlerin ölçülmüş yanıtlarını seçin. Düzeltme filtreleri asla çıkarılmaz.</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>Sistem dilini kullan</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>Sistem yerel ayarını kullan</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>Seçili profili bu ekipman için kullanın.</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>Sanal ses sürücüsü olmadan kullanım: hiçbir şey bağlı olmayan, 48 kHz olarak ayarlanmış boş bir çıkış seçin. Bu çıkışa takılan her şey işlenmemiş sesi de çalar.</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>Kullanıcının içe aktardığı bağıl frekans yanıtı; kullanmadan önce mikrofon yönelimini / seri numarasını veya hoparlör ölçüm koşullarını belirtin.</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>Kullanıcının oluşturduğu profil</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE için bir sürücü kaydı var ancak kullanılabilir ses uç noktası yok. Kurulum onarım sunar: sürücüyü kaldırın, yeniden başlatın, sürücüyü yeniden yükleyin ve tekrar yeniden başlatın.</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE zaten yüklü. Yeni yüklendiyse veya güncellendiyse ekolayzırı veya VB-CABLE ayarlarını kullanmadan önce Windows’u yeniden başlatın. Aksi takdirde SoundCurrent içinde hoparlörlerinizi seçin.</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE zaten mevcut ve yeniden kullanılacak. SoundCurrent kapatıldığında veya %1 kullandığınızda normal çıkışınızı geri yükler.</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE yüklü değil. "%1" öğesini açın ve kablo ayarlarını açmadan önce Windows’u yeniden başlatın.</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE mevcut değil. İstendiyse Windows’u yeniden başlatın ve ses kurulumunu tekrar deneyin.</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE hâlâ mevcut. Kaldırma işlemi yeniden başlatma istediyse Windows’u yeniden başlatıp SoundCurrent’ı kaldırmayı tekrar deneyin; aksi takdirde resmî kurulumdaki Remove Driver işlemini tamamlayın.</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>VB-CABLE paketinin sağlama toplamı eşleşmiyor. Kurulumu onarın.</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>VB-CABLE’ın kaldırılması tamamlanmadı. Yeniden deneyebilmeniz için bu uygulama korundu.</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE, çalmayı uygulama üzerinden yönlendirir. Hoparlörleri SoundCurrent içinde seçin. VB-CABLE, VB-Audio’nun bağışlarla desteklenen yazılımıdır: https://vb-cable.com — bağışlar memnuniyetle kabul edilir.</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>VB-CABLE ayarları</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>VB-CABLE ayarları açılamadı. Sürücü yeni yüklendiyse veya güncellendiyse Windows’u yeniden başlatıp tekrar deneyin.</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>VB-CABLE kurulumu tamamlandı. Ekolayzırı veya VB-CABLE ayarlarını kullanmadan önce Windows’u şimdi yeniden başlatın. Önceki varsayılan ses aygıtlarınız hâlâ kullanılabilir oldukları ölçüde korundu.</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>VB-CABLE kurulumu Windows’un yeniden başlatılmasını gerektirir. Ekolayzırı kullanmadan veya VB-CABLE ayarlarını açmadan önce yeniden başlatın.</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>VB-CABLE kurulumu iptal edildi veya tamamlanmadı (kod %1). Yeniden denemek için SoundCurrent yüklü bırakıldı.</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE hâlâ kullanılabilir oynatma veya kayıt aygıtlarına sahip değil. Resmî kurulum programında Remove Driver işlemini tamamlayın, Windows’u yeniden başlatın ve sürücüyü yeniden yüklemek için %1 öğesini tekrar açın. Windows ses ayarlarında CABLE Input ve CABLE Output etkin olmalıdır.</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>VB-CABLE ses düzeyi yapılandırması tamamlanmadı (kod %1). SoundCurrent yüklü kalır. Ses sürücüsü kurulumunu yönetici onayıyla açın, ardından Windows’u yeniden başlatın.</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>Diğer SoundCurrent uygulaması yüklü olduğu için VB-CABLE korundu. Başka bir yazılım gerektirmiyorsa son uygulamayla birlikte kaldırın.</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>Vektörskop</translation>
    </message>
    <message>
      <source>View</source>
      <translation>Görünüm</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>Viyola</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>Keman</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>Vokal odağı</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>Ses</translation>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>Mikrofon bekleniyor.</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>Sıcak</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>Sıcaklık</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>Dalga biçimi</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Windows'un sesi işlenmek üzere gönderdiği yer: SoundCurrent Audio veya başka bir sanal ses sürücüsü. 48 kHz kullanmalıdır ve seçili olduğu sürece çıkış listesinde gizlenir.</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>Beyaz gürültü</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>Tüm dinleme sistemi</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>Genişlik</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>Windows ses COM sistemi kullanılamıyor</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows, VB-Audio yürütülebilir dosyasının imzasını doğrulayamadı.</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows’ta VB-CABLE sürücü kaydı var ancak kullanılabilir kablo uç noktası yok. Önce Windows ses ayarlarında CABLE Input ve CABLE Output uç noktalarının etkin olduğunu kontrol edin. Yeniden yüklemek için: birazdan açılacak resmi kurulum programında Remove Driver düğmesine tıklayın, Windows’u yeniden başlatın, ardından uygulamada %1 seçeneğini tekrar açın ve Install Driver düğmesine tıklayın. SoundCurrent üzerinden ses çalmadan önce bir kez daha yeniden başlatın. Bu paylaşılan kabloyu kaldırmak, onu kullanan diğer uygulamaları etkiler.</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows’ta bir VB-CABLE sürücü kaydı var ancak oynatma veya kayıt uç noktası kullanılamıyor. Zaten yeniden başlattıysanız onarmak için %1 öğesini açın. Devre dışıysa Windows ses ayarlarında CABLE Input ve CABLE Output öğelerini etkinleştirin.</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows, imzalı sürücü yöneticisi için yönetici onayı isteyecektir. Kurulum programı yeniden başlatma gerekip gerekmediğini bildirecektir.</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>Şarap</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>Hoparlör tamponuna yazma</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>Oynatılacak test sesini yazma</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>Evet</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>Tümüne evet</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>Sıfır her efekti kapatır. Bu dinleme efektleri hoparlör oynatmasına uygulanır, mikrofon düzeltmesine uygulanmaz.</translation>
    </message>
  </context>
</TS>