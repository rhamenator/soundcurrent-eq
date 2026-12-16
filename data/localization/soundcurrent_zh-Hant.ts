<?xml version='1.0' encoding='utf-8'?>
<TS version="2.1" language="zh_Hant" sourcelanguage="en_US">
  <context>
    <name>SoundCurrent</name>
    <message>
      <source> (currently selected)</source>
      <translation> （目前選取）</translation>
    </message>
    <message>
      <source> (original; not SS-CS5M2)</source>
      <translation>（原始型號；非 SS-CS5M2）</translation>
      <extracomment>Display suffix distinguishing the original Sony SS-CS5 from SS-CS5M2. Preserve model identifier literally; it is not a measured response equivalence.</extracomment>
    </message>
    <message>
      <source> (restored selection)</source>
      <translation> （已還原選取）</translation>
    </message>
    <message>
      <source> [custom]</source>
      <translation> [自訂]</translation>
    </message>
    <message>
      <source> and </source>
      <translation>和</translation>
    </message>
    <message>
      <source> · mono</source>
      <translation> · 單聲道</translation>
    </message>
    <message>
      <source> · no USB microphone detected</source>
      <translation> · 未偵測到 USB 麥克風</translation>
    </message>
    <message>
      <source> · stereo</source>
      <translation> · 立體聲</translation>
    </message>
    <message>
      <source>%1

Technical details:
%2</source>
      <translation>%1

技術詳細資訊：
%2</translation>
    </message>
    <message>
      <source>%1
Directory not found.
Please verify the correct directory name was given.</source>
      <translation>%1
找不到目錄。
請檢查提供的目錄名稱是否正確。</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
File not found.
Please verify the correct file name was given.</source>
      <translation>%1
找不到檔案。
請檢查提供的檔名是否正確。</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1
The app remains open; your settings have been kept.</source>
      <translation>%1
應用程式保持開啟；您的設定已保留。</translation>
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
匯入您的資料庫？</translation>
    </message>
    <message>
      <source>%1 Hz: measured %2%3 dB; suggested %4%5 dB</source>
      <translation>%1 Hz：測量值 %2%3 dB；建議值 %4%5 dB</translation>
    </message>
    <message>
      <source>%1 Hz: signal %2, background %3</source>
      <translation>%1 Hz：訊號 %2，背景 %3</translation>
      <extracomment>Debug calibration tone amplitude and background noise amplitude. %1 is frequency, %2 signal amplitude, %3 background amplitude. Display only; no change to numerical analysis.</extracomment>
    </message>
    <message>
      <source>%1 Hz: too quiet to measure</source>
      <translation>%1 Hz：音量太低，無法測量</translation>
    </message>
    <message>
      <source>%1 already exists.
Do you want to replace it?</source>
      <translation>%1 已存在。
是否取代？</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>%1 disconnected. </source>
      <translation>%1 已中斷連線。 </translation>
    </message>
    <message>
      <source>%1 failed (0x%2)</source>
      <translation>操作失敗：%1 (0x%2)</translation>
    </message>
    <message>
      <source>%1 is already running or its instance lock is unavailable</source>
      <translation>%1 已在執行，或其執行個體鎖定無法使用</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>%1 is running. Quit it before using SoundCurrent.</source>
      <translation>%1 正在執行。使用 SoundCurrent 前請結束該程式。</translation>
      <extracomment>A recognized competing equalizer process is active. %1 is its opaque executable name; quit that program completely, not merely its window. Preserve SoundCurrent brand and process identity.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. %2 itself is installed. Use %3 in the Start menu to retry; see setup details for the reason.</source>
      <translation>%1 安裝未完成。%2 應用程式本身已安裝。請使用開始功能表中的 %3 重試；原因請查看安裝詳細資訊。</translation>
      <extracomment>Setup failure dialog after app files/shortcuts copied. %1 = stable driver name; %2 = stable app name; %3 = actual currently English Start-menu shortcut name Audio driver setup (not localized Qt button). Setup failure does not prove existing driver absent. Preserve app installed, Start-menu retry and details for reason. Shortcut display-name localization and upgrade cleanup remain open. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1 setup did not finish. Retry using the Start menu shortcut.</source>
      <translation>%1 安裝未完成。請使用開始功能表中的捷徑重試。</translation>
      <extracomment>Nonzero setup exit progress notice, excluding restart-required code 3010. %1 is driver name (SoundCurrent Audio or VB-CABLE). Start-menu shortcut is Audio driver setup. Failure may be installation or update failure; do not imply driver absent. AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>%1%2 dB</source>
      <translation>%1%2 dB</translation>
    </message>
    <message>
      <source>'%1' is write protected.
Do you want to delete it anyway?</source>
      <translation>「%1」有寫入保護。
