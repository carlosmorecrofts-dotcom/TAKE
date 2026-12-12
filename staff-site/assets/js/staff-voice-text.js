// What the staff app says out loud (and shows as a note), and the words of its
// Sound & voice settings, in TAKE's 11 languages. {id} {name} {m} {date} {items} are filled in.
window.TAKE_SV_TEXT = {
  en: {
    newOrder: 'New order {id} for {name}. {items}.', newBooking: 'New booking {id} from {name}.', paid: 'Booking {id} for {name} is paid.',
    orderWait: 'Order {id} for {name} is waiting {m} minutes. Please start cooking.', orderReady: 'Order {id} for {name} is ready and not collected yet.',
    request: 'New request, booking {id} for {name}, is waiting for an answer.', checkPay: 'Please check the payment for booking {id} for {name}.',
    handOver: 'Hand over today: booking {id} for {name}.', late: 'Late return: booking {id} for {name} was due back on {date}. Please message them.',
    dueToday: 'Due back today: booking {id} for {name}.', voiceOn: 'Voice on. I will read new orders and remind you.', test: 'This is the TAKE staff voice.',
    title: 'Sound and voice', sound: 'Sound', soundOn: 'Play a sound for new orders and bookings', volume: 'Volume', low: 'Low', medium: 'Medium', loud: 'Loud',
    tone: 'Tone', chime: 'Chime', bell: 'Bell', beep: 'Beep', ring: 'Ring again on the kitchen screen while an order waits', off: 'Off', every30: 'Every 30 seconds', every60: 'Every minute', every120: 'Every 2 minutes',
    voice: 'Voice', voiceOnL: 'Read orders and reminders out loud', lang: 'Speak in', appLang: 'The app language', english: 'English', who: 'Voice',
    autoVoice: 'Best for the language', speed: 'Speed', slow: 'Slow', normal: 'Normal', fast: 'Fast', announce: 'Read out', aOrders: 'New orders', aBookings: 'New bookings and payments',
    aRemind: 'Reminders (waiting orders, hand-overs, late returns)', testSound: 'Test sound', testVoice: 'Test voice', save: 'Save', close: 'Close', saved: 'Saved on this device.', btn: 'Sound & voice'
  },
  id: {
    newOrder: 'Pesanan baru {id} untuk {name}. {items}.', newBooking: 'Pemesanan baru {id} dari {name}.', paid: 'Pemesanan {id} untuk {name} sudah dibayar.',
    orderWait: 'Pesanan {id} untuk {name} sudah menunggu {m} menit. Silakan mulai memasak.', orderReady: 'Pesanan {id} untuk {name} sudah siap dan belum diambil.',
    request: 'Permintaan baru, pemesanan {id} untuk {name}, menunggu jawaban.', checkPay: 'Silakan cek pembayaran untuk pemesanan {id} atas nama {name}.',
    handOver: 'Serahkan hari ini: pemesanan {id} untuk {name}.', late: 'Terlambat kembali: pemesanan {id} untuk {name} seharusnya kembali pada {date}. Silakan hubungi mereka.',
    dueToday: 'Kembali hari ini: pemesanan {id} untuk {name}.', voiceOn: 'Suara aktif. Saya akan membacakan pesanan baru dan mengingatkan Anda.', test: 'Ini suara staf TAKE.',
    title: 'Suara dan ucapan', sound: 'Suara', soundOn: 'Bunyikan suara untuk pesanan dan pemesanan baru', volume: 'Volume', low: 'Pelan', medium: 'Sedang', loud: 'Keras',
    tone: 'Nada', chime: 'Lonceng lembut', bell: 'Bel', beep: 'Bip', ring: 'Bunyikan lagi di layar dapur selama pesanan menunggu', off: 'Mati', every30: 'Setiap 30 detik', every60: 'Setiap menit', every120: 'Setiap 2 menit',
    voice: 'Ucapan', voiceOnL: 'Bacakan pesanan dan pengingat dengan suara', lang: 'Berbicara dalam', appLang: 'Bahasa aplikasi', english: 'Bahasa Inggris', who: 'Suara',
    autoVoice: 'Terbaik untuk bahasa ini', speed: 'Kecepatan', slow: 'Lambat', normal: 'Normal', fast: 'Cepat', announce: 'Bacakan', aOrders: 'Pesanan baru', aBookings: 'Pemesanan baru dan pembayaran',
    aRemind: 'Pengingat (pesanan menunggu, serah terima, keterlambatan)', testSound: 'Tes suara', testVoice: 'Tes ucapan', save: 'Simpan', close: 'Tutup', saved: 'Tersimpan di perangkat ini.', btn: 'Suara & ucapan'
  },
  ru: {
    newOrder: 'Новый заказ {id} для {name}. {items}.', newBooking: 'Новое бронирование {id} от {name}.', paid: 'Бронирование {id} для {name} оплачено.',
    orderWait: 'Заказ {id} для {name} ждёт {m} мин. Пожалуйста, начните готовить.', orderReady: 'Заказ {id} для {name} готов и ещё не забран.',
    request: 'Новый запрос, бронирование {id} для {name}, ждёт ответа.', checkPay: 'Проверьте оплату бронирования {id} для {name}.',
    handOver: 'Выдать сегодня: бронирование {id} для {name}.', late: 'Просрочен возврат: бронирование {id} для {name} должно было вернуться {date}. Напишите клиенту.',
    dueToday: 'Возврат сегодня: бронирование {id} для {name}.', voiceOn: 'Голос включён. Я буду зачитывать новые заказы и напоминать вам.', test: 'Это голос персонала TAKE.',
    title: 'Звук и голос', sound: 'Звук', soundOn: 'Звук при новых заказах и бронированиях', volume: 'Громкость', low: 'Тихо', medium: 'Средне', loud: 'Громко',
    tone: 'Сигнал', chime: 'Перезвон', bell: 'Колокольчик', beep: 'Писк', ring: 'Повторять сигнал на экране кухни, пока заказ ждёт', off: 'Выкл.', every30: 'Каждые 30 секунд', every60: 'Каждую минуту', every120: 'Каждые 2 минуты',
    voice: 'Голос', voiceOnL: 'Зачитывать заказы и напоминания вслух', lang: 'Язык голоса', appLang: 'Язык приложения', english: 'Английский', who: 'Голос',
    autoVoice: 'Лучший для языка', speed: 'Скорость', slow: 'Медленно', normal: 'Обычно', fast: 'Быстро', announce: 'Зачитывать', aOrders: 'Новые заказы', aBookings: 'Новые бронирования и оплаты',
    aRemind: 'Напоминания (ждущие заказы, выдачи, просроченные возвраты)', testSound: 'Проверить звук', testVoice: 'Проверить голос', save: 'Сохранить', close: 'Закрыть', saved: 'Сохранено на этом устройстве.', btn: 'Звук и голос'
  },
  zh: {
    newOrder: '新订单 {id}，{name}。{items}。', newBooking: '新预订 {id}，来自 {name}。', paid: '{name} 的预订 {id} 已付款。',
    orderWait: '{name} 的订单 {id} 已等待 {m} 分钟，请开始制作。', orderReady: '{name} 的订单 {id} 已做好，还没有取走。',
    request: '新的请求：{name} 的预订 {id} 正在等待回复。', checkPay: '请核对 {name} 的预订 {id} 的付款。',
    handOver: '今天交车：{name} 的预订 {id}。', late: '逾期未还：{name} 的预订 {id} 应于 {date} 归还，请联系客人。',
    dueToday: '今天归还：{name} 的预订 {id}。', voiceOn: '语音已开启。我会朗读新订单并提醒你。', test: '这是 TAKE 员工语音。',
    title: '声音和语音', sound: '声音', soundOn: '有新订单和预订时播放声音', volume: '音量', low: '小', medium: '中', loud: '大',
    tone: '提示音', chime: '风铃', bell: '铃声', beep: '哔声', ring: '订单等待时在厨房屏幕上重复提示', off: '关', every30: '每 30 秒', every60: '每分钟', every120: '每 2 分钟',
    voice: '语音', voiceOnL: '朗读订单和提醒', lang: '朗读语言', appLang: '应用语言', english: '英语', who: '声音',
    autoVoice: '最适合该语言', speed: '语速', slow: '慢', normal: '正常', fast: '快', announce: '朗读内容', aOrders: '新订单', aBookings: '新预订和付款',
    aRemind: '提醒（等待中的订单、交车、逾期归还）', testSound: '试听声音', testVoice: '试听语音', save: '保存', close: '关闭', saved: '已保存在此设备上。', btn: '声音和语音'
  },
  ko: {
    newOrder: '새 주문 {id}, {name}님. {items}.', newBooking: '새 예약 {id}, {name}님.', paid: '{name}님의 예약 {id} 결제가 완료되었습니다.',
    orderWait: '{name}님의 주문 {id}이 {m}분째 기다리고 있습니다. 조리를 시작해 주세요.', orderReady: '{name}님의 주문 {id}이 준비되었지만 아직 가져가지 않았습니다.',
    request: '새 요청: {name}님의 예약 {id}이 답변을 기다리고 있습니다.', checkPay: '{name}님의 예약 {id} 결제를 확인해 주세요.',
    handOver: '오늘 인도: {name}님의 예약 {id}.', late: '반납 지연: {name}님의 예약 {id}은 {date}에 반납 예정이었습니다. 연락해 주세요.',
    dueToday: '오늘 반납: {name}님의 예약 {id}.', voiceOn: '음성이 켜졌습니다. 새 주문을 읽어 드리고 알려 드릴게요.', test: 'TAKE 직원 음성입니다.',
    title: '소리와 음성', sound: '소리', soundOn: '새 주문과 예약에 소리 내기', volume: '음량', low: '작게', medium: '보통', loud: '크게',
    tone: '알림음', chime: '차임', bell: '벨', beep: '삐 소리', ring: '주문이 대기 중일 때 주방 화면에서 다시 울리기', off: '끄기', every30: '30초마다', every60: '1분마다', every120: '2분마다',
    voice: '음성', voiceOnL: '주문과 알림을 소리 내어 읽기', lang: '읽을 언어', appLang: '앱 언어', english: '영어', who: '목소리',
    autoVoice: '언어에 가장 맞는 목소리', speed: '속도', slow: '느리게', normal: '보통', fast: '빠르게', announce: '읽어 줄 내용', aOrders: '새 주문', aBookings: '새 예약 및 결제',
    aRemind: '알림 (대기 주문, 인도, 반납 지연)', testSound: '소리 테스트', testVoice: '음성 테스트', save: '저장', close: '닫기', saved: '이 기기에 저장되었습니다.', btn: '소리와 음성'
  },
  ja: {
    newOrder: '新しい注文 {id}、{name} さん。{items}。', newBooking: '新しい予約 {id}、{name} さんから。', paid: '{name} さんの予約 {id} は支払い済みです。',
    orderWait: '{name} さんの注文 {id} が {m} 分待っています。調理を始めてください。', orderReady: '{name} さんの注文 {id} はできあがっていますが、まだ受け取られていません。',
    request: '新しいリクエスト：{name} さんの予約 {id} が返事を待っています。', checkPay: '{name} さんの予約 {id} の支払いを確認してください。',
    handOver: '本日の引き渡し：{name} さんの予約 {id}。', late: '返却遅れ：{name} さんの予約 {id} は {date} に返却予定でした。連絡してください。',
    dueToday: '本日返却：{name} さんの予約 {id}。', voiceOn: '音声オン。新しい注文を読み上げ、お知らせします。', test: 'こちらは TAKE スタッフの音声です。',
    title: 'サウンドと音声', sound: 'サウンド', soundOn: '新しい注文と予約で音を鳴らす', volume: '音量', low: '小', medium: '中', loud: '大',
    tone: '通知音', chime: 'チャイム', bell: 'ベル', beep: 'ビープ', ring: '注文が待っている間、キッチン画面で再度鳴らす', off: 'オフ', every30: '30秒ごと', every60: '1分ごと', every120: '2分ごと',
    voice: '音声', voiceOnL: '注文とお知らせを読み上げる', lang: '読み上げの言語', appLang: 'アプリの言語', english: '英語', who: '声',
    autoVoice: '言語に最適な声', speed: '速さ', slow: '遅い', normal: '普通', fast: '速い', announce: '読み上げる内容', aOrders: '新しい注文', aBookings: '新しい予約と支払い',
    aRemind: 'お知らせ（待っている注文、引き渡し、返却遅れ）', testSound: '音を試す', testVoice: '声を試す', save: '保存', close: '閉じる', saved: 'この端末に保存しました。', btn: 'サウンドと音声'
  },
  de: {
    newOrder: 'Neue Bestellung {id} für {name}. {items}.', newBooking: 'Neue Buchung {id} von {name}.', paid: 'Buchung {id} für {name} ist bezahlt.',
    orderWait: 'Bestellung {id} für {name} wartet seit {m} Minuten. Bitte mit dem Kochen beginnen.', orderReady: 'Bestellung {id} für {name} ist fertig und noch nicht abgeholt.',
    request: 'Neue Anfrage, Buchung {id} für {name}, wartet auf Antwort.', checkPay: 'Bitte die Zahlung für Buchung {id} von {name} prüfen.',
    handOver: 'Heute übergeben: Buchung {id} für {name}.', late: 'Verspätete Rückgabe: Buchung {id} für {name} war am {date} fällig. Bitte Kontakt aufnehmen.',
    dueToday: 'Heute zurück: Buchung {id} für {name}.', voiceOn: 'Stimme an. Ich lese neue Bestellungen vor und erinnere Sie.', test: 'Das ist die Stimme der TAKE-Personal-App.',
    title: 'Ton und Stimme', sound: 'Ton', soundOn: 'Ton bei neuen Bestellungen und Buchungen', volume: 'Lautstärke', low: 'Leise', medium: 'Mittel', loud: 'Laut',
    tone: 'Klang', chime: 'Glockenspiel', bell: 'Glocke', beep: 'Piepton', ring: 'Auf dem Küchenbildschirm erneut klingeln, solange eine Bestellung wartet', off: 'Aus', every30: 'Alle 30 Sekunden', every60: 'Jede Minute', every120: 'Alle 2 Minuten',
    voice: 'Stimme', voiceOnL: 'Bestellungen und Erinnerungen vorlesen', lang: 'Sprechen auf', appLang: 'Sprache der App', english: 'Englisch', who: 'Stimme',
    autoVoice: 'Passend zur Sprache', speed: 'Tempo', slow: 'Langsam', normal: 'Normal', fast: 'Schnell', announce: 'Vorlesen', aOrders: 'Neue Bestellungen', aBookings: 'Neue Buchungen und Zahlungen',
    aRemind: 'Erinnerungen (wartende Bestellungen, Übergaben, verspätete Rückgaben)', testSound: 'Ton testen', testVoice: 'Stimme testen', save: 'Speichern', close: 'Schließen', saved: 'Auf diesem Gerät gespeichert.', btn: 'Ton & Stimme'
  },
  fr: {
    newOrder: 'Nouvelle commande {id} pour {name}. {items}.', newBooking: 'Nouvelle réservation {id} de {name}.', paid: 'La réservation {id} de {name} est payée.',
    orderWait: 'La commande {id} de {name} attend depuis {m} minutes. Merci de lancer la cuisson.', orderReady: 'La commande {id} de {name} est prête et pas encore récupérée.',
    request: 'Nouvelle demande : la réservation {id} de {name} attend une réponse.', checkPay: 'Vérifiez le paiement de la réservation {id} de {name}.',
    handOver: 'À remettre aujourd’hui : réservation {id} de {name}.', late: 'Retour en retard : la réservation {id} de {name} devait revenir le {date}. Contactez le client.',
    dueToday: 'Retour aujourd’hui : réservation {id} de {name}.', voiceOn: 'Voix activée. Je lirai les nouvelles commandes et vous les rappellerai.', test: 'Voici la voix de l’équipe TAKE.',
    title: 'Son et voix', sound: 'Son', soundOn: 'Jouer un son pour les nouvelles commandes et réservations', volume: 'Volume', low: 'Faible', medium: 'Moyen', loud: 'Fort',
    tone: 'Sonnerie', chime: 'Carillon', bell: 'Cloche', beep: 'Bip', ring: 'Resonner sur l’écran cuisine tant qu’une commande attend', off: 'Désactivé', every30: 'Toutes les 30 secondes', every60: 'Chaque minute', every120: 'Toutes les 2 minutes',
    voice: 'Voix', voiceOnL: 'Lire les commandes et rappels à voix haute', lang: 'Parler en', appLang: 'La langue de l’appli', english: 'Anglais', who: 'Voix',
    autoVoice: 'La meilleure pour la langue', speed: 'Vitesse', slow: 'Lente', normal: 'Normale', fast: 'Rapide', announce: 'Lire', aOrders: 'Nouvelles commandes', aBookings: 'Nouvelles réservations et paiements',
    aRemind: 'Rappels (commandes en attente, remises, retours en retard)', testSound: 'Tester le son', testVoice: 'Tester la voix', save: 'Enregistrer', close: 'Fermer', saved: 'Enregistré sur cet appareil.', btn: 'Son et voix'
  },
  es: {
    newOrder: 'Nuevo pedido {id} para {name}. {items}.', newBooking: 'Nueva reserva {id} de {name}.', paid: 'La reserva {id} de {name} está pagada.',
    orderWait: 'El pedido {id} de {name} lleva {m} minutos esperando. Empezad a cocinar, por favor.', orderReady: 'El pedido {id} de {name} está listo y aún no se ha recogido.',
    request: 'Nueva solicitud: la reserva {id} de {name} espera respuesta.', checkPay: 'Revisa el pago de la reserva {id} de {name}.',
    handOver: 'Entregar hoy: reserva {id} de {name}.', late: 'Devolución tardía: la reserva {id} de {name} debía volver el {date}. Escríbele, por favor.',
    dueToday: 'Vuelve hoy: reserva {id} de {name}.', voiceOn: 'Voz activada. Leeré los pedidos nuevos y te avisaré.', test: 'Esta es la voz del personal de TAKE.',
    title: 'Sonido y voz', sound: 'Sonido', soundOn: 'Sonar con pedidos y reservas nuevos', volume: 'Volumen', low: 'Bajo', medium: 'Medio', loud: 'Alto',
    tone: 'Tono', chime: 'Campanilla', bell: 'Timbre', beep: 'Pitido', ring: 'Volver a sonar en la pantalla de cocina mientras un pedido espera', off: 'Apagado', every30: 'Cada 30 segundos', every60: 'Cada minuto', every120: 'Cada 2 minutos',
    voice: 'Voz', voiceOnL: 'Leer en voz alta pedidos y recordatorios', lang: 'Hablar en', appLang: 'El idioma de la app', english: 'Inglés', who: 'Voz',
    autoVoice: 'La mejor para el idioma', speed: 'Velocidad', slow: 'Lenta', normal: 'Normal', fast: 'Rápida', announce: 'Leer', aOrders: 'Pedidos nuevos', aBookings: 'Reservas nuevas y pagos',
    aRemind: 'Recordatorios (pedidos en espera, entregas, devoluciones tardías)', testSound: 'Probar sonido', testVoice: 'Probar voz', save: 'Guardar', close: 'Cerrar', saved: 'Guardado en este dispositivo.', btn: 'Sonido y voz'
  },
  pt: {
    newOrder: 'Novo pedido {id} para {name}. {items}.', newBooking: 'Nova reserva {id} de {name}.', paid: 'A reserva {id} de {name} está paga.',
    orderWait: 'O pedido {id} de {name} está à espera há {m} minutos. Comecem a cozinhar, por favor.', orderReady: 'O pedido {id} de {name} está pronto e ainda não foi levantado.',
    request: 'Novo pedido de reserva: a reserva {id} de {name} aguarda resposta.', checkPay: 'Verifique o pagamento da reserva {id} de {name}.',
    handOver: 'Entregar hoje: reserva {id} de {name}.', late: 'Devolução em atraso: a reserva {id} de {name} devia voltar a {date}. Contacte o cliente.',
    dueToday: 'Volta hoje: reserva {id} de {name}.', voiceOn: 'Voz ligada. Vou ler os novos pedidos e lembrá-lo.', test: 'Esta é a voz da equipa TAKE.',
    title: 'Som e voz', sound: 'Som', soundOn: 'Tocar um som com novos pedidos e reservas', volume: 'Volume', low: 'Baixo', medium: 'Médio', loud: 'Alto',
    tone: 'Toque', chime: 'Carrilhão', bell: 'Campainha', beep: 'Bip', ring: 'Tocar de novo no ecrã da cozinha enquanto um pedido espera', off: 'Desligado', every30: 'A cada 30 segundos', every60: 'A cada minuto', every120: 'A cada 2 minutos',
    voice: 'Voz', voiceOnL: 'Ler pedidos e lembretes em voz alta', lang: 'Falar em', appLang: 'A língua da app', english: 'Inglês', who: 'Voz',
    autoVoice: 'A melhor para a língua', speed: 'Velocidade', slow: 'Lenta', normal: 'Normal', fast: 'Rápida', announce: 'Ler', aOrders: 'Novos pedidos', aBookings: 'Novas reservas e pagamentos',
    aRemind: 'Lembretes (pedidos à espera, entregas, devoluções em atraso)', testSound: 'Testar som', testVoice: 'Testar voz', save: 'Guardar', close: 'Fechar', saved: 'Guardado neste dispositivo.', btn: 'Som e voz'
  },
  it: {
    newOrder: 'Nuovo ordine {id} per {name}. {items}.', newBooking: 'Nuova prenotazione {id} da {name}.', paid: 'La prenotazione {id} di {name} è pagata.',
    orderWait: 'L’ordine {id} di {name} aspetta da {m} minuti. Iniziate a cucinare, per favore.', orderReady: 'L’ordine {id} di {name} è pronto e non ancora ritirato.',
    request: 'Nuova richiesta: la prenotazione {id} di {name} aspetta una risposta.', checkPay: 'Controlla il pagamento della prenotazione {id} di {name}.',
    handOver: 'Da consegnare oggi: prenotazione {id} di {name}.', late: 'Riconsegna in ritardo: la prenotazione {id} di {name} doveva rientrare il {date}. Contatta il cliente.',
    dueToday: 'Rientra oggi: prenotazione {id} di {name}.', voiceOn: 'Voce attiva. Leggerò i nuovi ordini e te li ricorderò.', test: 'Questa è la voce dello staff TAKE.',
    title: 'Suono e voce', sound: 'Suono', soundOn: 'Suona per nuovi ordini e prenotazioni', volume: 'Volume', low: 'Basso', medium: 'Medio', loud: 'Alto',
    tone: 'Tono', chime: 'Carillon', bell: 'Campanello', beep: 'Bip', ring: 'Suona di nuovo sullo schermo cucina finché un ordine aspetta', off: 'Spento', every30: 'Ogni 30 secondi', every60: 'Ogni minuto', every120: 'Ogni 2 minuti',
    voice: 'Voce', voiceOnL: 'Leggi ad alta voce ordini e promemoria', lang: 'Parla in', appLang: 'La lingua dell’app', english: 'Inglese', who: 'Voce',
    autoVoice: 'La migliore per la lingua', speed: 'Velocità', slow: 'Lenta', normal: 'Normale', fast: 'Veloce', announce: 'Leggi', aOrders: 'Nuovi ordini', aBookings: 'Nuove prenotazioni e pagamenti',
    aRemind: 'Promemoria (ordini in attesa, consegne, riconsegne in ritardo)', testSound: 'Prova suono', testVoice: 'Prova voce', save: 'Salva', close: 'Chiudi', saved: 'Salvato su questo dispositivo.', btn: 'Suono e voce'
  }
};