仍然刪除？</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>A component cannot be subtracted twice or from itself.</source>
      <translation>不能重複減去同一元件，也不能從元件自身減去自身。</translation>
    </message>
    <message>
      <source>A measured chain response is required; correction filters cannot be subtracted.</source>
      <translation>需要完整鏈路的實測響應；不能減去校正濾波器。</translation>
    </message>
    <message>
      <source>A measured component response is required; correction filters cannot be subtracted.</source>
      <translation>需要元件的實測響應；不能減去校正濾波器。</translation>
    </message>
    <message>
      <source>A private user runtime directory is required</source>
      <translation>需要使用者專用的執行階段目錄</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Abort</source>
      <translation>中止</translation>
    </message>
    <message>
      <source>Accent color</source>
      <translation>強調色</translation>
    </message>
    <message>
      <source>Acoustic</source>
      <translation>原聲</translation>
    </message>
    <message>
      <source>Active / passive / unknown</source>
      <translation>主動式 / 被動式 / 未知</translation>
    </message>
    <message>
      <source>Add a JSON profile to your saved library.</source>
      <translation>將 JSON 設定檔加入已儲存的資料庫。</translation>
    </message>
    <message>
      <source>Add point</source>
      <translation>新增控制點</translation>
    </message>
    <message>
      <source>Adjust the output from -60 to +12 dB after the EQ. Higher gain can cause clipping.</source>
      <translation>在等化器之後將輸出調整為 -60 至 +12 dB。較高的增益可能造成削波。</translation>
    </message>
    <message>
      <source>Adjust this tone band around the natural voice profile</source>
      <translation>以自然人聲設定檔為基礎調整此音色頻段</translation>
    </message>
    <message>
      <source>Adjustable system-wide equalizer for PipeWire</source>
      <translation>適用於 PipeWire 的可調整全系統等化器</translation>
      <extracomment>Linux launcher description. Adjustable EQ applies across system playback using PipeWire; not a claim of a new driver or automatic room correction. Preserve PipeWire product identity. Application name and launch command stay unchanged.</extracomment>
    </message>
    <message>
      <source>Advanced</source>
      <translation>進階</translation>
    </message>
    <message>
      <source>Advanced enhancement controls</source>
      <translation>進階音效增強控制</translation>
    </message>
    <message>
      <source>Air</source>
      <translation>空氣感</translation>
    </message>
    <message>
      <source>All brands</source>
      <translation>所有品牌</translation>
    </message>
    <message>
      <source>All equipment</source>
      <translation>所有設備</translation>
    </message>
    <message>
      <source>All families</source>
      <translation>所有系列</translation>
    </message>
    <message>
      <source>All files (*)</source>
      <translation>所有檔案(*)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>All manufacturers</source>
      <translation>所有製造商</translation>
    </message>
    <message>
      <source>All speaker types</source>
      <translation>所有喇叭類型</translation>
    </message>
    <message>
      <source>All subtypes</source>
      <translation>所有子類型</translation>
    </message>
    <message>
      <source>Allow a real output as the playback source</source>
      <translation>允許將實體輸出用作播放來源</translation>
    </message>
    <message>
      <source>Also remove VB-CABLE (uses its official remover; restart needed)</source>
      <translation>一併移除 VB-CABLE（使用其官方移除工具；需要重新啟動）</translation>
    </message>
    <message>
      <source>Amber</source>
      <translation>琥珀</translation>
    </message>
    <message>
      <source>Amp details</source>
      <translation>擴大機詳細資訊</translation>
    </message>
    <message>
      <source>Amplifier</source>
      <translation>擴大機</translation>
    </message>
    <message>
      <source>Amplifier / receiver</source>
      <translation>擴大機 / 接收機</translation>
    </message>
    <message>
      <source>Amplifier model profile</source>
      <translation>擴大機型號設定檔</translation>
    </message>
    <message>
      <source>Amplifier profile details</source>
      <translation>擴大機設定檔詳細資訊</translation>
    </message>
    <message>
      <source>Amplifier profiles require electrical measurements with known speaker load, input, and tone settings. Import a measured correction file; no amplifier curves are assumed from marketing specifications.</source>
      <translation>擴大機設定檔需要在已知喇叭負載、輸入及音調設定下進行電氣測量。請匯入實測校正檔案；不會根據行銷規格推定擴大機曲線。</translation>
    </message>
    <message>
      <source>Amplitude</source>
      <translation>振幅</translation>
    </message>
    <message>
      <source>An application update was installed. Use Quit and reopen to load it; closing this window keeps the old version running.</source>
      <translation>已安裝應用程式更新。請使用「結束」並重新開啟以載入更新；關閉此視窗會讓舊版本繼續執行。</translation>
    </message>
    <message>
      <source>Analysis &amp;&amp; calibration</source>
      <translation>分析 &amp;&amp; 校準</translation>
    </message>
    <message>
      <source>Analysis sample rate</source>
      <translation>分析取樣率</translation>
    </message>
    <message>
      <source>Another SoundCurrent EQ sink is already running</source>
      <translation>另一個 SoundCurrent EQ 音訊輸出節點已在執行</translation>
    </message>
    <message>
      <source>Another SoundCurrent app or audio driver setup is running. Quit it before opening this app.</source>
      <translation>另一個 SoundCurrent 應用程式或音訊驅動程式安裝程式正在執行。請先結束它，再開啟此應用程式。</translation>
    </message>
    <message>
      <source>Another SoundCurrent equalizer is running. Quit EQ or Studio before opening the other app.</source>
      <translation>另一個 SoundCurrent 等化器正在執行。請先結束 EQ 或 Studio，再開啟另一個應用程式。</translation>
    </message>
    <message>
      <source>Another SoundCurrent microphone filter is running</source>
      <translation>另一個 SoundCurrent 麥克風濾波器正在執行</translation>
    </message>
    <message>
      <source>Another equalizer route is present: %1. Quit it before using SoundCurrent.</source>
      <translation>存在另一個等化器路由：%1。使用 SoundCurrent 前請先結束它。</translation>
    </message>
    <message>
      <source>Appearance</source>
      <translation>外觀</translation>
    </message>
    <message>
      <source>Application update</source>
      <translation>應用程式更新</translation>
    </message>
    <message>
      <source>Application updates</source>
      <translation>應用程式更新</translation>
    </message>
    <message>
      <source>Applied</source>
      <translation>已套用</translation>
    </message>
    <message>
      <source>Apply</source>
      <translation>套用</translation>
    </message>
    <message>
      <source>Apply amplifier correction?</source>
      <translation>套用擴大機校正？</translation>
      <extracomment>Confirmation title before applying a measured amplifier frequency-response correction. Correction changes EQ, not hardware gain or firmware.</extracomment>
    </message>
    <message>
      <source>Apply changes</source>
      <translation>套用變更</translation>
    </message>
    <message>
      <source>Apply only if these conditions match your system.</source>
      <translation>僅在這些條件與您的系統相符時套用。</translation>
      <extracomment>Only apply measured amplifier EQ correction if the measurement setup matches the user’s actual equipment. This prevents using a load-dependent curve indiscriminately.</extracomment>
    </message>
    <message>
      <source>Apply profile</source>
      <translation>套用設定檔</translation>
    </message>
    <message>
      <source>Apply suggested EQ</source>
      <translation>套用建議的等化設定</translation>
    </message>
    <message>
      <source>Are you sure you want to delete '%1'?</source>
      <translation>確定刪除「%1」？</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Arrow keys adjust the selected point; Delete removes it.</source>
      <translation>方向鍵調整選取的點；Delete 鍵將其移除。</translation>
    </message>
    <message>
      <source>Audio bridge did not start</source>
      <translation>音訊橋接未能啟動</translation>
    </message>
    <message>
      <source>Audio buffering</source>
      <translation>音訊緩衝</translation>
    </message>
    <message>
      <source>Audio driver setup</source>
      <translation>音訊驅動程式安裝</translation>
    </message>
    <message>
      <source>Audio driver setup completed. Restart Windows before using SoundCurrent.</source>
      <translation>音訊驅動程式設定已完成。使用 SoundCurrent 前請重新啟動 Windows。</translation>
    </message>
    <message>
      <source>Audio driver setup did not finish: %1</source>
      <translation>音訊驅動程式設定未完成：%1</translation>
    </message>
    <message>
      <source>Audio error: %1</source>
      <translation>音訊錯誤：%1</translation>
    </message>
    <message>
      <source>Audio recovery helper</source>
      <translation>音訊復原助手</translation>
    </message>
    <message>
      <source>Audio route recovery helper could not start. Repair or reinstall SoundCurrent.</source>
      <translation>無法啟動音訊路由復原輔助程式。請修復或重新安裝 SoundCurrent。</translation>
    </message>
    <message>
      <source>Audio setup</source>
      <translation>音訊設定</translation>
    </message>
    <message>
      <source>Audio setup could not finish</source>
      <translation>音訊設定未能完成</translation>
    </message>
    <message>
      <source>Audio setup failed. Restart Windows if VB-CABLE was just installed, then try again.</source>
      <translation>音訊設定失敗。如果剛安裝 VB-CABLE，請重新啟動 Windows 後再試。</translation>
    </message>
    <message>
      <source>Audio setup is missing. Repair or reinstall SoundCurrent.</source>
      <translation>缺少音訊設定程式。請修復或重新安裝 SoundCurrent。</translation>
    </message>
    <message>
      <source>Audio setup is running. Processing is paused; the app remains open.</source>
      <translation>音訊設定程式正在執行。處理已暫停；應用程式保持開啟。</translation>
    </message>
    <message>
      <source>Auto headroom %1 dB</source>
      <translation>自動餘裕 %1 dB</translation>
    </message>
    <message>
      <source>Automatic</source>
      <translation>自動</translation>
    </message>
    <message>
      <source>Automatic (SoundCurrent Microphone)</source>
      <translation>自動（SoundCurrent Microphone）</translation>
    </message>
    <message>
      <source>Automatic (follow connected devices)</source>
      <translation>自動（跟隨已連接的裝置）</translation>
    </message>
    <message>
      <source>Automatic (follow connected microphones)</source>
      <translation>自動（跟隨已連接的麥克風）</translation>
    </message>
    <message>
      <source>Automatic audio routing unavailable</source>
      <translation>自動音訊路由無法使用</translation>
    </message>
    <message>
      <source>Automatic range</source>
      <translation>自動範圍</translation>
    </message>
    <message>
      <source>Automatically shape a connected microphone; click to bypass the microphone EQ</source>
      <translation>自動調整已連接麥克風的音色；按一下可旁通麥克風等化器</translation>
    </message>
    <message>
      <source>Average</source>
      <translation>平均</translation>
    </message>
    <message>
      <source>Averaged spectrum</source>
      <translation>平均頻譜</translation>
      <extracomment>A time-smoothed digital frequency spectrum, not a measured room response.</extracomment>
    </message>
    <message>
      <source>Back</source>
      <translation>返回</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Background color</source>
      <translation>背景色</translation>
    </message>
    <message>
      <source>Balance</source>
      <extracomment>Left/right audio channel balance. Not bank balance or physical equilibrium.</extracomment>
      <translation>平衡</translation>
    </message>
    <message>
      <source>Balance position</source>
      <translation>平衡位置</translation>
    </message>
    <message>
      <source>Balanced</source>
      <translation>均衡</translation>
    </message>
    <message>
      <source>Band %1 gain</source>
      <translation>頻段 %1 增益</translation>
    </message>
    <message>
      <source>Bands</source>
      <extracomment>Frequency bands in an audio equalizer. Not music groups, belts or radio stations.</extracomment>
      <translation>頻段</translation>
    </message>
    <message>
      <source>Bars beside the sliders show estimated post-EQ levels. Red peak text warns of possible clipping.</source>
      <translation>滑桿旁的長條指示器顯示等化處理後的估計位準。紅色峰值文字警告可能發生削波。</translation>
    </message>
    <message>
      <source>Bass Boost</source>
      <translation>低音增強</translation>
    </message>
    <message>
      <source>Bass Cut</source>
      <translation>低音衰減</translation>
    </message>
    <message>
      <source>Bass enhancement</source>
      <translation>低音增強</translation>
    </message>
    <message>
      <source>Bass enhancement adds low-frequency weight; Presence adds upper-frequency detail; Stereo width widens the stereo image; Room reverb adds room reflections; Compression evens out levels and raises quieter passages under a peak ceiling. These can raise the output level.</source>
      <translation>低音增強為低頻增加厚度；臨場感為高頻增加細節；立體聲寬度擴展立體聲音像；房間殘響加入房間反射；壓縮在峰值上限之下平衡音量並提升較安靜的段落。這些效果可能提高輸出音量。</translation>
    </message>
    <message>
      <source>Bass frequency</source>
      <translation>低音頻率</translation>
    </message>
    <message>
      <source>Bass guitar</source>
      <translation>貝斯</translation>
      <extracomment>Instrument tuner preset for standard bass-guitar strings.</extracomment>
    </message>
    <message>
      <source>Black</source>
      <translation>黑色</translation>
    </message>
    <message>
      <source>Blue</source>
      <translation>藍色</translation>
    </message>
    <message>
      <source>Bookshelf speaker</source>
      <translation>書架喇叭</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Boxiness</source>
      <translation>箱體感</translation>
    </message>
    <message>
      <source>Brand</source>
      <translation>品牌</translation>
    </message>
    <message>
      <source>Brand, family and model are required (maximum 120 characters each).</source>
      <translation>品牌、系列及型號為必填項目（每項最多 120 個字元）。</translation>
    </message>
    <message>
      <source>Bright</source>
      <translation>明亮</translation>
    </message>
    <message>
      <source>Brown</source>
      <translation>棕色</translation>
    </message>
    <message>
      <source>Brown noise</source>
      <translation>布朗雜訊</translation>
    </message>
    <message>
      <source>Browse all equipment profiles / editor</source>
      <translation>瀏覽所有設備設定檔 / 編輯器</translation>
    </message>
    <message>
      <source>Burgundy</source>
      <translation>酒紅</translation>
    </message>
    <message>
      <source>Cable packet exceeds its capture buffer</source>
      <translation>音訊線路資料封包超出擷取緩衝區容量</translation>
    </message>
    <message>
      <source>Cable recording endpoint does not support shared 48 kHz stereo float audio</source>
      <translation>虛擬音訊線錄音端點不支援共用模式下的 48 kHz 立體聲浮點音訊</translation>
    </message>
    <message>
      <source>Calibration test signal</source>
      <translation>校正測試訊號</translation>
    </message>
    <message>
      <source>Calibration tone level</source>
      <translation>校正音調位準</translation>
    </message>
    <message>
      <source>Calibration works with the graph views. Choose a view other than Tuner.</source>
      <translation>校準適用於圖表檢視。請選擇調音器以外的檢視。</translation>
    </message>
    <message>
      <source>Cancel</source>
      <translation>取消</translation>
    </message>
    <message>
      <source>Cannot acquire the shared SoundCurrent session guard.</source>
      <translation>無法取得 SoundCurrent 共用工作階段保護鎖。</translation>
    </message>
    <message>
      <source>Cannot create amplifier profile folder.</source>
      <translation>無法建立擴大機設定檔資料夾。</translation>
    </message>
    <message>
      <source>Cannot create profile folder.</source>
      <translation>無法建立設定檔資料夾。</translation>
    </message>
    <message>
      <source>Cannot create the shared SoundCurrent session guard.</source>
      <translation>無法建立 SoundCurrent 共用工作階段保護鎖。</translation>
    </message>
    <message>
      <source>Cannot create user settings directory</source>
      <translation>無法建立使用者設定目錄</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Cannot finish inspecting running equalizers; SoundCurrent will not enable processing.</source>
      <translation>無法完成對正在執行的等化器的檢查；SoundCurrent 將不會啟用處理。</translation>
    </message>
    <message>
      <source>Cannot finish saving amplifier profile.</source>
      <translation>無法完成儲存擴大機設定檔。</translation>
    </message>
    <message>
      <source>Cannot finish saving profile library.</source>
      <translation>無法完成儲存設定檔資料庫。</translation>
    </message>
    <message>
      <source>Cannot inspect running equalizers; SoundCurrent will not enable processing.</source>
      <translation>無法檢查正在執行的等化器；SoundCurrent 將不會啟用處理。</translation>
    </message>
    <message>
      <source>Cannot read profile library.</source>
      <translation>無法讀取設定檔資料庫。</translation>
    </message>
    <message>
      <source>Cannot read profile or file exceeds 1 MiB.</source>
      <translation>無法讀取設定檔，或檔案大小超過 1 MiB。</translation>
    </message>
    <message>
      <source>Cannot read response or file exceeds 1 MiB.</source>
      <translation>無法讀取響應，或檔案大小超過 1 MiB。</translation>
    </message>
    <message>
      <source>Cannot save amplifier profile.</source>
      <translation>無法儲存擴大機設定檔。</translation>
    </message>
    <message>
      <source>Cannot save profile library.</source>
      <translation>無法儲存設定檔資料庫。</translation>
    </message>
    <message>
      <source>Cannot save profile.</source>
      <translation>無法儲存設定檔。</translation>
    </message>
    <message>
      <source>Cannot start measurement: %1</source>
      <translation>無法開始測量：%1</translation>
    </message>
    <message>
      <source>Capture bytes: %1, noise bytes: %2</source>
      <translation>擷取位元組數：%1，雜訊位元組數：%2</translation>
      <extracomment>Debug calibration counts: %1 captured audio bytes, %2 background-noise audio bytes. Counts are byte lengths, not loudness, frequency or monetary amounts.</extracomment>
    </message>
    <message>
      <source>Capture reference</source>
      <translation>擷取參考</translation>
      <extracomment>Snapshot the accumulated spectrum as a reference and reset the running average for the comparison measurement.</extracomment>
    </message>
    <message>
      <source>Cello</source>
      <translation>大提琴</translation>
    </message>
    <message>
      <source>Center</source>
      <translation>置中</translation>
    </message>
    <message>
      <source>Center speaker</source>
      <translation>中置喇叭</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Change default audio endpoint</source>
      <translation>變更預設音訊端點</translation>
    </message>
    <message>
      <source>Change to detail view mode</source>
      <translation>切換到詳細檢視模式</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Change to list view mode</source>
      <translation>切換到列表檢視模式</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Changes take effect at once. Dark is SoundCurrent's original look. Follow system switches between Dark and Light with your system setting, and uses High contrast when it is turned on. Any accent color can go with any theme, and is adjusted where needed so text stays readable.</source>
      <translation>變更會立即生效。深色是 SoundCurrent 的原始外觀。「跟隨系統」會依系統設定在深色與淺色之間切換，開啟高對比時則使用高對比。任何強調色都可搭配任何主題，並會在需要時調整，讓文字保持清晰易讀。</translation>
    </message>
    <message>
      <source>Channel</source>
      <translation>聲道</translation>
    </message>
    <message>
      <source>Channels</source>
      <translation>聲道</translation>
    </message>
    <message>
      <source>Check for updates</source>
      <translation>檢查更新</translation>
    </message>
    <message>
      <source>Checking %1 Hz</source>
      <translation>正在檢查 %1 Hz</translation>
      <extracomment>Calibration worker progress for a single test frequency. %1 is a locale-formatted frequency; Hz is the physical unit.</extracomment>
    </message>
    <message>
      <source>Checking for published updates…</source>
      <translation>正在檢查已發布的更新…</translation>
    </message>
    <message>
      <source>Checks published releases and downloaded installers. No update is installed automatically.</source>
      <translation>檢查已發布的版本及已下載的安裝程式。不會自動安裝任何更新。</translation>
    </message>
    <message>
      <source>Choose</source>
      <translation>選擇(C)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Choose a name that is not a built-in preset.</source>
      <translation>請選擇與內建預設名稱不同的名稱。</translation>
    </message>
    <message>
      <source>Choose a playback source</source>
      <translation>選擇播放來源</translation>
    </message>
    <message>
      <source>Choose one audio setup action.</source>
      <translation>請選擇一項音訊設定操作。</translation>
      <extracomment>Exactly one helper action switch must be selected; this is action validation, not an audio-device choice.</extracomment>
    </message>
    <message>
      <source>Choose update folder…</source>
      <translation>選擇更新資料夾…</translation>
    </message>
    <message>
      <source>Chromatic</source>
      <translation>半音階</translation>
    </message>
    <message>
      <source>Cinema speaker</source>
      <translation>影院喇叭</translation>
      <extracomment>Speaker for cinema sound reproduction, not a film file or video player.</extracomment>
    </message>
    <message>
      <source>Clarity</source>
      <translation>清晰度</translation>
    </message>
    <message>
      <source>Classical</source>
      <translation>古典</translation>
    </message>
    <message>
      <source>Clear Voice</source>
      <translation>清晰人聲</translation>
    </message>
    <message>
      <source>Clear imported equipment corrections</source>
      <translation>清除匯入的設備校正</translation>
    </message>
    <message>
      <source>Click to turn the equalizer on or off</source>
      <translation>按一下以開啟或關閉等化器</translation>
    </message>
    <message>
      <source>Clipping risk · estimated peak %1 dBFS</source>
      <translation>削波風險 · 估計峰值 %1 dBFS</translation>
    </message>
    <message>
      <source>Close</source>
      <translation>關閉</translation>
    </message>
    <message>
      <source>Close the dialog; keep the applied correction.</source>
      <translation>關閉對話框，保留已套用的校正。</translation>
    </message>
    <message>
      <source>Column speaker</source>
      <translation>聲柱喇叭</translation>
      <extracomment>Column-format speaker for sound reinforcement, distinct from the floorstanding home speaker category.</extracomment>
    </message>
    <message>
      <source>Combined speaker/amplifier/microphone/room response; not an isolated equipment measurement. %1 / %2</source>
      <translation>喇叭、擴大機、麥克風和房間的綜合響應；不是單一設備的獨立量測。%1 / %2</translation>
      <extracomment>New authored measurement condition note. %1 and %2 preserve input/output device captions. Does not claim independent speaker or microphone calibration.</extracomment>
    </message>
    <message>
      <source>Compression</source>
      <translation>壓縮</translation>
    </message>
    <message>
      <source>Compressor attack</source>
      <translation>壓縮器起始時間</translation>
    </message>
    <message>
      <source>Compressor ratio</source>
      <translation>壓縮器比率</translation>
    </message>
    <message>
      <source>Compressor release</source>
      <translation>壓縮器釋放時間</translation>
    </message>
    <message>
      <source>Compressor threshold</source>
      <translation>壓縮器臨界值</translation>
    </message>
    <message>
      <source>Conditions</source>
      <translation>條件</translation>
    </message>
    <message>
      <source>Connect an output and a microphone before measuring.</source>
      <translation>測量前請連接輸出裝置及麥克風。</translation>
    </message>
    <message>
      <source>Connect your audio</source>
      <translation>連接音訊</translation>
    </message>
    <message>
      <source>Constant-beamwidth speaker</source>
      <translation>恆定波束寬度喇叭</translation>
      <extracomment>Constant angular acoustic coverage/beam width across frequency; not constant bandwidth or frequency response. CBT examples verified with official JBL documentation.</extracomment>
    </message>
    <message>
      <source>Copy</source>
      <translation>複製</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Correction EQ</source>
      <translation>校正等化器</translation>
    </message>
    <message>
      <source>Correction filters:</source>
      <translation>校正濾波器：</translation>
      <extracomment>Heading for the actual bounded EQ correction filters in the imported profile; JSON identifiers below remain unchanged.</extracomment>
    </message>
    <message>
      <source>Correction profile (*.json)</source>
      <translation>校正設定檔 (*.json)</translation>
    </message>
    <message>
      <source>Could not create a private test folder</source>
      <translation>無法建立私人測試資料夾</translation>
    </message>
    <message>
      <source>Could not create microphone configuration folder</source>
      <translation>無法建立麥克風設定資料夾</translation>
    </message>
    <message>
      <source>Could not create preset folder.</source>
      <translation>無法建立預設資料夾。</translation>
    </message>
    <message>
      <source>Could not create quiet frequency sweep</source>
      <translation>無法產生低音量掃頻訊號</translation>
    </message>
    <message>
      <source>Could not create temporary audio configuration</source>
      <translation>無法建立暫時音訊設定</translation>
    </message>
    <message>
      <source>Could not create test tone</source>
      <translation>無法產生測試音調</translation>
    </message>
    <message>
      <source>Could not create the local activation socket for %1: %2</source>
      <translation>無法為 %1 建立本機啟用通訊端：%2</translation>
      <extracomment>Production startup failure reported to stderr; process exits with code 1. Instance lock means a per-user single-application process lock, not an audio control lock. Activation socket enables a second launch to show the existing window. %1 is the unchanged product name, %2 is opaque Qt/system diagnostic text. Do not imply the app is safe to run twice or remove a lock.</extracomment>
    </message>
    <message>
      <source>Could not delete directory.</source>
      <translation>無法刪除資料夾。</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Could not finish saving preset.</source>
      <translation>無法完成儲存預設。</translation>
    </message>
    <message>
      <source>Could not initialize Windows audio COM</source>
      <translation>無法初始化 Windows 音訊 COM</translation>
    </message>
    <message>
      <source>Could not open test waveform</source>
      <translation>無法開啟測試波形</translation>
    </message>
    <message>
      <source>Could not play quiet test audio</source>
      <translation>無法播放低音量測試音訊</translation>
    </message>
    <message>
      <source>Could not play test audio through the selected output</source>
      <translation>無法透過所選輸出播放測試音訊</translation>
    </message>
    <message>
      <source>Could not read output volume</source>
      <translation>無法讀取輸出音量</translation>
    </message>
    <message>
      <source>Could not run %1</source>
      <translation>無法執行 %1</translation>
    </message>
    <message>
      <source>Could not save preset.</source>
      <translation>無法儲存預設。</translation>
    </message>
    <message>
      <source>Could not start PipeWire filter</source>
      <translation>無法啟動 PipeWire 濾波器</translation>
    </message>
    <message>
      <source>Could not start audio setup: %1. The app remains open.</source>
      <translation>無法啟動音訊設定：%1。應用程式保持開啟。</translation>
    </message>
    <message>
      <source>Could not start microphone capture</source>
      <translation>無法開始麥克風擷取</translation>
    </message>
    <message>
      <source>Could not start microphone filter</source>
      <translation>無法啟動麥克風濾波器</translation>
    </message>
    <message>
      <source>Could not start output volume safety guard</source>
      <translation>無法啟動輸出音量安全保護</translation>
    </message>
    <message>
      <source>Could not start playback monitoring</source>
      <translation>無法啟動播放監聽</translation>
    </message>
    <message>
      <source>Could not start the measurement.</source>
      <translation>無法開始測量。</translation>
    </message>
    <message>
      <source>Could not update startup settings.</source>
      <translation>無法更新啟動設定。</translation>
    </message>
    <message>
      <source>Could not write frequency sweep</source>
      <translation>無法寫入掃頻訊號</translation>
    </message>
    <message>
      <source>Could not write microphone configuration</source>
      <translation>無法寫入麥克風設定</translation>
    </message>
    <message>
      <source>Could not write temporary audio configuration</source>
      <translation>無法寫入暫時音訊設定</translation>
    </message>
    <message>
      <source>Could not write test tone</source>
      <translation>無法寫入測試音調</translation>
    </message>
    <message>
      <source>Count audio endpoints</source>
      <translation>計算音訊端點數量</translation>
    </message>
    <message>
      <source>Create a New Folder</source>
      <translation>建立新資料夾</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create a new correction profile.</source>
      <translation>建立新的校正設定檔。</translation>
    </message>
    <message>
      <source>Create microphone profile</source>
      <translation>建立麥克風設定檔</translation>
      <extracomment>Propose relative correction filters for review in the profile editor. Saving does not apply them automatically.</extracomment>
    </message>
    <message>
      <source>Create new folder</source>
      <translation>建立新資料夾</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Create profile</source>
      <translation>建立設定檔</translation>
    </message>
    <message>
      <source>Current EQ kept.</source>
      <translation>已保留目前的等化設定。</translation>
    </message>
    <message>
      <source>Custom</source>
      <translation>自訂</translation>
    </message>
    <message>
      <source>Custom accent color, as #RRGGBB</source>
      <translation>自訂強調色，格式為 #RRGGBB</translation>
    </message>
    <message>
      <source>Custom background</source>
      <translation>自訂背景</translation>
    </message>
    <message>
      <source>Custom background color, as #RRGGBB</source>
      <translation>自訂背景色，格式為 #RRGGBB</translation>
    </message>
    <message>
      <source>Custom color</source>
      <translation>自訂色彩</translation>
    </message>
    <message>
      <source>Custom copy of %1</source>
      <translation>%1 的自訂副本</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Cut</source>
      <translation>剪下</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Dance</source>
      <translation>舞曲</translation>
    </message>
    <message>
      <source>Dark</source>
      <translation>深色</translation>
    </message>
    <message>
      <source>Date modified</source>
      <translation>修改日期</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Deep Bass</source>
      <translation>深沉低音</translation>
    </message>
    <message>
      <source>Delete</source>
      <translation>刪除</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Delete this saved custom profile.</source>
      <translation>刪除此已儲存的自訂設定檔。</translation>
    </message>
    <message>
      <source>Denim</source>
      <translation>牛仔藍</translation>
    </message>
    <message>
      <source>Derivation metadata exceeds 32 KiB.</source>
      <translation>推導中繼資料超過 32 KiB。</translation>
    </message>
    <message>
      <source>Derivation metadata requires an estimated profile.</source>
      <translation>推導中繼資料需要估算設定檔。</translation>
    </message>
    <message>
      <source>Detail view</source>
      <translation>詳細檢視</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directories</source>
      <translation>資料夾</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Directory:</source>
      <translation>目錄：</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Disable microphone access</source>
      <translation>停用麥克風存取</translation>
    </message>
    <message>
      <source>Discard</source>
      <translation>捨棄變更</translation>
    </message>
    <message>
      <source>Display ceiling</source>
      <translation>顯示上限</translation>
      <extracomment>Upper vertical-axis limit in dBFS. Changes visualization only; never a limiter or audio gain.</extracomment>
    </message>
    <message>
      <source>Display sensitivity</source>
      <translation>顯示靈敏度</translation>
      <extracomment>Displayed dynamic range in dB. Does not change hardware microphone gain.</extracomment>
    </message>
    <message>
      <source>Donate</source>
      <translation>贊助</translation>
      <extracomment>Button that opens a web page to give money to support development of this program.</extracomment>
    </message>
    <message>
      <source>Double-click an empty spot on the graph to add a band there.</source>
      <translation>按兩下圖表上的空白處，即可在該位置新增一個頻段。</translation>
    </message>
    <message>
      <source>Downloading update %1…</source>
      <translation>正在下載更新 %1…</translation>
    </message>
    <message>
      <source>Downloading update %1… %2%</source>
      <translation>正在下載更新 %1… %2%</translation>
    </message>
    <message>
      <source>Downloads the installer from this app's GitHub release, checks the release's signature and SHA-256 checksums, then asks before installing.</source>
      <translation>從此應用程式的 GitHub 發行版本下載安裝程式，檢查發行簽章與 SHA-256 檢查碼，然後在安裝前詢問。</translation>
    </message>
    <message>
      <source>Drag curve points or tune the selected band below.</source>
      <translation>拖曳曲線上的點，或在下方調整所選頻段。</translation>
    </message>
    <message>
      <source>Drag points to shape the correction. Double-click to add a point.</source>
      <translation>拖曳控制點調整校正曲線。按兩下可新增控制點。</translation>
    </message>
    <message>
      <source>Drain test playback</source>
      <translation>完成測試音訊播放</translation>
    </message>
    <message>
      <source>Drawn corrections are listening adjustments, not equipment measurements.</source>
      <translation>繪製的校正是聆聽調整，不是設備量測結果。</translation>
    </message>
    <message>
      <source>Drive</source>
      <translation>磁碟機</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Driver setup failed (code %1). No Windows security settings were changed.</source>
      <translation>驅動程式設定失敗（代碼 %1）。未變更任何 Windows 安全性設定。</translation>
    </message>
    <message>
      <source>Duplicate Studio route</source>
      <translation>Studio 音訊連接重複</translation>
      <extracomment>Same input/output routing edge appears more than once; not duplicated media or road route.</extracomment>
    </message>
    <message>
      <source>Dusk</source>
      <translation>黃昏</translation>
    </message>
    <message>
      <source>Edit / save copy</source>
      <translation>編輯 / 儲存副本</translation>
    </message>
    <message>
      <source>Edit a copy; keep the original unchanged.</source>
      <translation>編輯副本，保留原始檔不變。</translation>
    </message>
    <message>
      <source>Effects</source>
      <translation>音效</translation>
    </message>
    <message>
      <source>Electronic</source>
      <translation>電子</translation>
    </message>
    <message>
      <source>Enhancements</source>
      <translation>聲音增強</translation>
    </message>
    <message>
      <source>Enhancements outside supported ranges</source>
      <translation>音效增強參數超出支援的範圍</translation>
      <extracomment>Enhancement values fail the supported range validation; not frequency coverage or wireless range.</extracomment>
    </message>
    <message>
      <source>Enumerate audio devices</source>
      <translation>列舉音訊裝置</translation>
    </message>
    <message>
      <source>Enumerate endpoints</source>
      <translation>列舉端點</translation>
    </message>
    <message>
      <source>Equalizer</source>
      <extracomment>Audio frequency-response processor, not social equality.</extracomment>
      <translation>等化器</translation>
    </message>
    <message>
      <source>Equalizer and configuration pages</source>
      <translation>等化器與設定頁面</translation>
    </message>
    <message>
      <source>Equalizer conflict</source>
      <translation>等化器衝突</translation>
      <extracomment>Warning title when another equalizer or processing owner conflicts with this app. It is a software routing/ownership conflict, not clipping or a bad acoustic measurement.</extracomment>
    </message>
    <message>
      <source>Equalizer curve. Select a point or drag it to adjust frequency and gain.</source>
      <translation>等化器曲線。選取一個點，或拖曳它來調整頻率及增益。</translation>
    </message>
    <message>
      <source>Equalizer is off. Windows selected the physical output directly.</source>
      <translation>等化器已關閉。Windows 直接選擇了實體輸出。</translation>
    </message>
    <message>
      <source>Equalizer is off. Your audio uses its normal output.</source>
      <translation>等化器已關閉。音訊使用正常輸出。</translation>
    </message>
    <message>
      <source>Equalizer is still running. Use the tray icon to reopen or quit.</source>
      <translation>等化器仍在執行。使用系統匣圖示重新開啟或結束。</translation>
    </message>
    <message>
      <source>Equalizer off</source>
      <translation>等化器關閉</translation>
    </message>
    <message>
      <source>Equalizer on</source>
      <translation>等化器開啟</translation>
    </message>
    <message>
      <source>Equalizer on or off</source>
      <translation>開啟或關閉等化器</translation>
    </message>
    <message>
      <source>Equalizer sink disappeared</source>
      <translation>等化器輸出節點消失了</translation>
    </message>
    <message>
      <source>Equipment brand</source>
      <translation>設備品牌</translation>
    </message>
    <message>
      <source>Equipment family</source>
      <translation>設備系列</translation>
    </message>
    <message>
      <source>Equipment kind must be speaker, microphone or amplifier.</source>
      <translation>設備類型必須為喇叭、麥克風或擴大機。</translation>
    </message>
    <message>
      <source>Equipment profile (*.json)</source>
      <translation>設備設定檔 (*.json)</translation>
    </message>
    <message>
      <source>Equipment profile editor</source>
      <translation>設備設定檔編輯器</translation>
    </message>
    <message>
      <source>Equipment profiles (*.json)</source>
      <translation>設備設定檔 (*.json)</translation>
    </message>
    <message>
      <source>Equipment profiles by brand family and model</source>
      <translation>依品牌、系列及型號瀏覽設備設定檔</translation>
    </message>
    <message>
      <source>Equipment profiles — brand / family / model</source>
      <translation>設備設定檔 — 品牌 / 系列 / 型號</translation>
    </message>
    <message>
      <source>Equipment resource missing.</source>
      <translation>缺少設備資源。</translation>
    </message>
    <message>
      <source>Equipment subtype</source>
      <translation>設備子類型</translation>
    </message>
    <message>
      <source>Equipment type</source>
      <translation>設備類型</translation>
    </message>
    <message>
      <source>Espresso</source>
      <translation>濃縮咖啡</translation>
    </message>
    <message>
      <source>Estimate profile</source>
      <translation>估算設定檔</translation>
    </message>
    <message>
      <source>Estimated output level near band %1</source>
      <translation>頻段 %1 附近的估計輸出位準</translation>
    </message>
    <message>
      <source>Estimated output near %1: %2 dBFS</source>
      <translation>%1 附近的估計輸出：%2 dBFS</translation>
    </message>
    <message>
      <source>Estimated output peak and clipping risk</source>
      <translation>估計輸出峰值與削波風險</translation>
    </message>
    <message>
      <source>Estimated overall output level</source>
      <translation>估計整體輸出位準</translation>
    </message>
    <message>
      <source>Estimated overall output peak: %1 dBFS</source>
      <translation>估計整體輸出峰值：%1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak %1 dBFS</source>
      <translation>估計峰值 %1 dBFS</translation>
    </message>
    <message>
      <source>Estimated peak: EQ off</source>
      <translation>估計峰值：等化器關閉</translation>
    </message>
    <message>
      <source>Estimated peak: waiting for audio</source>
      <translation>估計峰值：等待音訊</translation>
    </message>
    <message>
      <source>Estimated post-EQ level near this frequency</source>
      <translation>此頻率附近等化處理後的估計位準</translation>
    </message>
    <message>
      <source>Estimated post-EQ output peak, including post gain and balance</source>
      <translation>等化處理後的估計輸出峰值，包含後級增益及平衡</translation>
    </message>
    <message>
      <source>Estimated profile</source>
      <translation>估算設定檔</translation>
      <extracomment>A derived frequency-response estimate, not a certified direct measurement. Keep the distinction from a measured response and from the editable inverse EQ correction.</extracomment>
    </message>
    <message>
      <source>Estimated profile status is required for schema 4.</source>
      <translation>結構描述 4 需要估算設定檔狀態。</translation>
    </message>
    <message>
      <source>Estimated profiles require derivation metadata.</source>
      <translation>估算設定檔需要推導中繼資料。</translation>
    </message>
    <message>
      <source>Estimated profiles require method and limitations.</source>
      <translation>估算設定檔需要方法和限制說明。</translation>
    </message>
    <message>
      <source>Estimated response exceeds the supported range.</source>
      <translation>估算響應超出支援範圍。</translation>
    </message>
    <message>
      <source>Exit SoundCurrent EQ and restore normal audio</source>
      <translation>結束 SoundCurrent EQ 並還原正常音訊</translation>
    </message>
    <message>
      <source>Expanded test language</source>
      <translation>擴展文字測試語言</translation>
    </message>
    <message>
      <source>Expansion / compression</source>
      <translation>擴展 / 壓縮</translation>
    </message>
    <message>
      <source>Expected a JSON equipment profile. Import response text using the response import button.</source>
      <translation>需要 JSON 設備設定檔。請使用響應匯入按鈕匯入響應文字。</translation>
    </message>
    <message>
      <source>Expected frequency Hz and relative measured response dB on every data line.</source>
      <translation>每行資料都需要以 Hz 為單位的頻率及以 dB 為單位的相對實測響應。</translation>
    </message>
    <message>
      <source>Export</source>
      <translation>匯出</translation>
    </message>
    <message>
      <source>Export JSON</source>
      <translation>匯出 JSON</translation>
    </message>
    <message>
      <source>Export profile</source>
      <translation>匯出設定檔</translation>
    </message>
    <message>
      <source>Export the selected profile to a JSON file.</source>
      <translation>將選取的設定檔匯出為 JSON 檔案。</translation>
    </message>
    <message>
      <source>FFT size</source>
      <translation>FFT 大小</translation>
    </message>
    <message>
      <source>FPS Footsteps</source>
      <translation>第一人稱射擊遊戲腳步聲</translation>
    </message>
    <message>
      <source>Family</source>
      <translation>系列</translation>
    </message>
    <message>
      <source>File</source>
      <translation>檔案</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>File name:</source>
      <translation>檔名(N)：</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files</source>
      <translation>檔案</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Files of type:</source>
      <translation>檔案型態：</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Filter Q</source>
      <translation>濾波器品質因數 Q</translation>
      <extracomment>Dimensionless quality factor controlling filter sharpness: higher Q produces a narrower peak. Not a bandwidth in Hz. Stable processing parameter remains q.</extracomment>
    </message>
    <message>
      <source>Filter values must be numbers.</source>
      <translation>濾波器數值必須為數字。</translation>
    </message>
    <message>
      <source>Filters exceed frequency, gain or Q limits.</source>
      <translation>濾波器超出頻率、增益或 Q 限制。</translation>
    </message>
    <message>
      <source>Find directory</source>
      <translation>尋找資料夾</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Flat</source>
      <extracomment>Preset with zero equalizer gain at every frequency. Not an apartment; does not imply muted audio.</extracomment>
      <translation>平坦</translation>
    </message>
    <message>
      <source>Floorstanding speaker</source>
      <translation>落地喇叭</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Folder</source>
      <translation>資料夾</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Follow system</source>
      <translation>跟隨系統</translation>
    </message>
    <message>
      <source>Forest</source>
      <translation>森林</translation>
    </message>
    <message>
      <source>Forward</source>
      <translation>往前</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Frames: %1 · FFT: %2 ms · Resolution: %3 · Window: %4 ms</source>
      <translation>影格數：%1 · FFT：%2 ms · 解析度：%3 · 視窗長度：%4 ms</translation>
    </message>
    <message>
      <source>Freeze display</source>
      <translation>凍結顯示</translation>
      <extracomment>Hold the current analyzer picture; capture can continue, but visualization FFT work stops.</extracomment>
    </message>
    <message>
      <source>Frequency</source>
      <translation>頻率</translation>
    </message>
    <message>
      <source>Frequency Hz</source>
      <translation>頻率 Hz</translation>
    </message>
    <message>
      <source>Frequency scale</source>
      <translation>頻率刻度</translation>
    </message>
    <message>
      <source>Front L/R enhancements (mono supported); other channels keep their own Studio effects. Zero amounts bypass each enhancement.</source>
      <translation>前置 L/R 增強（支援單聲道）；其他聲道保留各自的 Studio 音效。將增強量設為零可旁通該項增強。</translation>
    </message>
    <message>
      <source>Gain</source>
      <extracomment>Audio signal level adjustment in dB, positive or negative. Not financial profit.</extracomment>
      <translation>增益</translation>
    </message>
    <message>
      <source>Gain dB</source>
      <translation>增益 dB</translation>
    </message>
    <message>
      <source>Gaming</source>
      <translation>遊戲</translation>
    </message>
    <message>
      <source>Go back</source>
      <translation>返回</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go forward</source>
      <translation>往前</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Go to the parent directory</source>
      <translation>前往父目錄</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Gold</source>
      <translation>金色</translation>
    </message>
    <message>
      <source>Graphite</source>
      <translation>石墨</translation>
    </message>
    <message>
      <source>Gray</source>
      <translation>灰色</translation>
    </message>
    <message>
      <source>Green</source>
      <translation>綠色</translation>
    </message>
    <message>
      <source>Grid</source>
      <translation>格線</translation>
    </message>
    <message>
      <source>Guitar</source>
      <translation>吉他</translation>
    </message>
    <message>
      <source>Headphones</source>
      <translation>耳機</translation>
    </message>
    <message>
      <source>Heather</source>
      <translation>石楠</translation>
    </message>
    <message>
      <source>Help</source>
      <translation>說明</translation>
    </message>
    <message>
      <source>Hide advanced controls</source>
      <translation>隱藏進階控制</translation>
    </message>
    <message>
      <source>High contrast</source>
      <translation>高對比</translation>
    </message>
    <message>
      <source>High-shelf filter</source>
      <translation>高頻棚架濾波器</translation>
      <extracomment>Shelving EQ: raise/lower the high-frequency region. Do not translate as high-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Hip-Hop</source>
      <translation>嘻哈</translation>
    </message>
    <message>
      <source>History length</source>
      <translation>歷史長度</translation>
    </message>
    <message>
      <source>How many decibels the graph shows below its top. Raise it to see the noise floor. Ctrl+wheel on the graph changes it too.</source>
      <translation>圖表在頂端以下顯示多少分貝。調高可看到底噪。在圖表上按住 Ctrl 並捲動滑鼠滾輪也可變更。</translation>
    </message>
    <message>
      <source>I understand that unknown room, microphone, clothing and placement effects remain in this estimate.</source>
      <translation>我理解房間、麥克風、衣物和擺放位置的未知影響仍包含在此估算中。</translation>
    </message>
    <message>
      <source>Ice</source>
      <translation>冰藍色</translation>
    </message>
    <message>
      <source>Ignore</source>
      <translation>忽略</translation>
    </message>
    <message>
      <source>Import</source>
      <translation>匯入</translation>
    </message>
    <message>
      <source>Import JSON</source>
      <translation>匯入 JSON</translation>
    </message>
    <message>
      <source>Import create and edit equipment profiles</source>
      <translation>匯入、建立及編輯設備設定檔</translation>
    </message>
    <message>
      <source>Import equipment profile</source>
      <translation>匯入設備設定檔</translation>
    </message>
    <message>
      <source>Import measured amplifier correction</source>
      <translation>匯入實測擴大機校正</translation>
    </message>
    <message>
      <source>Import measured profile</source>
      <translation>匯入實測設定檔</translation>
    </message>
    <message>
      <source>Import profile?</source>
      <translation>匯入設定檔？</translation>
    </message>
    <message>
      <source>Import relative measured response</source>
      <translation>匯入相對實測響應</translation>
    </message>
    <message>
      <source>Import response text</source>
      <translation>匯入響應文字</translation>
    </message>
    <message>
      <source>Imported %1; SHA256 %2</source>
      <translation>已匯入 %1；SHA256 %2</translation>
      <extracomment>%1 is an exact imported filename, %2 is its raw hexadecimal SHA256 digest. Preserve SHA256 and both placeholders; no identity or file-content changes.</extracomment>
    </message>
    <message>
      <source>In-wall speaker</source>
      <translation>嵌牆喇叭</translation>
      <extracomment>Speaker enclosure/installation category in equipment taxonomy. Display label only; original equipmentType key is preserved. Center means center-channel speaker, not a location control.</extracomment>
    </message>
    <message>
      <source>Include preview releases</source>
      <translation>包含預覽版本</translation>
    </message>
    <message>
      <source>Initialize audio capture</source>
      <translation>初始化音訊擷取</translation>
    </message>
    <message>
      <source>Initialize microphone recording</source>
      <translation>初始化麥克風錄音</translation>
    </message>
    <message>
      <source>Initialize speaker output</source>
      <translation>初始化喇叭輸出</translation>
    </message>
    <message>
      <source>Initialize test playback</source>
      <translation>初始化測試音訊播放</translation>
    </message>
    <message>
      <source>Install SoundCurrent Audio using Audio driver setup, then reopen the app to enable the microphone route.</source>
      <translation>請透過音訊驅動程式設定安裝 SoundCurrent Audio，然後重新開啟應用程式以啟用麥克風音訊路徑。</translation>
    </message>
    <message>
      <source>Install VB-CABLE if missing (administrator approval)</source>
      <translation>未安裝時安裝 VB-CABLE（需要系統管理員核准）</translation>
    </message>
    <message>
      <source>Install new packages over this version — no uninstall needed. Presets and profiles are kept. Save your work, use Quit (closing the window keeps it running), install the update, then reopen.</source>
      <translation>在此版本上直接安裝新套件 — 無需解除安裝。預設及設定檔會保留。請儲存工作，使用「結束」（關閉視窗會讓應用程式繼續執行），安裝更新，然後重新開啟。</translation>
    </message>
    <message>
      <source>Install or update %1. You do not need to uninstall an older version. Your settings, presets and equipment profiles will be kept.</source>
      <translation>安裝或更新 %1。無須解除安裝舊版本。您的設定、預設集和設備設定檔將會保留。</translation>
      <extracomment>Installer welcome first paragraph. %1 is stable app name. In-place install/update preserves user settings, listening presets, and equipment response/correction profiles; older app need not be uninstalled first. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Install or update the shared SoundCurrent Audio driver</source>
      <translation>安裝或更新共用的 SoundCurrent Audio 驅動程式</translation>
    </message>
    <message>
      <source>Install update</source>
      <translation>安裝更新</translation>
    </message>
    <message>
      <source>Installed version: %1</source>
      <translation>已安裝版本：%1</translation>
    </message>
    <message>
      <source>Instrument</source>
      <translation>樂器</translation>
    </message>
    <message>
      <source>Interface language</source>
      <translation>介面語言</translation>
    </message>
    <message>
      <source>Invalid Studio channel count</source>
      <translation>Studio 聲道數無效</translation>
      <extracomment>Session channel count must be 1..256; audio channels, not stations.</extracomment>
    </message>
    <message>
      <source>Invalid Studio channel name or filters</source>
      <translation>Studio 聲道名稱或濾波器清單無效</translation>
      <extracomment>Saved channel name must be a nonempty string up to 80 characters, and bands must be an array; filter list, not filter-value validation.</extracomment>
    </message>
    <message>
      <source>Invalid Studio profile channel count</source>
      <translation>Studio 設定檔中的聲道數無效</translation>
      <extracomment>Saved profile channels array must be nonempty and contain at most 256 channels.</extracomment>
    </message>
    <message>
      <source>Invalid Studio route</source>
      <translation>Studio 音訊連接無效</translation>
      <extracomment>Saved audio routing edge must contain exactly three entries: output index, input index, mixing coefficient.</extracomment>
    </message>
    <message>
      <source>Invalid analysis settings. Keep the FFT window at or below 250 ms and frequencies within the captured bandwidth.</source>
      <translation>分析設定無效。FFT 視窗長度不得超過 250 ms，頻率必須位於擷取的音訊頻寬內。</translation>
    </message>
    <message>
      <source>Invalid audio setup requester.</source>
      <translation>請求音訊設定的處理程序無效。</translation>
      <extracomment>The requesting Windows process failed expected executable-name or same-session validation. Requester is a process, not the human user.</extracomment>
    </message>
    <message>
      <source>Invalid calibration audio</source>
      <translation>校準音訊無效</translation>
    </message>
    <message>
      <source>Invalid enhancement parameter count</source>
      <translation>音效增強參數數量無效</translation>
      <extracomment>Enhancement array must contain the required number of parameters.</extracomment>
    </message>
    <message>
      <source>Invalid enhancement parameter type</source>
      <translation>音效增強參數的資料類型無效</translation>
      <extracomment>Enhancement parameter must be a JSON number; do not reinterpret strings or Boolean values.</extracomment>
    </message>
    <message>
      <source>Invalid enhancements</source>
      <translation>聲音增強設定無效</translation>
    </message>
    <message>
      <source>Invalid equalizer settings</source>
      <translation>等化器設定無效</translation>
    </message>
    <message>
      <source>Invalid equipment subtype or power type</source>
      <translation>設備子類型或供電類型無效</translation>
    </message>
    <message>
      <source>Invalid estimated equipment kind.</source>
      <translation>估算設備類型無效。</translation>
    </message>
    <message>
      <source>Invalid estimated profile status.</source>
      <translation>估算設定檔狀態無效。</translation>
    </message>
    <message>
      <source>Invalid filter type</source>
      <translation>濾波器類型無效</translation>
      <extracomment>Filter type numeric identifier must be a whole supported enum value; not a file type.</extracomment>
    </message>
    <message>
      <source>Invalid filter.</source>
      <translation>濾波器無效。</translation>
    </message>
    <message>
      <source>Invalid measured amplifier profile. Requires model, HTTPS measurement source, conditions, and 1–16 bounded PK/LS/HS filters. See the profile format in the README.</source>
      <translation>實測擴大機設定檔無效。需要型號、HTTPS 測量來源、測量條件及 1–16 個在範圍內的 PK/LS/HS 濾波器。請參閱 README 中的設定檔格式。</translation>
    </message>
    <message>
      <source>Invalid microphone tuning</source>
      <translation>麥克風調整設定無效</translation>
    </message>
    <message>
      <source>Invalid or unordered measured response.</source>
      <translation>實測響應無效或未依順序排列。</translation>
    </message>
    <message>
      <source>Invalid or unordered response data.</source>
      <translation>響應資料無效或未依順序排列。</translation>
    </message>
    <message>
      <source>Invalid profile library.</source>
      <translation>設定檔資料庫無效。</translation>
    </message>
    <message>
      <source>Invalid response from pactl</source>
      <translation>pactl 傳回的響應無效</translation>
    </message>
    <message>
      <source>Invalid response point.</source>
      <translation>響應點無效。</translation>
    </message>
    <message>
      <source>Invalid route indexes or weight</source>
      <translation>聲道索引或混音係數無效</translation>
      <extracomment>Audio route indices must be whole channel indices in range and mixing coefficient magnitude at most 4; weight means a signed mixing coefficient, not physical mass.</extracomment>
    </message>
    <message>
      <source>Invalid route number</source>
      <translation>音訊連接中的數值無效</translation>
      <extracomment>A saved audio routing entry contains a nonnumeric or nonfinite number.</extracomment>
    </message>
    <message>
      <source>Invalid speaker correction filter count</source>
      <translation>喇叭校正濾波器數量無效</translation>
    </message>
    <message>
      <source>Invalid speaker filter type</source>
      <translation>喇叭濾波器類型無效</translation>
    </message>
    <message>
      <source>Invalid speaker identity</source>
      <translation>喇叭識別資訊無效</translation>
    </message>
    <message>
      <source>Invalid speaker mix format</source>
      <translation>喇叭混音格式無效</translation>
    </message>
    <message>
      <source>Jazz</source>
      <translation>爵士</translation>
    </message>
    <message>
      <source>Keep current EQ</source>
      <translation>保留目前的等化設定</translation>
    </message>
    <message>
      <source>Kept the previous playback source.</source>
      <translation>已保留先前的播放來源。</translation>
    </message>
    <message>
      <source>Known component responses</source>
      <translation>已知元件響應</translation>
    </message>
    <message>
      <source>L</source>
      <translation>L</translation>
    </message>
    <message>
      <source>Language and regional settings</source>
      <translation>語言與區域設定</translation>
    </message>
    <message>
      <source>Lavender</source>
      <translation>薰衣草</translation>
    </message>
    <message>
      <source>Left</source>
      <translation>左</translation>
    </message>
    <message>
      <source>Left right balance</source>
      <translation>左右平衡</translation>
    </message>
    <message>
      <source>Level indicator refresh interval</source>
      <translation>位準指示器更新間隔</translation>
    </message>
    <message>
      <source>Level refresh</source>
      <translation>位準更新</translation>
    </message>
    <message>
      <source>Library exceeds 16 MiB.</source>
      <translation>資料庫大小超過 16 MiB。</translation>
    </message>
    <message>
      <source>Light</source>
      <translation>淺色</translation>
    </message>
    <message>
      <source>Limiter</source>
      <translation>限幅器</translation>
    </message>
    <message>
      <source>Linear</source>
      <translation>線性</translation>
    </message>
    <message>
      <source>List audio endpoints</source>
      <translation>取得音訊端點清單</translation>
    </message>
    <message>
      <source>List of places and bookmarks</source>
      <translation>位置與書籤列表</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>List view</source>
      <translation>列表檢視</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Listening preset</source>
      <extracomment>Saved equalizer settings for playback. Not a listening device.</extracomment>
      <translation>聆聽預設</translation>
    </message>
    <message>
      <source>Live</source>
      <translation>即時</translation>
    </message>
    <message>
      <source>Lo-Fi</source>
      <translation>低傳真</translation>
    </message>
    <message>
      <source>Load preset</source>
      <translation>載入預設</translation>
    </message>
    <message>
      <source>Lock EQ</source>
      <extracomment>Prevent accidental editing of EQ controls; not encryption or a security lock.</extracomment>
      <translation>鎖定等化器</translation>
    </message>
    <message>
      <source>Lock equalizer settings</source>
      <translation>鎖定等化器設定</translation>
    </message>
    <message>
      <source>Logarithmic</source>
      <translation>對數</translation>
    </message>
    <message>
      <source>Look in:</source>
      <translation>尋找於：</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Loudness</source>
      <translation>等響補償</translation>
    </message>
    <message>
      <source>Low-shelf filter</source>
      <translation>低頻棚架濾波器</translation>
      <extracomment>Shelving EQ: raise/lower the low-frequency region. Do not translate as low-pass; it is not a cutoff filter.</extracomment>
    </message>
    <message>
      <source>Makeup gain</source>
      <translation>補償增益</translation>
    </message>
    <message>
      <source>Manage profiles</source>
      <translation>管理設定檔</translation>
    </message>
    <message>
      <source>Mandolin</source>
      <translation>曼陀林</translation>
    </message>
    <message>
      <source>Manufacturer</source>
      <translation>製造商</translation>
    </message>
    <message>
      <source>Maximum frequency</source>
      <translation>最高頻率</translation>
    </message>
    <message>
      <source>Maximum of 32 amplifier profiles reached.</source>
      <translation>已達最多 32 個擴大機設定檔的限制。</translation>
    </message>
    <message>
      <source>Maximum stereo width</source>
      <translation>最大立體聲寬度</translation>
    </message>
    <message>
      <source>Measure</source>
      <translation>測量</translation>
    </message>
    <message>
      <source>Measure how your speakers and room change the sound with a microphone, then preview suggested playback EQ corrections.</source>
      <translation>使用麥克風測量喇叭和房間如何改變聲音，然後預覽建議的播放 EQ 校正。</translation>
    </message>
    <message>
      <source>Measure speaker room and microphone response</source>
      <translation>測量喇叭、房間及麥克風的響應</translation>
    </message>
    <message>
      <source>Measured chain</source>
      <translation>已量測的完整鏈路</translation>
      <extracomment>Measured response of the complete audio signal path, not a hardware model or a correction filter.</extracomment>
    </message>
    <message>
      <source>Measured listening position</source>
      <translation>已量測的聆聽位置</translation>
      <extracomment>New editable calibration profile model caption: location where the user listens and microphone measured. Not a microphone model.</extracomment>
    </message>
    <message>
      <source>Measured model correction is added to your listening EQ. You can still add bass or adjust any band. Includes conservative gain limits; room and amplifier effects require a system measurement.</source>
      <translation>實測型號校正會疊加至您的聆聽等化設定。您仍可增強低音或調整任意頻段。包含保守的增益限制；房間及擴大機影響需要測量整個系統。</translation>
    </message>
    <message>
      <source>Measured response</source>
      <translation>量測的響應</translation>
      <extracomment>Editable family default for imported relative frequency-response measurements; not the already-inverted correction EQ.</extracomment>
    </message>
    <message>
      <source>Measured response, when supplied. Vertical scale is relative dB.</source>
      <translation>量測的響應（若有提供）。縱軸為相對 dB。</translation>
    </message>
    <message>
      <source>Measured responses must overlap by at least two octaves.</source>
      <translation>實測響應必須至少重疊兩個八度。</translation>
    </message>
    <message>
      <source>Measurement conditions are required.</source>
      <translation>必須填寫測量條件。</translation>
    </message>
    <message>
      <source>Measurement conditions: %1</source>
      <translation>量測條件：%1</translation>
      <extracomment>Label for imported amplifier measurement conditions, including electrical load and tone settings. %1 is verbatim supplied data.</extracomment>
    </message>
    <message>
      <source>Measurement data was incomplete.</source>
      <translation>測量資料不完整。</translation>
    </message>
    <message>
      <source>Measurement failed. Try a higher test level or move the mic closer.</source>
      <translation>測量失敗。請提高測試位準或將麥克風移近。</translation>
    </message>
    <message>
      <source>Measurement failed: %1</source>
      <translation>量測失敗：%1</translation>
      <extracomment>Calibration failure prefix. %1 is a translated owned diagnostic or preserved external technical detail; do not modify device identifiers or paths.</extracomment>
    </message>
    <message>
      <source>Measurement stopped.</source>
      <translation>測量已停止。</translation>
    </message>
    <message>
      <source>Measurement: %1</source>
      <translation>量測：%1</translation>
      <extracomment>Label for verbatim published speaker measurement attribution, not a new calibration run.</extracomment>
    </message>
    <message>
      <source>Metal</source>
      <translation>金屬</translation>
    </message>
    <message>
      <source>Mic gain</source>
      <translation>麥克風增益</translation>
    </message>
    <message>
      <source>Microphone</source>
      <translation>麥克風</translation>
    </message>
    <message>
      <source>Microphone %1 adjustment</source>
      <translation>麥克風 %1 調整</translation>
    </message>
    <message>
      <source>Microphone EQ is off.</source>
      <translation>麥克風等化器已關閉。</translation>
    </message>
    <message>
      <source>Microphone access is disabled.</source>
      <translation>麥克風存取已停用。</translation>
    </message>
    <message>
      <source>Microphone audio bridge did not start</source>
      <translation>麥克風音訊橋接未能啟動</translation>
    </message>
    <message>
      <source>Microphone capture stopped during playback</source>
      <translation>麥克風擷取在播放期間停止</translation>
    </message>
    <message>
      <source>Microphone capture stopped during the test</source>
      <translation>麥克風擷取在測試期間停止</translation>
    </message>
    <message>
      <source>Microphone error: %1</source>
      <translation>麥克風錯誤：%1</translation>
    </message>
    <message>
      <source>Microphone filter did not appear</source>
      <translation>麥克風濾波器未出現</translation>
    </message>
    <message>
      <source>Microphone filter disappeared</source>
      <translation>麥克風濾波器消失了</translation>
    </message>
    <message>
      <source>Microphone gain adjustment</source>
      <translation>麥克風增益調整</translation>
    </message>
    <message>
      <source>Microphone input device</source>
      <translation>麥克風輸入裝置</translation>
    </message>
    <message>
      <source>Microphone recording consumer stalled</source>
      <translation>麥克風錄音處理已停滯</translation>
    </message>
    <message>
      <source>Microphone recording is clipping. Lower microphone gain or boost and repeat the measurement.</source>
      <translation>麥克風錄音發生削波。請降低麥克風增益或增強量，然後重新測量。</translation>
    </message>
    <message>
      <source>Microphone response</source>
      <translation>麥克風響應</translation>
      <extracomment>A relative spectrum comparison against a captured reference. Includes source and room; not certified isolated microphone calibration.</extracomment>
    </message>
    <message>
      <source>Microphone route</source>
      <translation>麥克風路由</translation>
    </message>
    <message>
      <source>Microphone start timed out</source>
      <translation>麥克風啟動逾時</translation>
    </message>
    <message>
      <source>Midnight</source>
      <translation>午夜</translation>
    </message>
    <message>
      <source>Minimum frequency</source>
      <translation>最低頻率</translation>
    </message>
    <message>
      <source>Mint</source>
      <translation>薄荷</translation>
    </message>
    <message>
      <source>Mix</source>
      <translation>混合</translation>
    </message>
    <message>
      <source>Model</source>
      <translation>型號</translation>
    </message>
    <message>
      <source>Mono</source>
      <translation>單聲道</translation>
    </message>
    <message>
      <source>Moss</source>
      <translation>苔蘚</translation>
    </message>
    <message>
      <source>Move right for a broader adjustment.</source>
      <translation>向右移動可擴大調整範圍。</translation>
    </message>
    <message>
      <source>Move toward L or R to reduce the opposite channel; center keeps both at full level</source>
      <translation>向 L 或 R 移動可降低另一聲道的位準；置中時兩聲道保持完整位準</translation>
    </message>
    <message>
      <source>Movies</source>
      <translation>電影</translation>
    </message>
    <message>
      <source>Music mode</source>
      <translation>音樂模式</translation>
    </message>
    <message>
      <source>Mute</source>
      <translation>靜音</translation>
    </message>
    <message>
      <source>My equipment</source>
      <translation>我的設備</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Name</source>
      <translation>名稱</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Natural mic EQ</source>
      <extracomment>Microphone equalization feature intended to produce natural-sounding audio. Not a claim that the microphone has a measured neutral response.</extracomment>
      <translation>自然麥克風等化</translation>
    </message>
    <message>
      <source>Natural mic EQ on · %1</source>
      <translation>自然麥克風等化開啟 · %1</translation>
    </message>
    <message>
      <source>Natural microphone equalizer on or off</source>
      <translation>開啟或關閉自然麥克風等化器</translation>
    </message>
    <message>
      <source>Navy</source>
      <translation>海軍藍</translation>
    </message>
    <message>
      <source>New folder</source>
      <translation>新資料夾</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>New profile</source>
      <translation>新設定檔</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>Night Listening</source>
      <translation>夜間聆聽</translation>
    </message>
    <message>
      <source>No</source>
      <translation>否</translation>
    </message>
    <message>
      <source>No audio route found</source>
      <translation>找不到音訊路由</translation>
    </message>
    <message>
      <source>No imported equipment correction selected.</source>
      <translation>未選擇匯入的設備校正。</translation>
    </message>
    <message>
      <source>No measured amplifier correction is selected. Marketing frequency-range specifications are insufficient to derive a correction curve.</source>
      <translation>未選擇實測擴大機校正。行銷中的頻率範圍規格不足以推導校正曲線。</translation>
    </message>
    <message>
      <source>No microphone connected.</source>
      <translation>未連接麥克風。</translation>
    </message>
    <message>
      <source>No model correction selected. Your listening EQ works normally.</source>
      <translation>未選擇型號校正。您的聆聽等化設定正常運作。</translation>
    </message>
    <message>
      <source>No newer published release found. Downloaded installers are also checked.</source>
      <translation>未發現較新的已發布版本。也會檢查已下載的安裝程式。</translation>
    </message>
    <message>
      <source>No output device is available.</source>
      <translation>沒有可用的輸出裝置。</translation>
    </message>
    <message>
      <source>No output device is connected.</source>
      <translation>未連接輸出裝置。</translation>
    </message>
    <message>
      <source>No playback source was chosen, so %1 is being used. You can change it under Playback source.</source>
      <translation>未選擇播放來源，因此正在使用 %1。您可以在「播放來源」中變更。</translation>
    </message>
    <message>
      <source>No to All</source>
      <translation>全部否</translation>
    </message>
    <message>
      <source>None — use my own EQ</source>
      <translation>無 — 使用我的等化設定</translation>
    </message>
    <message>
      <source>Not enough broadband reference data.</source>
      <translation>寬頻參考資料不足。</translation>
    </message>
    <message>
      <source>Note grid</source>
      <translation>音符格線</translation>
    </message>
    <message>
      <source>Now playing: %1</source>
      <translation>正在播放：%1</translation>
    </message>
    <message>
      <source>Number and date format</source>
      <translation>數字及日期格式</translation>
    </message>
    <message>
      <source>Number of equalizer bands</source>
      <translation>等化器頻段數</translation>
    </message>
    <message>
      <source>OK</source>
      <translation>確定</translation>
    </message>
    <message>
      <source>Ocean</source>
      <translation>海洋</translation>
    </message>
    <message>
      <source>Octave</source>
      <translation>倍頻程</translation>
    </message>
    <message>
      <source>Omnidirectional speaker</source>
      <translation>全向喇叭</translation>
      <extracomment>Speaker radiating in all directions; not a microphone pickup pattern.</extracomment>
    </message>
    <message>
      <source>On · Playing through %1</source>
      <translation>開啟 · 透過 %1 播放</translation>
    </message>
    <message>
      <source>Only one SoundCurrent app starts at sign-in. Enabling this replaces the other app's startup setting. It starts in the background when a tray icon is available.</source>
      <translation>登入時只啟動一個 SoundCurrent 應用程式。啟用此選項會取代另一個應用程式的啟動設定。如果系統匣圖示可用，應用程式會在背景啟動。</translation>
    </message>
    <message>
      <source>Open</source>
      <translation>開啟</translation>
    </message>
    <message>
      <source>Open VB-Audio's control panel for cable latency and internal sample rate. Changing these while audio is running can interrupt playback.</source>
      <translation>開啟 VB-Audio 控制台以調整線纜延遲及內部取樣率。播放音訊時變更這些設定可能中斷播放。</translation>
    </message>
    <message>
      <source>Open VB-CABLE control panel</source>
      <translation>開啟 VB-CABLE 控制台</translation>
    </message>
    <message>
      <source>Open audio stream</source>
      <translation>開啟音訊串流</translation>
    </message>
    <message>
      <source>Open cable capture stream</source>
      <translation>開啟虛擬音訊線擷取串流</translation>
    </message>
    <message>
      <source>Open cable recording endpoint</source>
      <translation>開啟虛擬音訊線錄音端點</translation>
    </message>
    <message>
      <source>Open endpoint</source>
      <translation>開啟端點</translation>
    </message>
    <message>
      <source>Open endpoint volume</source>
      <translation>開啟端點音量介面</translation>
    </message>
    <message>
      <source>Open microphone reader</source>
      <translation>開啟麥克風讀取介面</translation>
    </message>
    <message>
      <source>Open release downloads</source>
      <translation>開啟版本下載頁面</translation>
    </message>
    <message>
      <source>Open speaker endpoint</source>
      <translation>開啟喇叭端點</translation>
    </message>
    <message>
      <source>Open speaker render stream</source>
      <translation>開啟喇叭播放串流</translation>
    </message>
    <message>
      <source>Open test playback writer</source>
      <translation>開啟測試音訊寫入介面</translation>
    </message>
    <message>
      <source>Open the estimated response and correction in the editor. Nothing is saved or applied yet.</source>
      <translation>在編輯器中開啟估算響應及校正。目前不會儲存或套用任何內容。</translation>
    </message>
    <message>
      <source>Open update folder</source>
      <translation>開啟更新資料夾</translation>
    </message>
    <message>
      <source>Opening %1 setup...</source>
      <translation>正在開啟 %1 安裝程式...</translation>
      <extracomment>Cable setup launch progress. %1 is stable VB-CABLE name. Opening installer, not claim of successful installation.</extracomment>
    </message>
    <message>
      <source>Orange</source>
      <translation>橙色</translation>
    </message>
    <message>
      <source>Outdoor speaker</source>
      <translation>戶外喇叭</translation>
      <extracomment>Speaker designed for outdoor use; not an output device selector.</extracomment>
    </message>
    <message>
      <source>Output device</source>
      <translation>輸出裝置</translation>
    </message>
    <message>
      <source>Output device is no longer available</source>
      <translation>輸出裝置已不可用</translation>
    </message>
    <message>
      <source>Output has no volume channels</source>
      <translation>輸出沒有音量控制聲道</translation>
    </message>
    <message>
      <source>Output, buffering, appearance, language, startup and updates</source>
      <translation>輸出、緩衝、外觀、語言、啟動與更新</translation>
    </message>
    <message>
      <source>Overall output</source>
      <translation>整體輸出</translation>
    </message>
    <message>
      <source>Pale blue</source>
      <translation>淡藍</translation>
    </message>
    <message>
      <source>Pale green</source>
      <translation>淡綠</translation>
    </message>
    <message>
      <source>Palette</source>
      <translation>調色盤</translation>
    </message>
    <message>
      <source>Panel speaker</source>
      <translation>平板喇叭</translation>
      <extracomment>Panel-format speaker category, including planar/electrostatic models; not an application UI panel.</extracomment>
    </message>
    <message>
      <source>Paper</source>
      <translation>紙張</translation>
    </message>
    <message>
      <source>Parent directory</source>
      <translation>父目錄</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Paste</source>
      <translation>貼上</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Peak ceiling</source>
      <translation>峰值上限</translation>
    </message>
    <message>
      <source>Peak hold</source>
      <translation>峰值保持</translation>
    </message>
    <message>
      <source>Peak markers</source>
      <translation>峰值標記</translation>
    </message>
    <message>
      <source>Peaking filter</source>
      <translation>鐘形濾波器</translation>
      <extracomment>Bell-shaped parametric EQ filter centered at its frequency; this is not a peak/clipping indicator.</extracomment>
    </message>
    <message>
      <source>Phosphor</source>
      <translation>螢光綠</translation>
    </message>
    <message>
      <source>Piano</source>
      <translation>鋼琴</translation>
    </message>
    <message>
      <source>Pink</source>
      <translation>粉紅色</translation>
    </message>
    <message>
      <source>Pink noise</source>
      <translation>粉紅雜訊</translation>
    </message>
    <message>
      <source>Play quiet test audio and preview suggested playback EQ changes</source>
      <translation>播放低音量測試音訊並預覽建議的播放等化調整</translation>
    </message>
    <message>
      <source>Playback</source>
      <translation>播放</translation>
    </message>
    <message>
      <source>Playback monitor</source>
      <translation>播放監聽</translation>
    </message>
    <message>
      <source>Playback source</source>
      <translation>播放來源</translation>
    </message>
    <message>
      <source>Playback source device</source>
      <translation>播放來源裝置</translation>
    </message>
    <message>
      <source>Playing a logarithmic sweep from 20 Hz to 25 kHz</source>
      <translation>正在播放從 20 Hz 到 25 kHz 的對數掃頻</translation>
      <extracomment>Calibration worker progress while playing a logarithmic frequency sweep. Preserve the physical 20 Hz and 25 kHz bounds; do not change synthesis or sample rate.</extracomment>
    </message>
    <message>
      <source>Playing brown noise for about %1 seconds</source>
      <translation>正在播放布朗雜訊，約 %1 秒</translation>
    </message>
    <message>
      <source>Playing pink noise for about %1 seconds</source>
      <translation>正在播放粉紅雜訊，約 %1 秒</translation>
    </message>
    <message>
      <source>Playing quiet test audio. Stop if it is uncomfortable.</source>
      <translation>正在播放低音量測試音訊。如感到不適，請停止。</translation>
    </message>
    <message>
      <source>Playing white noise for about %1 seconds</source>
      <translation>正在播放白雜訊，約 %1 秒</translation>
    </message>
    <message>
      <source>Plug in your microphone to select a microphone profile</source>
      <translation>請連接麥克風以選擇麥克風設定檔</translation>
    </message>
    <message>
      <source>Plum</source>
      <translation>梅紫</translation>
    </message>
    <message>
      <source>Podcast</source>
      <translation>Podcast</translation>
    </message>
    <message>
      <source>Pop</source>
      <translation>流行</translation>
    </message>
    <message>
      <source>Portable PA speaker</source>
      <translation>可攜式擴聲喇叭</translation>
      <extracomment>Portable public-address/sound-reinforcement speaker; PA is not a country or personal assistant.</extracomment>
    </message>
    <message>
      <source>Post gain</source>
      <extracomment>Signal level adjustment after EQ processing, in dB; permits attenuation as well as amplification. Not financial profit.</extracomment>
      <translation>後級增益</translation>
    </message>
    <message>
      <source>Post gain after equalization</source>
      <translation>等化處理後的增益</translation>
    </message>
    <message>
      <source>Post gain value in decibels</source>
      <translation>後級增益值（分貝）</translation>
    </message>
    <message>
      <source>Presence</source>
      <translation>臨場感</translation>
    </message>
    <message>
      <source>Presence frequency</source>
      <translation>臨場感頻率</translation>
    </message>
    <message>
      <source>Preset name:</source>
      <translation>預設名稱：</translation>
    </message>
    <message>
      <source>Prevent changes to presets, EQ bands, post gain, and balance</source>
      <translation>防止變更預設、等化器頻段、後級增益及平衡</translation>
    </message>
    <message>
      <source>Preview</source>
      <translation>試聽</translation>
    </message>
    <message>
      <source>Preview is temporary. Closing the editor restores the previous correction.</source>
      <translation>試聽是暫時的。關閉編輯器會還原之前的校正。</translation>
    </message>
    <message>
      <source>Profile</source>
      <translation>設定檔</translation>
    </message>
    <message>
      <source>Profile details</source>
      <translation>設定檔詳細資訊</translation>
    </message>
    <message>
      <source>Profile exceeds the 1 MiB limit.</source>
      <translation>設定檔超過 1 MiB 限制。</translation>
    </message>
    <message>
      <source>Profile library exceeds 16 MiB.</source>
      <translation>設定檔資料庫超過 16 MiB。</translation>
    </message>
    <message>
      <source>Profile metadata is too long.</source>
      <translation>設定檔中繼資料過長。</translation>
    </message>
    <message>
      <source>Profile must be readable and smaller than 64 KiB.</source>
      <translation>設定檔必須可讀且小於 64 KiB。</translation>
    </message>
    <message>
      <source>Profiles apply immediately when selected.</source>
      <translation>選取設定檔後立即套用。</translation>
    </message>
    <message>
      <source>Profiles need 1–32 correction filters.</source>
      <translation>設定檔需要 1–32 個校正濾波器。</translation>
    </message>
    <message>
      <source>Published measurement sources: &lt;a href="https://www.spinorama.org/"&gt;Speaker measurements / EQ&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton serial calibration&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP serial calibration&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann microphone graphs&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 response graph&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;Amplifier measurements&lt;/a&gt;</source>
      <translation>已發布的測量來源： &lt;a href="https://www.spinorama.org/"&gt;喇叭測量 / 等化&lt;/a&gt; · &lt;a href="https://support.daytonaudio.com/microphonecalibrationtool"&gt;Dayton 依序號校正&lt;/a&gt; · &lt;a href="https://www.minidsp.com/products/acoustic-measurement/umik-1"&gt;miniDSP 依序號校正&lt;/a&gt; · &lt;a href="https://www.neumann.com/de-de/downloads/"&gt;Neumann 麥克風曲線&lt;/a&gt; · &lt;a href="https://docs.audio-technica.com/us/at2020_english.pdf"&gt;AT2020 響應曲線&lt;/a&gt; · &lt;a href="https://www.soundstagenetwork.com/index.php?Itemid=154&amp;amp;id=97&amp;amp;option=com_content&amp;amp;view=category"&gt;擴大機測量&lt;/a&gt;</translation>
    </message>
    <message>
      <source>Published profiles need an HTTPS measurement source.</source>
      <translation>已發布的設定檔需要 HTTPS 測量來源。</translation>
    </message>
    <message>
      <source>Published releases could not be checked. Use Open release downloads; downloaded installers are still detected locally.</source>
      <translation>無法檢查已發布的版本。請使用「開啟版本下載頁面」；已下載的安裝程式仍會在本機偵測。</translation>
      <extracomment>Manual update-check failure in the public EQ/Studio repositories. Tell the user to open the release-download page; already-downloaded installers are still detected locally. No claim of private releases, required GitHub login, automatic download or installation.</extracomment>
    </message>
    <message>
      <source>Published response and editable correction curves</source>
      <translation>已發布的響應及可編輯的校正曲線</translation>
    </message>
    <message>
      <source>Published update %1 is available. Open release downloads, then install over this version and reopen.</source>
      <translation>已發布的更新 %1 可用。開啟版本下載頁面，然後在此版本上直接安裝並重新開啟。</translation>
    </message>
    <message>
      <source>Published update %1 is available. Use Install update to download, verify and install it.</source>
      <translation>已發布的更新 %1 可用。使用「安裝更新」下載、驗證並安裝它。</translation>
    </message>
    <message>
      <source>Punchy Bass</source>
      <translation>有力低音</translation>
    </message>
    <message>
      <source>Purple</source>
      <translation>紫色</translation>
    </message>
    <message>
      <source>Quiet logarithmic sweep</source>
      <translation>低音量對數掃頻</translation>
    </message>
    <message>
      <source>Quit</source>
      <translation>結束</translation>
    </message>
    <message>
      <source>Quit %1 before uninstalling it.</source>
      <translation>解除安裝前請結束 %1。</translation>
      <extracomment>Running application blocks uninstall. %1 is stable product name. Quit means fully exit process, not close/hide window. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit %1 before updating. Closing the window keeps it running. No uninstall is needed.</source>
      <translation>更新前請結束 %1。關閉視窗後應用程式仍會繼續執行。無須解除安裝。</translation>
      <extracomment>Running application blocks update. %1 is stable SoundCurrent product name. Quit fully exits process; closing UI leaves it running. In-place updates do not require prior uninstall. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit SoundCurrent EQ</source>
      <translation>結束 SoundCurrent EQ</translation>
    </message>
    <message>
      <source>Quit any running SoundCurrent app before changing the shared driver. Removing one app keeps the driver if the other app still uses it.</source>
      <translation>變更共用驅動程式前，請結束所有正在執行的 SoundCurrent 應用程式。解除安裝其中一個應用程式時，若另一個仍在使用該驅動程式，則會保留驅動程式。</translation>
    </message>
    <message>
      <source>Quit any running equalizer before driver setup. When removing the last SoundCurrent app, its uninstaller offers VB-CABLE removal. Other software may also need the cable. Extra A/B cables are not bundled.</source>
      <translation>安裝驅動程式前，請結束所有正在執行的等化器。解除安裝最後一個 SoundCurrent 應用程式時，其解除安裝程式會提供移除 VB-CABLE 的選項。其他軟體也可能需要該虛擬音訊線。額外的 A/B 虛擬音訊線不包含在安裝套件中。</translation>
      <extracomment>Shared virtual cable notice: quit exits the equalizer, not just closes UI. Cable removal is offered when the other SoundCurrent app is absent; user confirmation remains required, silent app removal does not remove cable. A/B refers to separate extra virtual cables, not physical wires. Other software may depend on shared VB-CABLE. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Quit app</source>
      <extracomment>Exit the process and unload audio processing; closing the window alone keeps the app running.</extracomment>
      <translation>結束應用程式</translation>
    </message>
    <message>
      <source>Quit running SoundCurrent apps and wait for audio recovery to finish before changing the shared audio driver.</source>
      <translation>變更共用音訊驅動程式前，請結束正在執行的 SoundCurrent 應用程式，並等待音訊復原完成。</translation>
    </message>
    <message>
      <source>Quit the following before changing VB-CABLE: %1.</source>
      <translation>變更 VB-CABLE 前，請結束以下程式：%1。</translation>
    </message>
    <message>
      <source>R</source>
      <translation>R</translation>
    </message>
    <message>
      <source>R&amp;B</source>
      <translation>節奏藍調</translation>
    </message>
    <message>
      <source>Read audio endpoint</source>
      <translation>讀取音訊端點</translation>
    </message>
    <message>
      <source>Read audio endpoint ID</source>
      <translation>讀取音訊端點識別碼</translation>
    </message>
    <message>
      <source>Read audio endpoint name</source>
      <translation>讀取音訊端點名稱</translation>
    </message>
    <message>
      <source>Read audio endpoint properties</source>
      <translation>讀取音訊端點屬性</translation>
    </message>
    <message>
      <source>Read cable audio</source>
      <translation>讀取虛擬音訊線音訊</translation>
    </message>
    <message>
      <source>Read cable capture interface</source>
      <translation>取得虛擬音訊線擷取介面</translation>
    </message>
    <message>
      <source>Read cable packet size</source>
      <translation>讀取虛擬音訊線封包大小</translation>
    </message>
    <message>
      <source>Read default output ID</source>
      <translation>讀取預設輸出識別碼</translation>
    </message>
    <message>
      <source>Read default output endpoint</source>
      <translation>讀取預設輸出端點</translation>
    </message>
    <message>
      <source>Read microphone mix format</source>
      <translation>讀取麥克風混音格式</translation>
    </message>
    <message>
      <source>Read microphone packet size</source>
      <translation>讀取麥克風封包大小</translation>
    </message>
    <message>
      <source>Read microphone samples</source>
      <translation>讀取麥克風取樣值</translation>
    </message>
    <message>
      <source>Read next cable packet size</source>
      <translation>讀取虛擬音訊線下一個封包的大小</translation>
    </message>
    <message>
      <source>Read next microphone packet</source>
      <translation>讀取下一個麥克風封包</translation>
    </message>
    <message>
      <source>Read output buffer level</source>
      <translation>讀取輸出緩衝區填滿程度</translation>
    </message>
    <message>
      <source>Read output level</source>
      <translation>讀取輸出位準</translation>
    </message>
    <message>
      <source>Read output mute</source>
      <translation>讀取輸出靜音狀態</translation>
    </message>
    <message>
      <source>Read speaker level</source>
      <translation>讀取喇叭位準</translation>
    </message>
    <message>
      <source>Read speaker mix format</source>
      <translation>讀取喇叭混音格式</translation>
    </message>
    <message>
      <source>Read speaker mute</source>
      <translation>讀取喇叭靜音狀態</translation>
    </message>
    <message>
      <source>Read speaker render interface</source>
      <translation>取得喇叭播放介面</translation>
    </message>
    <message>
      <source>Read speaker volume</source>
      <translation>讀取喇叭音量</translation>
    </message>
    <message>
      <source>Read test playback padding</source>
      <translation>讀取測試播放緩衝區中的音訊影格數</translation>
    </message>
    <message>
      <source>Read virtual output mix format</source>
      <translation>讀取虛擬輸出混音格式</translation>
    </message>
    <message>
      <source>Recent places</source>
      <translation>最近開啟位置</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Red</source>
      <translation>紅色</translation>
    </message>
    <message>
      <source>Redo</source>
      <translation>重做</translation>
      <extracomment>Reapply the last undone text edit; does not reset the audio profile.</extracomment>
    </message>
    <message>
      <source>Redo last undone equalizer change</source>
      <translation>重做上一次復原的等化器變更</translation>
    </message>
    <message>
      <source>Reference comparisons include the source, room and reference microphone. They are not an isolated or certified microphone measurement.</source>
      <translation>參考比較包含聲源、房間及參考麥克風的影響，並非對麥克風單獨進行的測量或經認證的測量。</translation>
    </message>
    <message>
      <source>Refresh devices</source>
      <translation>重新整理裝置</translation>
    </message>
    <message>
      <source>Relative measurements include the speaker, room, and microphone response. The proposed changes are limited to 3 dB per measured frequency.

%1</source>
      <translation>相對測量包含喇叭、房間及麥克風的響應。建議調整在每個實測頻率上最多為 3 dB。

%1</translation>
    </message>
    <message>
      <source>Release cable audio</source>
      <translation>釋放虛擬音訊線音訊封包</translation>
    </message>
    <message>
      <source>Release microphone packet</source>
      <translation>釋放麥克風封包</translation>
    </message>
    <message>
      <source>Release speaker buffer</source>
      <translation>釋放喇叭緩衝區</translation>
    </message>
    <message>
      <source>Release test playback</source>
      <translation>釋放測試播放緩衝區</translation>
    </message>
    <message>
      <source>Remind me when updates are available or a restart is needed</source>
      <translation>有可用更新或需要重新啟動時提醒我</translation>
    </message>
    <message>
      <source>Remove VB-CABLE?</source>
      <translation>移除 VB-CABLE？</translation>
    </message>
    <message>
      <source>Remove point</source>
      <translation>移除控制點</translation>
    </message>
    <message>
      <source>Remove the shared VB-CABLE driver too? Other users, recording apps, or voice tools may need it. Confirm to open the official remover, then click Remove Driver. Decline to keep the cable and uninstall only SoundCurrent.</source>
      <translation>是否也移除共用的 VB-CABLE 驅動程式？其他使用者、錄音應用程式或語音工具可能需要它。確認以開啟官方解除安裝程式，然後點擊 Remove Driver。拒絕以保留音訊線纜並僅解除安裝 SoundCurrent。</translation>
    </message>
    <message>
      <source>Rename</source>
      <translation>重新命名(R)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Repair incomplete VB-CABLE installation</source>
      <translation>修復不完整的 VB-CABLE 安裝</translation>
    </message>
    <message>
      <source>Reset</source>
      <translation>重設</translation>
    </message>
    <message>
      <source>Reset accent</source>
      <translation>重設強調色</translation>
    </message>
    <message>
      <source>Reset enhancements</source>
      <translation>重設增強效果</translation>
    </message>
    <message>
      <source>Reset mic tone</source>
      <translation>重設麥克風音色</translation>
    </message>
    <message>
      <source>Reset to flat</source>
      <extracomment>Restore zero gain in all EQ bands. Does not mute playback.</extracomment>
      <translation>重設為平坦響應</translation>
    </message>
    <message>
      <source>Response data (*.txt *.csv *.frd *.cal)</source>
      <translation>響應資料 (*.txt *.csv *.frd *.cal)</translation>
    </message>
    <message>
      <source>Response exceeds 4096 points.</source>
      <translation>響應超過 4096 個點。</translation>
    </message>
    <message>
      <source>Response frequencies must increase, with finite bounded values.</source>
      <translation>響應頻率必須遞增，且數值必須有限並在範圍內。</translation>
    </message>
    <message>
      <source>Response has no usable audio range.</source>
      <translation>響應沒有可用的音訊範圍。</translation>
    </message>
    <message>
      <source>Response import</source>
      <translation>匯入響應</translation>
    </message>
    <message>
      <source>Response needs 2–4096 measured points.</source>
      <translation>響應需要 2–4096 個實測點。</translation>
    </message>
    <message>
      <source>Restart Windows before using VB-CABLE. Audio setup has completed, but the driver and its settings require a system restart.</source>
      <translation>使用 VB-CABLE 前請重新啟動 Windows。音訊設定已完成，但驅動程式及其設定需要重新啟動系統才能生效。</translation>
    </message>
    <message>
      <source>Restart Windows before using the equalizer or VB-CABLE settings. Audio driver changes need a system restart.</source>
      <translation>使用等化器或 VB-CABLE 設定前請重新啟動 Windows。音訊驅動程式變更需要重新啟動系統。</translation>
    </message>
    <message>
      <source>Restart now in the selected language and formats. Audio pauses briefly while the app restarts.</source>
      <translation>立即以所選語言和格式重新啟動。應用程式重新啟動期間，音訊會短暫中斷。</translation>
    </message>
    <message>
      <source>Restore Defaults</source>
      <translation>還原預設值</translation>
    </message>
    <message>
      <source>Restore the EQ setting you undid (%1)</source>
      <translation>重新套用您復原的等化設定 (%1)</translation>
    </message>
    <message>
      <source>Restore the previous EQ setting (Ctrl+Z)</source>
      <translation>還原上一次等化設定 (Ctrl+Z)</translation>
    </message>
    <message>
      <source>Retry</source>
      <translation>重試</translation>
    </message>
    <message>
      <source>Reverb damping</source>
      <translation>殘響阻尼</translation>
    </message>
    <message>
      <source>Reverb decay</source>
      <translation>殘響衰減時間</translation>
    </message>
    <message>
      <source>Review estimated profile</source>
      <translation>檢查估算設定檔</translation>
    </message>
    <message>
      <source>Right</source>
      <translation>右</translation>
    </message>
    <message>
      <source>Right-to-left test language</source>
      <translation>由右至左測試語言</translation>
    </message>
    <message>
      <source>Rock</source>
      <translation>搖滾</translation>
    </message>
    <message>
      <source>Room reverb</source>
      <translation>房間殘響</translation>
    </message>
    <message>
      <source>Rose</source>
      <translation>玫瑰</translation>
    </message>
    <message>
      <source>Sage</source>
      <translation>鼠尾草</translation>
    </message>
    <message>
      <source>Sand</source>
      <translation>沙色</translation>
    </message>
    <message>
      <source>Save</source>
      <translation>儲存</translation>
    </message>
    <message>
      <source>Save All</source>
      <translation>全部儲存</translation>
    </message>
    <message>
      <source>Save EQ preset</source>
      <translation>儲存等化器預設</translation>
    </message>
    <message>
      <source>Save as</source>
      <translation>另存新檔</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Save copy</source>
      <translation>儲存副本</translation>
    </message>
    <message>
      <source>Save image</source>
      <translation>儲存影像</translation>
    </message>
    <message>
      <source>Save modified profile?</source>
      <translation>儲存修改後的設定檔？</translation>
    </message>
    <message>
      <source>Save preset</source>
      <translation>儲存預設</translation>
    </message>
    <message>
      <source>Save profile</source>
      <translation>儲存設定檔</translation>
    </message>
    <message>
      <source>Save system response profile</source>
      <translation>儲存系統響應設定檔</translation>
    </message>
    <message>
      <source>Save your work and quit the running app before continuing. Closing its window keeps it running in the background.</source>
      <translation>繼續前請儲存工作並結束正在執行的應用程式。關閉視窗後，應用程式仍會在背景執行。</translation>
      <extracomment>Installer welcome second paragraph. Save work and fully quit running app before install/update; closing window hides UI while audio processing keeps running. Generic exit action, not a guessed untranslated Quit button caption. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Saved preset “%1”.</source>
      <translation>已儲存預設「%1」。</translation>
    </message>
    <message>
      <source>Scroll speed</source>
      <translation>捲動速度</translation>
    </message>
    <message>
      <source>Search brand, family, model or measurement conditions</source>
      <translation>搜尋品牌、系列、型號或測量條件</translation>
    </message>
    <message>
      <source>Second virtual cable for microphone EQ</source>
      <translation>用於麥克風等化的第二條虛擬線纜</translation>
    </message>
    <message>
      <source>Select all</source>
      <translation>全選</translation>
      <extracomment>Qt text-editing context-menu action; operates on text selection and clipboard, not files or audio processing.</extracomment>
    </message>
    <message>
      <source>Select band %1</source>
      <translation>選取頻段 %1</translation>
    </message>
    <message>
      <source>Select between one and eight known component responses.</source>
      <translation>請選取一至八個已知元件響應。</translation>
    </message>
    <message>
      <source>Select this band to edit frequency, gain, and Q</source>
      <translation>選取此頻段以編輯頻率、增益及 Q</translation>
    </message>
    <message>
      <source>Selected audio device is unavailable</source>
      <translation>所選音訊裝置不可用</translation>
    </message>
    <message>
      <source>Selected band</source>
      <extracomment>Currently selected frequency band in the equalizer.</extracomment>
      <translation>所選頻段</translation>
    </message>
    <message>
      <source>Selected band filter Q</source>
      <translation>所選頻段濾波器的品質因數 Q</translation>
    </message>
    <message>
      <source>Selected band frequency</source>
      <translation>所選頻段頻率</translation>
    </message>
    <message>
      <source>Selected band gain</source>
      <translation>所選頻段增益</translation>
    </message>
    <message>
      <source>Selected output device is no longer available</source>
      <translation>所選輸出裝置已不可用</translation>
    </message>
    <message>
      <source>Selected output was unplugged. Switched to automatic output.</source>
      <translation>所選輸出已中斷連線。已切換為自動選擇輸出。</translation>
    </message>
    <message>
      <source>Selected speakers are disconnected</source>
      <translation>所選喇叭已中斷連線</translation>
    </message>
    <message>
      <source>Separate quiet tones</source>
      <translation>分開的低音量音調</translation>
    </message>
    <message>
      <source>Set full speaker level for EQ</source>
      <translation>為等化器將喇叭位準設為最大值</translation>
    </message>
    <message>
      <source>Set output level</source>
      <translation>設定輸出位準</translation>
    </message>
    <message>
      <source>Set output mute</source>
      <translation>設定輸出靜音狀態</translation>
    </message>
    <message>
      <source>Set up %1 for %2.</source>
      <translation>為 %2 設定 %1。</translation>
    </message>
    <message>
      <source>Setting up the shared %1 driver...</source>
      <translation>正在設定共用的 %1 驅動程式...</translation>
      <extracomment>Native driver setup progress. %1 is stable SoundCurrent Audio name; shared means EQ and Studio share driver ownership, not network sharing. Not completion.</extracomment>
    </message>
    <message>
      <source>Settings</source>
      <translation>設定</translation>
    </message>
    <message>
      <source>Settings &amp;&amp; calibration</source>
      <translation>設定 &amp;&amp; 校正</translation>
    </message>
    <message>
      <source>Setup could not check the driver. You can retry with %1 in the app or Start menu.</source>
      <translation>安裝程式無法檢查驅動程式。您可以透過應用程式內或開始功能表中的 %1 重試。</translation>
    </message>
    <message>
      <source>Setup opens VB-Audio’s signed installer. Click Install Driver, then restart Windows before using the equalizer or VB-CABLE settings.</source>
      <translation>安裝程式會開啟 VB-Audio 已簽署的安裝程式。請按 Install Driver，然後重新啟動 Windows，再使用等化器或 VB-CABLE 設定。</translation>
      <extracomment>Missing-driver installer notice (check exit 10). Signed means digitally signed installer software. Install Driver is the exact external button caption and remains English. Restart Windows before using EQ or cable settings. AI contextual review; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shared and channel EQ exceed 96 filters; remove some channel filters</source>
      <translation>共用等化器和聲道等化器的濾波器總數超過 96；請刪除一些聲道濾波器</translation>
    </message>
    <message>
      <source>Shared audio driver removal did not finish. This app was kept so you can retry. Quit any running SoundCurrent app, then retry uninstalling.</source>
      <translation>共用音訊驅動程式未能完成移除。此應用程式已保留，以便重試。請結束所有正在執行的 SoundCurrent 應用程式，然後再次嘗試解除安裝。</translation>
      <extracomment>Native uninstall nonzero failure (excluding restart code 3010) aborts before app payload deletion so user can retry. Shared audio driver means EQ/Studio ownership, not network. Quit any running SoundCurrent apps, not necessarily both products; fully exit rather than hide UI. SoundCurrent is invariant. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Shortcut</source>
      <translation>捷徑</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Shorter intervals update levels more often and use more CPU; audio delivery may limit the actual rate</source>
      <translation>較短的間隔會更頻繁地更新位準，並消耗更多 CPU；音訊傳輸可能限制實際更新速率</translation>
    </message>
    <message>
      <source>Show EQ response graph</source>
      <translation>顯示 EQ 響應曲線</translation>
    </message>
    <message>
      <source>Show a falling peak hold line on each frequency level</source>
      <translation>在每個頻率位準上顯示逐漸下降的峰值保持線</translation>
    </message>
    <message>
      <source>Show advanced controls</source>
      <translation>顯示進階控制</translation>
    </message>
    <message>
      <source>Show chords</source>
      <translation>顯示和弦</translation>
    </message>
    <message>
      <source>Show date modified</source>
      <translation>顯示修改日期</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show hidden files</source>
      <translation>顯示隱藏檔案(H)</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Show now playing</source>
      <translation>顯示正在播放的內容</translation>
    </message>
    <message>
      <source>Show peak markers on frequency levels</source>
      <translation>在頻率位準上顯示峰值標記</translation>
    </message>
    <message>
      <source>Show quiet notes</source>
      <translation>顯示較弱的音符</translation>
    </message>
    <message>
      <source>Show saved custom profiles only.</source>
      <translation>僅顯示已儲存的自訂設定檔。</translation>
    </message>
    <message>
      <source>Show size</source>
      <translation>顯示大小</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Show type</source>
      <translation>顯示類型</translation>
      <extracomment>Whole file-list column visibility action. Show a filesystem size/type/modification-date column; not audio waveform size, effect type, or a date filter. Preserve full sentence grammar rather than joining Show to a noun.</extracomment>
    </message>
    <message>
      <source>Sidebar</source>
      <translation>側邊欄</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size</source>
      <translation>大小</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Size capture buffer</source>
      <translation>確定擷取緩衝區大小</translation>
    </message>
    <message>
      <source>Size output buffer</source>
      <translation>確定輸出緩衝區大小</translation>
    </message>
    <message>
      <source>Size test playback buffer</source>
      <translation>確定測試播放緩衝區大小</translation>
    </message>
    <message>
      <source>Sky</source>
      <translation>天空</translation>
    </message>
    <message>
      <source>Slate</source>
      <translation>石板灰</translation>
    </message>
    <message>
      <source>Small Speakers</source>
      <translation>小型喇叭</translation>
    </message>
    <message>
      <source>Smaller buffers reduce delay but may cause crackling. Automatic preserves Linux defaults and requests 40 ms on Windows. Devices may adjust the request. Apply briefly restarts active audio.</source>
      <translation>較小的緩衝可減少延遲，但可能產生爆音。自動模式保留 Linux 預設設定，並在 Windows 上要求 40 毫秒。裝置可能調整要求。套用設定會短暫重新啟動使用中的音訊。</translation>
    </message>
    <message>
      <source>Soft Treble</source>
      <translation>柔和高音</translation>
    </message>
    <message>
      <source>Sound enhancements</source>
      <translation>聲音增強</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is already present. With driver setup enabled, setup will register this app and keep the shared driver available for the other SoundCurrent app.</source>
      <translation>SoundCurrent Audio 已存在。若保持啟用驅動程式設定，安裝程式會註冊此應用程式，並保留共用驅動程式供另一個 SoundCurrent 應用程式使用。</translation>
    </message>
    <message>
      <source>SoundCurrent Audio is ready. Open the app and choose your speakers or headphones.</source>
      <translation>SoundCurrent Audio 已就緒。請開啟應用程式並選擇喇叭或耳機。</translation>
    </message>
    <message>
      <source>SoundCurrent Audio provides its own microphone route when installed. With VB-CABLE, simultaneous microphone and speaker EQ needs a separately installed second cable (A or B). Select that cable in recording apps. Automatic prefers the SoundCurrent route when available.</source>
      <translation>安裝後，SoundCurrent Audio 會提供自己的麥克風路由。使用 VB-CABLE 時，同時處理麥克風及喇叭等化需要另行安裝第二條線纜（A 或 B）。請在錄音應用程式中選擇該線纜。自動模式會優先使用可用的 SoundCurrent 路由。</translation>
    </message>
    <message>
      <source>SoundCurrent Audio routes playback through the app. Choose your physical speakers or headphones inside the app. Their hardware drivers are preserved.</source>
      <translation>SoundCurrent Audio 會透過此應用程式傳送播放的音訊。請在應用程式內選擇實際的喇叭或耳機。它們的硬體驅動程式會被保留。</translation>
    </message>
    <message>
      <source>SoundCurrent needs a virtual audio endpoint to route your playback, and it does not install one. Install a virtual-audio driver from the website of its maker, then restart Windows.</source>
      <translation>SoundCurrent 需要一個虛擬音訊端點來路由播放，且本身不會安裝。請從其製造商的網站安裝虛擬音訊驅動程式，然後重新啟動 Windows。</translation>
    </message>
    <message>
      <source>SoundCurrent sweep or tone measurement; relative to median; microphone EQ bypassed. Playback EQ may be included.</source>
      <translation>SoundCurrent 掃頻或音調量測；相對於中位數；已繞過麥克風等化。可能包含播放等化的影響。</translation>
      <extracomment>New authored provenance note. Measurement is relative to median response; microphone equalization bypassed; speaker playback equalization may be included. Preserve uncertainty and SoundCurrent identity.</extracomment>
    </message>
    <message>
      <source>SoundCurrent virtual output requires 48 kHz stereo float audio</source>
      <translation>SoundCurrent 虛擬輸出需要 48 kHz 立體聲浮點音訊</translation>
    </message>
    <message>
      <source>Soundbar</source>
      <translation>聲霸</translation>
      <extracomment>Integrated elongated speaker system commonly used with televisions.</extracomment>
    </message>
    <message>
      <source>Source</source>
      <translation>來源</translation>
    </message>
    <message>
      <source>Source: %1</source>
      <translation>來源：%1</translation>
      <extracomment>Published measurement source URL. %1 is verbatim source data, not a translated equipment identifier.</extracomment>
    </message>
    <message>
      <source>Speaker</source>
      <translation>喇叭</translation>
    </message>
    <message>
      <source>Speaker &amp;&amp; room calibration</source>
      <translation>喇叭 &amp;&amp; 房間校正</translation>
    </message>
    <message>
      <source>Speaker + room check</source>
      <translation>喇叭與房間檢查</translation>
    </message>
    <message>
      <source>Speaker and room measurement</source>
      <translation>喇叭及房間測量</translation>
    </message>
    <message>
      <source>Speaker filter is outside conservative bounds</source>
      <translation>喇叭濾波器超出保守範圍</translation>
    </message>
    <message>
      <source>Speaker manufacturer</source>
      <translation>喇叭製造商</translation>
    </message>
    <message>
      <source>Speaker model profile</source>
      <translation>喇叭型號設定檔</translation>
    </message>
    <message>
      <source>Speaker profile details</source>
      <translation>喇叭設定檔詳細資訊</translation>
    </message>
    <message>
      <source>Speaker profile resource is missing</source>
      <translation>缺少喇叭設定檔資源</translation>
    </message>
    <message>
      <source>Speaker type</source>
      <translation>喇叭類型</translation>
    </message>
    <message>
      <source>Speaker/amplifier model correction</source>
      <translation>喇叭/擴大機型號校正</translation>
    </message>
    <message>
      <source>Spectrogram</source>
      <translation>時頻譜圖</translation>
    </message>
    <message>
      <source>Spectrum</source>
      <translation>頻譜</translation>
    </message>
    <message>
      <source>Spinorama AutoEQ: correction gain is limited to %1 and Q to %2. Boosts below %3 are omitted. Your listening preset is added separately.</source>
      <translation>Spinorama AutoEQ：校正增益限制為 %1，Q 限制為 %2。低於 %3 的提升會省略。您的聆聽預設會另行疊加。</translation>
      <extracomment>Speaker correction safety policy. %1 is the signed gain limit including dB, %2 is the dimensionless Q limit, %3 is the minimum boost frequency including Hz. Listening preset EQ is summed separately and can exceed these correction-only bounds. Spinorama AutoEQ is a name.</extracomment>
    </message>
    <message>
      <source>Start cable capture</source>
      <translation>啟動虛擬音訊線音訊擷取</translation>
    </message>
    <message>
      <source>Start microphone recording</source>
      <translation>啟動麥克風錄音</translation>
    </message>
    <message>
      <source>Start quiet. Raise only if the microphone cannot hear the tones.</source>
      <translation>從低音量開始。僅在麥克風無法聽到音調時提高音量。</translation>
    </message>
    <message>
      <source>Start speaker output</source>
      <translation>啟動喇叭輸出</translation>
    </message>
    <message>
      <source>Start test playback</source>
      <translation>啟動測試音訊播放</translation>
    </message>
    <message>
      <source>Start when I sign in</source>
      <translation>登入時啟動</translation>
    </message>
    <message>
      <source>Startup</source>
      <translation>啟動</translation>
    </message>
    <message>
      <source>Steel</source>
      <translation>鋼灰</translation>
    </message>
    <message>
      <source>Step down</source>
      <translation>減少數值</translation>
      <extracomment>Decrease the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Step up</source>
      <translation>增加數值</translation>
      <extracomment>Increase the numeric spin-box value by one step; not physical movement.</extracomment>
    </message>
    <message>
      <source>Stereo</source>
      <translation>立體聲</translation>
    </message>
    <message>
      <source>Stereo width</source>
      <translation>立體聲寬度</translation>
    </message>
    <message>
      <source>Stone</source>
      <translation>石色</translation>
    </message>
    <message>
      <source>Stop the microphone calibration before changing the audio driver.</source>
      <translation>變更音訊驅動程式前請停止麥克風校正。</translation>
    </message>
    <message>
      <source>Stop tones</source>
      <translation>停止音調</translation>
    </message>
    <message>
      <source>Studio profile has an invalid boolean field</source>
      <translation>Studio 設定檔包含無效的布林欄位</translation>
      <extracomment>Saved Studio setup requires a JSON true/false field. Wrong type or missing value is rejected; do not confuse this with an audio level or textual yes/no preference.</extracomment>
    </message>
    <message>
      <source>Studio profile has an invalid numeric field</source>
      <translation>Studio 設定檔包含無效的數值欄位</translation>
      <extracomment>Saved Studio setup numeric field is wrong type, nonfinite or outside its supported range. JSON numbers use invariant syntax; do not reinterpret them according to the interface locale.</extracomment>
    </message>
    <message>
      <source>Subtract known measured responses from a measured chain response, then review the estimated correction.</source>
      <translation>從完整鏈路響應中減去已知的實測響應，然後檢查估算校正。</translation>
    </message>
    <message>
      <source>Suggested EQ applied. Use Save preset to keep it.</source>
      <translation>已套用建議的等化設定。使用「儲存預設」可保留它。</translation>
    </message>
    <message>
      <source>Suggested changes to the playback EQ</source>
      <translation>建議的播放等化調整</translation>
    </message>
    <message>
      <source>Surround speaker</source>
      <translation>環繞喇叭</translation>
      <extracomment>Speaker used for surround audio channels; not an app surround-mode toggle.</extracomment>
    </message>
    <message>
      <source>System accent color</source>
      <translation>系統強調色</translation>
    </message>
    <message>
      <source>System response profile editor opened. Saved profiles are available in the equipment library.</source>
      <translation>已開啟系統響應設定檔編輯器。儲存的設定檔可在設備資料庫中找到。</translation>
    </message>
    <message>
      <source>System volume</source>
      <translation>系統音量</translation>
    </message>
    <message>
      <source>TV Dialogue</source>
      <translation>電視對白</translation>
    </message>
    <message>
      <source>Teal</source>
      <translation>青綠色</translation>
    </message>
    <message>
      <source>Test level</source>
      <translation>測試位準</translation>
    </message>
    <message>
      <source>Test level is outside the allowed range</source>
      <translation>測試位準超出允許範圍</translation>
    </message>
    <message>
      <source>That spot is too close to an existing band. Drag that band instead.</source>
      <translation>該位置離現有頻段太近。請改為拖曳該頻段。</translation>
    </message>
    <message>
      <source>The VB-CABLE package is missing. Repair the SoundCurrent installation.</source>
      <translation>缺少 VB-CABLE 套件。請修復 SoundCurrent 安裝。</translation>
      <extracomment>The bundled official VB-CABLE ZIP is absent. Repair the SoundCurrent app installation; do not change speakers or cable hardware.</extracomment>
    </message>
    <message>
      <source>The audio processor stopped unexpectedly.</source>
      <translation>音訊處理器意外停止。</translation>
    </message>
    <message>
      <source>The audio readiness helper is missing. Repair the SoundCurrent installation.</source>
      <translation>音訊就緒檢查助手缺失。請修復 SoundCurrent 安裝。</translation>
    </message>
    <message>
      <source>The custom library holds up to 256 profiles.</source>
      <translation>自訂資料庫最多可儲存 256 個設定檔。</translation>
    </message>
    <message>
      <source>The downloaded installer changed after it was verified. Nothing was installed.</source>
      <translation>下載的安裝程式在驗證後發生了變更。未安裝任何內容。</translation>
    </message>
    <message>
      <source>The downloaded installer does not match the release's published checksum and was deleted. Nothing was installed.</source>
      <translation>下載的安裝程式與發行版本公布的檢查碼不一致，已刪除。未安裝任何內容。</translation>
    </message>
    <message>
      <source>The downloaded installer has an invalid digital signature and was deleted. Nothing was installed.</source>
      <translation>下載的安裝程式數位簽章無效，已刪除。未安裝任何內容。</translation>
    </message>
    <message>
      <source>The driver manager is not signed. Install a signed SoundCurrent release.</source>
      <translation>驅動程式管理器未簽章。請安裝已簽章的 SoundCurrent 版本。</translation>
    </message>
    <message>
      <source>The driver package is incomplete or Windows cannot verify its signature.</source>
      <translation>驅動程式套件不完整，或 Windows 無法驗證其簽章。</translation>
    </message>
    <message>
      <source>The equalizer already has the most bands (%1).</source>
      <translation>等化器的頻段數已達上限（%1）。</translation>
    </message>
    <message>
      <source>The incomplete VB-CABLE installation was removed. Restart Windows, open %1 again, click Install Driver, then restart once more.</source>
      <translation>不完整的 VB-CABLE 安裝已移除。請重新啟動 Windows，再次開啟 %1，點擊 Install Driver，然後再重新啟動一次。</translation>
    </message>
    <message>
      <source>The installer could not be started. Open the update folder and run it after you quit.</source>
      <translation>無法啟動安裝程式。請開啟更新資料夾，並在結束後執行它。</translation>
    </message>
    <message>
      <source>The route-preserving setup helper is missing.</source>
      <translation>缺少用於保留音訊路由的設定輔助程式。</translation>
      <extracomment>The installed executable that preserves prior default audio routing while launching driver setup is missing. Route refers to audio endpoints, not navigation/network routing.</extracomment>
    </message>
    <message>
      <source>The shared driver manager is missing. Repair the app installation.</source>
      <translation>共用驅動程式管理器缺失。請修復應用程式安裝。</translation>
    </message>
    <message>
      <source>The update could not be saved in the update folder. Nothing was installed.</source>
      <translation>無法將更新儲存到更新資料夾。未安裝任何內容。</translation>
    </message>
    <message>
      <source>The update could not be verified because its published checksum is missing. Nothing was installed.</source>
      <translation>由於缺少已公布的檢查碼，無法驗證更新。未安裝任何內容。</translation>
    </message>
    <message>
      <source>The update download did not finish. Nothing was installed.</source>
      <translation>更新下載未完成。未安裝任何內容。</translation>
    </message>
    <message>
      <source>The update response was invalid. No installer was opened.</source>
      <translation>更新響應無效。未開啟任何安裝程式。</translation>
    </message>
    <message>
      <source>The update's release signature is missing or invalid. Nothing was installed.</source>
      <translation>更新的發行簽章遺失或無效。未安裝任何內容。</translation>
    </message>
    <message>
      <source>Theme</source>
      <translation>主題</translation>
    </message>
    <message>
      <source>Theme default</source>
      <translation>主題預設</translation>
    </message>
    <message>
      <source>This imports measured RESPONSE, not already-inverted EQ gains. Confirm equipment type. Absolute SPL needs normalization before import.</source>
      <translation>這裡匯入的是實測響應，而非已經反向轉換的等化器增益。請確認設備類型。絕對聲壓位準 SPL 需要在匯入前正規化。</translation>
    </message>
    <message>
      <source>This is an estimated residual, not a certified equipment measurement. Any unknown room, microphone, clothing, placement or interface response remains included. Published curves may not match your setup. Do not correct deep nulls or unmeasured frequencies.</source>
      <translation>這是估算的剩餘響應，並非經認證的設備量測。房間、麥克風、衣物、位置或介面的未知影響仍包含在內。公開曲線可能與您的系統不符。請勿校正深度抵消或未量測的頻率。</translation>
    </message>
    <message>
      <source>This profile has changed. Save a custom copy before leaving?</source>
      <translation>此設定檔已變更。離開前儲存自訂副本？</translation>
    </message>
    <message>
      <source>Timed out waiting for the equalizer sink: %1</source>
      <translation>等待等化器輸出節點逾時：%1</translation>
    </message>
    <message>
      <source>Too little test audio reached the microphone. Move it closer or raise the test level slightly.</source>
      <translation>到達麥克風的測試音訊太弱。請將麥克風移近或稍微提高測試位準。</translation>
    </message>
    <message>
      <source>Too many Studio channel filters</source>
      <translation>Studio 聲道中的濾波器過多</translation>
      <extracomment>Per-channel EQ filter count exceeds 64; unchanged processing bound.</extracomment>
    </message>
    <message>
      <source>Too many Studio routes</source>
      <translation>Studio 音訊連接過多</translation>
      <extracomment>Saved audio routing edge count exceeds channel-count squared.</extracomment>
    </message>
    <message>
      <source>Touring PA speaker</source>
      <translation>巡演擴聲喇叭</translation>
      <extracomment>Professional sound-reinforcement speaker for touring/live events, distinct from portable PA.</extracomment>
    </message>
    <message>
      <source>Transient markers</source>
      <translation>瞬態標記</translation>
    </message>
    <message>
      <source>Translation coverage: %1 of %2 messages. Missing translations use English. Language packs are unverified and await native-speaker review.</source>
      <translation>翻譯涵蓋率：%1 / %2 則訊息。缺少翻譯的訊息使用英文。語言套件尚未驗證，等待母語使用者審閱。</translation>
    </message>
    <message>
      <source>Treble Detail</source>
      <translation>高音細節</translation>
    </message>
    <message>
      <source>Tuner</source>
      <translation>調音器</translation>
    </message>
    <message>
      <source>Turn equalizer off</source>
      <translation>關閉等化器</translation>
    </message>
    <message>
      <source>Turn equalizer on</source>
      <translation>開啟等化器</translation>
    </message>
    <message>
      <source>Turn measured response data into a correction curve.</source>
      <translation>將量測的響應資料轉換為校正曲線。</translation>
    </message>
    <message>
      <source>Turn on the equalizer or microphone EQ before previewing.</source>
      <translation>試聽前，請先開啟等化器或麥克風等化。</translation>
    </message>
    <message>
      <source>Type</source>
      <translation>類型</translation>
    </message>
    <message>
      <source>Ukulele</source>
      <translation>烏克麗麗</translation>
    </message>
    <message>
      <source>Unclassified equipment</source>
      <translation>未分類設備</translation>
      <extracomment>Equipment taxonomy has no more specific classification; not an error, missing device, or user permission status.</extracomment>
    </message>
    <message>
      <source>Undo</source>
      <extracomment>Reverse the previous editable setting change.</extracomment>
      <translation>復原</translation>
    </message>
    <message>
      <source>Undo last equalizer change</source>
      <translation>復原上一次等化器變更</translation>
    </message>
    <message>
      <source>Uninstall</source>
      <translation>解除安裝</translation>
      <extracomment>Windows Start-menu shortcut action removing this application. Distinct from Quit or closing the UI. Driver removal remains optional shared-driver policy.</extracomment>
    </message>
    <message>
      <source>Unknown</source>
      <translation>未知</translation>
      <extracomment>Qt fallback file chooser caption. Navigation refers to folders/files, never audio playback or signal routing. User filenames and paths must remain unchanged.</extracomment>
    </message>
    <message>
      <source>Unlock EQ</source>
      <translation>解除等化器鎖定</translation>
    </message>
    <message>
      <source>Unlock controls and finish measurement before editing profiles.</source>
      <translation>編輯設定檔前請解除控制鎖定並完成測量。</translation>
    </message>
    <message>
      <source>Unmute speaker for EQ</source>
      <translation>為等化器取消喇叭靜音</translation>
    </message>
    <message>
      <source>Unsupported Studio profile schema</source>
      <translation>不支援的 Studio 設定檔格式</translation>
      <extracomment>Saved Studio setup schema/version or required top-level structure is unsupported. This is a file format, not a visual theme or room calibration profile.</extracomment>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3).</source>
      <translation>不支援的設備設定檔格式版本（應為 2/3）。</translation>
    </message>
    <message>
      <source>Unsupported equipment profile schema (expected 2/3/4).</source>
      <translation>不支援的設備設定檔結構描述（應為 2/3/4）。</translation>
    </message>
    <message>
      <source>Unsupported filter type.</source>
      <translation>不支援的濾波器類型。</translation>
    </message>
    <message>
      <source>Unsupported microphone channel layout</source>
      <translation>不支援的麥克風聲道配置</translation>
    </message>
    <message>
      <source>Unsupported recording format</source>
      <translation>不支援此錄音格式</translation>
    </message>
    <message>
      <source>Unsupported speaker channel layout or sample rate</source>
      <translation>不支援此喇叭聲道配置或取樣率</translation>
    </message>
    <message>
      <source>Unsupported speaker mix sample format</source>
      <translation>不支援此喇叭混音取樣格式</translation>
    </message>
    <message>
      <source>Unsupported speaker profile schema</source>
      <translation>不支援的喇叭設定檔格式版本</translation>
    </message>
    <message>
      <source>Update</source>
      <translation>更新</translation>
      <extracomment>Button opening the official software-release downloads. Does not refresh audio data or install automatically.</extracomment>
    </message>
    <message>
      <source>Update %1 is downloaded and verified: %2.</source>
      <translation>更新 %1 已下載並驗證：%2。</translation>
    </message>
    <message>
      <source>Update %1 is downloaded: %2. Quit, install over the existing app, then reopen.</source>
      <translation>更新 %1 已下載：%2。請結束，在現有應用程式上直接安裝，然後重新開啟。</translation>
    </message>
    <message>
      <source>Update %1 is signed with the SoundCurrent release key and matches its published checksums.

%2 will quit and the installer will open. Install now?</source>
      <translation>更新 %1 已使用 SoundCurrent 發行金鑰簽署，且與其公布的檢查碼一致。

%2 將結束並開啟安裝程式。要立即安裝嗎？</translation>
    </message>
    <message>
      <source>Update download folder</source>
      <translation>更新下載資料夾</translation>
    </message>
    <message>
      <source>Use a quiet room. Measures speakers, room, and microphone together; results include the mic response.</source>
      <translation>請使用安靜的房間。同時測量喇叭、房間及麥克風；結果包含麥克風響應。</translation>
    </message>
    <message>
      <source>Use an imported measurement of the complete chain. Select only measured component responses that were part of that chain. Correction EQ filters are never subtracted.</source>
      <translation>使用匯入的完整鏈路量測。僅選取該鏈路中元件的實測響應。絕不會減去校正濾波器。</translation>
    </message>
    <message>
      <source>Use system language</source>
      <translation>使用系統語言</translation>
    </message>
    <message>
      <source>Use system locale</source>
      <extracomment>Use the operating system regional number/date formatting settings; independent of interface language.</extracomment>
      <translation>使用系統區域設定</translation>
    </message>
    <message>
      <source>Use the selected profile for this equipment.</source>
      <translation>為此設備使用選取的設定檔。</translation>
    </message>
    <message>
      <source>Use without a virtual audio driver: choose a spare output with nothing connected, set to 48 kHz. Anything plugged into it also plays the unprocessed sound.</source>
      <translation>不需虛擬音訊驅動程式即可使用：選擇一個未連接任何裝置且設定為 48 kHz 的閒置輸出。插入該輸出的任何裝置也會播放未經處理的聲音。</translation>
    </message>
    <message>
      <source>User imported relative frequency response; specify microphone orientation / serial, or speaker measurement conditions before use.</source>
      <translation>使用者匯入的相對頻率響應；使用前請註明麥克風朝向 / 序號或喇叭量測條件。</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>User-created profile</source>
      <translation>使用者建立的設定檔</translation>
      <extracomment>App-authored editable defaults or provenance for a newly created/imported profile or explicitly saved copy. Existing saved/imported metadata remains verbatim. Never translate filenames, hashes or source IDs substituted for placeholders.</extracomment>
    </message>
    <message>
      <source>VB-CABLE has a driver record but no usable audio endpoints. Setup offers repair: remove the driver, restart, reinstall, and restart again.</source>
      <translation>VB-CABLE 已有驅動程式記錄，但沒有可用的音訊端點。安裝程式提供修復選項：解除安裝驅動程式、重新啟動電腦、重新安裝，然後再次重新啟動電腦。</translation>
      <extracomment>Incomplete driver registration notice (check exit 11). Audio endpoints mean Windows playback/recording devices. Preserve two computer restarts and the remove/reinstall order. Not a claim that repair completed. VB-CABLE is invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE is already installed. If it was just installed or updated, restart Windows before using the equalizer or VB-CABLE settings. Otherwise, select your speakers in SoundCurrent.</source>
      <translation>VB-CABLE 已安裝。如果剛安裝或更新，請在使用等化器或 VB-CABLE 設定前重新啟動 Windows。否則，請在 SoundCurrent 中選擇喇叭。</translation>
    </message>
    <message>
      <source>VB-CABLE is already present. It will be reused. SoundCurrent restores your normal output when switched off or when you use %1.</source>
      <translation>VB-CABLE 已存在，將繼續使用。停用 SoundCurrent 的等化器或使用 %1 時，會恢復一般輸出。</translation>
    </message>
    <message>
      <source>VB-CABLE is not installed. Open "%1", then restart Windows before opening the cable settings.</source>
      <translation>VB-CABLE 未安裝。請開啟 "%1"，然後重新啟動 Windows，再開啟音訊線纜設定。</translation>
    </message>
    <message>
      <source>VB-CABLE is not present. Restart Windows if requested, then retry audio setup.</source>
      <translation>VB-CABLE 不存在。如果提示需要重新啟動，請重新啟動 Windows，然後重試音訊設定。</translation>
    </message>
    <message>
      <source>VB-CABLE is still present. If removal requested a restart, restart Windows and retry SoundCurrent uninstall; otherwise finish Remove Driver in the official setup.</source>
      <translation>VB-CABLE 仍然存在。如果移除時提示需要重新啟動，請重新啟動 Windows，然後重試解除安裝 SoundCurrent；否則，請在官方安裝程式中完成 Remove Driver 操作。</translation>
    </message>
    <message>
      <source>VB-CABLE package checksum mismatch. Repair the installation.</source>
      <translation>VB-CABLE 套件檢查碼不符。請修復安裝。</translation>
      <extracomment>The bundled ZIP SHA-256 differs from the pinned official package checksum. It is rejected before extraction/execution. This is file integrity, not audio level or signal quality.</extracomment>
    </message>
    <message>
      <source>VB-CABLE removal did not finish. This app was kept so you can retry.</source>
      <translation>VB-CABLE 未能完成移除。此應用程式已保留，以便重試。</translation>
      <extracomment>Cable uninstall nonzero failure excluding restart code 3010 aborts before app payload deletion. App retained for retry. NSIS caller appends newline and actual helper output as $1; never put runtime variables in translations. VB-CABLE invariant. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE routes playback through the app. Choose speakers inside SoundCurrent. VB-CABLE is VB-Audio donationware: https://vb-cable.com — donations are welcome.</source>
      <translation>VB-CABLE 將播放音訊路由至應用程式處理。請在 SoundCurrent 中選擇喇叭。VB-CABLE 是 VB-Audio 透過捐款支持的軟體：https://vb-cable.com — 歡迎捐款。</translation>
      <extracomment>Cable audio page routing and donation notice. Software routes system playback through SoundCurrent to physical output selected inside app. Donationware means supported by voluntary donations, not mandatory payment. Preserve VB-CABLE twice, SoundCurrent, VB-Audio and exact donation URL. Contextual AI review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>VB-CABLE settings</source>
      <translation>VB-CABLE 設定</translation>
    </message>
    <message>
      <source>VB-CABLE settings could not open. Restart Windows if the driver was just installed or updated, then try again.</source>
      <translation>無法開啟 VB-CABLE 設定。如果剛安裝或更新驅動程式，請重新啟動 Windows，然後重試。</translation>
    </message>
    <message>
      <source>VB-CABLE setup finished. Restart Windows now before using the equalizer or VB-CABLE settings. Your prior audio defaults were preserved where still available.</source>
      <translation>VB-CABLE 設定已完成。請立即重新啟動 Windows，再使用等化器或 VB-CABLE 設定。先前仍可用的預設音訊裝置已保留。</translation>
    </message>
    <message>
      <source>VB-CABLE setup requires a Windows restart. Restart before using the equalizer or opening VB-CABLE settings.</source>
      <translation>VB-CABLE 設定需要重新啟動 Windows。請在使用等化器或開啟 VB-CABLE 設定之前重新啟動。</translation>
    </message>
    <message>
      <source>VB-CABLE setup was cancelled or did not finish (code %1). SoundCurrent was retained for retry.</source>
      <translation>VB-CABLE 設定已取消或未完成（代碼 %1）。SoundCurrent 仍保持安裝，可重試。</translation>
    </message>
    <message>
      <source>VB-CABLE still has no usable playback/recording endpoints. Complete Remove Driver in the official setup, restart Windows, then open %1 again to reinstall. Windows Sound settings must have CABLE Input and CABLE Output enabled.</source>
      <translation>VB-CABLE 仍沒有可用的播放或錄音裝置。請在官方安裝程式中完成 Remove Driver，重新啟動 Windows，然後再次開啟 %1 以重新安裝驅動程式。必須在 Windows 音效設定中啟用 CABLE Input 和 CABLE Output。</translation>
    </message>
    <message>
      <source>VB-CABLE volume configuration is incomplete (code %1). SoundCurrent remains installed. Open Audio driver setup with administrator approval, then restart Windows.</source>
      <translation>VB-CABLE 音量設定尚未完成（代碼 %1）。SoundCurrent 仍保持安裝狀態。請取得系統管理員核准後開啟音訊驅動程式設定，然後重新啟動 Windows。</translation>
    </message>
    <message>
      <source>VB-CABLE was kept because the other SoundCurrent app is installed. Remove it with the last app if no other software needs it.</source>
      <translation>由於另一個 SoundCurrent 應用程式仍已安裝，VB-CABLE 已保留。如果其他軟體不需要它，請在解除安裝最後一個應用程式時移除它。</translation>
    </message>
    <message>
      <source>Vectorscope</source>
      <translation>向量示波器</translation>
    </message>
    <message>
      <source>View</source>
      <translation>檢視</translation>
    </message>
    <message>
      <source>Viola</source>
      <translation>中提琴</translation>
    </message>
    <message>
      <source>Violin</source>
      <translation>小提琴</translation>
    </message>
    <message>
      <source>Vocal Focus</source>
      <translation>人聲突出</translation>
    </message>
    <message>
      <source>Voice</source>
      <translation>人聲</translation>
    </message>
    <message>
      <source>Waiting for a microphone.</source>
      <translation>等待麥克風。</translation>
    </message>
    <message>
      <source>Warm</source>
      <translation>溫暖</translation>
    </message>
    <message>
      <source>Warmth</source>
      <translation>溫暖感</translation>
    </message>
    <message>
      <source>Waveform</source>
      <translation>波形</translation>
    </message>
    <message>
      <source>Where Windows sends sound for processing: SoundCurrent Audio or another virtual audio driver. It must use 48 kHz and is hidden from the output list while selected.</source>
      <translation>Windows 將聲音傳送到此處進行處理：SoundCurrent Audio 或其他虛擬音訊驅動程式。它必須使用 48 kHz，且在選取期間會從輸出清單中隱藏。</translation>
    </message>
    <message>
      <source>White noise</source>
      <translation>白雜訊</translation>
    </message>
    <message>
      <source>Whole listening system</source>
      <translation>完整聆聽系統</translation>
      <extracomment>New editable calibration profile family; combined speaker, amplifier, microphone and room, not isolated speaker response. Translate only on creation, preserve loaded metadata.</extracomment>
    </message>
    <message>
      <source>Width</source>
      <translation>寬度</translation>
    </message>
    <message>
      <source>Windows audio COM unavailable</source>
      <translation>Windows 音訊 COM 無法使用</translation>
    </message>
    <message>
      <source>Windows could not verify the VB-Audio executable signature.</source>
      <translation>Windows 無法驗證 VB-Audio 執行檔的簽章。</translation>
      <extracomment>Windows Authenticode did not report a valid signature for the vendor executable. No claim is made about why verification failed; no instruction to bypass verification.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record but no usable cable endpoints. First check that CABLE Input and CABLE Output are enabled in Windows Sound settings. To reinstall: click Remove Driver in the official setup that opens next, restart Windows, then open %1 in the app again and click Install Driver. Restart once more before playing audio through SoundCurrent. Removing this shared cable affects other apps that use it.</source>
      <translation>Windows 中存在 VB-CABLE 驅動程式記錄，但沒有可用的虛擬音訊線端點。請先檢查 Windows 音效設定中的 CABLE Input 和 CABLE Output 是否已啟用。若要重新安裝，請在接下來開啟的官方安裝程式中按 Remove Driver，重新啟動 Windows，然後在應用程式中再次開啟 %1 並按 Install Driver。透過 SoundCurrent 播放音訊之前，請再重新啟動一次。移除此共用虛擬音訊線會影響使用它的其他應用程式。</translation>
      <extracomment>Pre-repair modal, before official driver installer is opened. Existing driver record but endpoints unavailable; first check Windows endpoint enablement. Remove Driver and Install Driver are exact English external buttons. %1 is actual localized Audio driver setup button inside app, not English Start-menu shortcut. Preserve removal -&gt; Windows restart -&gt; app setup -&gt; reinstall -&gt; second restart, then audio playback; affects other users of shared cable. No claim removal already happened. AI contextual review only; native review unverified.</extracomment>
    </message>
    <message>
      <source>Windows has a VB-CABLE driver record, but its playback or recording endpoint is unavailable. If you have already restarted, open %1 to repair it. Enable CABLE Input and CABLE Output in Windows Sound settings if they are disabled.</source>
      <translation>Windows 有 VB-CABLE 驅動程式記錄，但其播放或錄音端點無法使用。如果已重新啟動，請開啟 %1 進行修復。如果 CABLE Input 和 CABLE Output 已停用，請在 Windows 音效設定中啟用它們。</translation>
    </message>
    <message>
      <source>Windows will request administrator approval for the signed driver manager. Setup will tell you if a restart is required.</source>
      <translation>Windows 將為已簽署的驅動程式管理工具要求系統管理員核准。安裝程式會告知您是否需要重新啟動。</translation>
    </message>
    <message>
      <source>Wine</source>
      <translation>酒紅</translation>
    </message>
    <message>
      <source>Write speaker buffer</source>
      <translation>寫入喇叭緩衝區</translation>
    </message>
    <message>
      <source>Write test playback</source>
      <translation>寫入用於播放的測試音訊</translation>
    </message>
    <message>
      <source>Yes</source>
      <translation>是</translation>
    </message>
    <message>
      <source>Yes to All</source>
      <translation>全部是</translation>
    </message>
    <message>
      <source>Zero turns each effect off. These listening effects apply to speaker playback, not microphone correction.</source>
      <translation>零值會關閉各項音效。這些聆聽音效套用於喇叭播放，不用於麥克風校正。</translation>
    </message>
  </context>
</TS>