window.CasaStrings = window.CasaStrings || {}; window.CasaStrings.it = {
  // static labels, referenced in markup as {{ S.xxx }}
  alarm: 'Allarme', allOff: 'Tutto spento. Niente da vedere qui.', appliances: 'Elettrodomestici',
  closeCoversTitle: 'Chiudi le tapparelle', covers: 'Tapparelle', dayNight: 'Giorno / notte',
  deficitAccumulated: 'Deficit accumulato', demoBadge: 'DEMO',
  demoTooltip: 'Demo — dati inventati, nessuna installazione reale collegata',
  details: 'Dettagli', down: 'Giù', environment: 'Ambiente', fromGrid: 'Dalla rete',
  goToIrrigation: "Vai all'irrigazione", kwhToday: 'kWh prodotti oggi', kwhTodayShort: 'kWh oggi', lighting: 'Illuminazione',
  lightsTitle: 'Luci', mmPerWeek: 'mm settimana', multimedia: 'Multimedia', onNow: 'cose accese adesso',
  open: 'Apri', openCoversTitle: 'Apri le tapparelle', other: 'Altro', otherRooms: 'Altre stanze',
  produced: 'Prodotti', production: 'Produzione', productionAndGrid: 'Produzione e prelievo',
  quickActions: 'Azioni rapide', resetWeek: 'Reset settimana', rooms: 'Stanze', soil: 'suolo',
  soilMoisture48h: 'Umidità suolo · 48h', solar: 'Fotovoltaico', stop: 'Stop', switches: 'Interruttori',
  turnOff: 'Spegni', turnOn: 'Accendi', up: 'Su', warnings: 'Avvisi', weatherStation: 'Stazione meteo',
  houseMode: 'Modalità casa', whoIsHome: 'Chi è in casa', lightsOffShort: 'Spegni luci', allOffShort: 'Tutto spento.',
  coversDown: 'Tapparelle giù', coversUp: 'Tapparelle su', now: 'Adesso', producedToday: 'Prodotti oggi',
  consumption: 'Consumo casa', controls: 'Controlli',
  surveillance: 'Sorveglianza', motion: 'Movimento', live: 'Live', camConnecting: 'Connessione…', camAutoClose: 'Chiusura automatica tra',
  noAreasTitle: 'Nessuna area trovata', noAreasCta: 'Vai alle Aree',
  noAreasBody: "Questa dashboard si costruisce dalle aree di Home Assistant: assegna le tue entità a un'area per vedere le stanze qui.",
  fromGridHint: 'Energia prelevata dalla rete oggi — non è il consumo totale della casa',

  // settings panel (v1.5.0), static labels
  settings: 'Impostazioni', settingsBack: 'Indietro', settingsCameras: 'Telecamere', settingsSections: 'Sezioni',
  settingsExport: 'Esporta come config.js', settingsReset: 'Ripristina', settingsSavedHass: 'Salvate sul tuo utente di Home Assistant',
  settingsSavedLocal: 'Salvate solo su questo dispositivo', settingsSectionsNote: 'Una sezione senza sensori configurati resta comunque nascosta.',
  settingsSectionOrder: 'Ordine sezioni Casa', settingsSectionOrderReset: 'Ripristina ordine predefinito',
  settingsSectionOrderResetTitle: 'Ripristinare l’ordine predefinito?',
  settingsSectionOrderResetBody: 'Allarme, energia e telecamere torneranno all’ordine di partenza.',
  settingsHideUntilTap: 'Icona finché non la tocchi', settingsDiffFromConfig: 'diverso dal config',
  settingsLongPressHide: 'Nascondi questa', settingsExportCopied: 'Copiato negli appunti',
  settingsExportSelect: 'Seleziona e copia il testo qui sotto', settingsExportOffer: 'Azzero gli override ora che sono nel file?',
  settingsExportKeep: 'Mantieni', settingsExportClear: 'Azzera',

  // settings panel tabs + power unit (v1.5.3), static labels — tab labels
  // reuse rooms/settingsCameras/diagTitle rather than adding parallel keys
  settingsPowerUnitLabel: 'Unità potenza istantanea', settingsPowerUnitAuto: 'Auto',
  settingsPowerUnitW: 'W', settingsPowerUnitKw: 'kW',
  settingsPowerUnitDailyNote: 'I totali giornalieri restano in kWh.',
  settingsPlugThresholdLabel: 'Soglia presa attiva',
  settingsPlugThresholdNote: 'Sotto questa potenza una presa accesa è considerata in standby, non in funzione.',

  // diagnostics panel (v1.5.1), static labels
  diagTitle: 'Diagnostica', diagConfigHeading: 'Config',
  diagConfigOutsideIframe: 'La pagina non gira dentro il pannello di Home Assistant: i percorsi /local/ non vengono nemmeno tentati, quindi la tua config.js non può essere vista da qui.',
  diagConfigNotFound: 'Nessuna config trovata.',
  diagConfigNotExecutedMsg: 'live_dashboard_config.js trovato ma non eseguito. Errore di sintassi nel file (parentesi o virgola mancante), oppure manca "window.CASA_CONFIG =" all’inizio. La dashboard sta girando con la sola auto-discovery.',
  diagConfigVerdictMissing: 'assente (404)', diagConfigVerdictOk: 'trovata', diagConfigVerdictNotExecuted: 'trovata ma non eseguita',
  diagEnergyInstantHeading: 'Energia — valori istantanei',
  diagRoleProduction: 'production', diagRoleConsumption: 'consumption', diagRoleGridImport: 'gridImport', diagRoleGridExport: 'gridExport',
  diagRoleBatteryPower: 'battery.power', diagRoleBatterySoc: 'battery.soc', diagRoleInverterStatus: 'inverterStatus',
  diagVerdictOk: 'ok', diagVerdictUnconfigured: 'non configurato', diagVerdictMissing: 'entità inesistente', diagVerdictUnavailable: 'non disponibile',
  diagUnitMismatch: 'Questa entità è in kWh (device_class energy): qui serve un sensore di potenza (W/kW), probabile ruolo sbagliato.',
  diagNotConfiguredLabel: '(non configurato)',
  diagEnergyDailyHeading: 'Energia — totali giornalieri',
  diagSourceConfig: 'da config.js', diagSourceHaPrefs: 'dalla dashboard Energia di Home Assistant',
  diagSourceAuto: 'indovinata dal nome del sensore', diagSourceNone: 'nessuna fonte trovata',
  diagPrefsFailedMsg: 'energy/get_prefs è fallito: qui sotto arriva solo quello che l’auto-discovery per nome sensore riesce a indovinare.',
  diagCounterWarn: 'Questo sensore è un totale di vita (state_class total_increasing) senza last_reset: non si azzera a mezzanotte, quindi crescerà sempre.',
  diagEnvVersion: 'Versione', diagEnvVersionDev: 'sviluppo/demo (nessun ?v=)',
  diagEnvBackend: 'Backend', diagEnvBackendPanel: 'pannello', diagEnvBackendDemo: 'demo',
  diagEnvIframe: 'Dentro il pannello HA', diagEnvIframeYes: 'sì', diagEnvIframeNo: 'no',
  diagEnvInstall: 'Installazione', diagEnvInstallIntegration: 'integrazione (HACS)', diagEnvInstallPanelCustom: 'panel_custom manuale (configuration.yaml)', diagEnvEmbedIframe: 'embed_iframe (panel_custom)', diagEnvEmbedIframeYes: 'sì', diagEnvEmbedIframeNo: 'no',
  diagEnvNotApplicableDemo: 'n/d (demo)', diagEnvUnknown: 'non ancora noto',
  pinTitle: 'Codice allarme', pinCancel: 'Annulla', pinConfirm: 'Conferma', pinBackspace: 'Cancella una cifra', pinRejected: 'Codice non accettato. Riprova.',
  sharedTab: "Configurazione", sharedSourceLabel: "Da dove arriva la configurazione", sharedExplain: "Una configurazione salvata in Home Assistant vale per tutti gli utenti e i dispositivi e ha la precedenza sul file live_dashboard_config.js, che resta come riserva.", sharedNonAdmin: "Solo un amministratore di Home Assistant può modificarla.", sharedSaving: "Salvataggio in corso…", sharedSourceNone: "Nessuna configurazione: valori predefiniti e scoperta automatica.", sharedImport: "Importa il file in Home Assistant", sharedImportHint: "Copia live_dashboard_config.js così com’è; da quel momento vale per tutti.", sharedSavePanel: "Salva le scelte del pannello per tutti", sharedSavePanelHint: "Stanze, entità e telecamere nascoste e gli ordini che hai scelto qui diventano quelli di tutti.", sharedEdit: "Modifica il JSON", sharedEditHint: "Per tutto il resto (energia, irrigazione, veicolo…): stessa forma del file di configurazione.", sharedReset: "Torna al file", sharedResetConfirm: "Tocca di nuovo per confermare: cancella la configurazione in Home Assistant", sharedResetHint: "Cancella la configurazione salvata in Home Assistant; torna a valere live_dashboard_config.js.", sharedEditorTitle: "Configurazione condivisa", sharedEditorSave: "Salva per tutti", migrationTitle: "Passa all’integrazione Live Dashboard", migrationBody: "Questa è ancora l’installazione 1.x (Dashboard di HACS). Funziona, ma la 2.0 si installa come integrazione: niente più panel_custom nello YAML e configurazione condivisa in Home Assistant. Ci vogliono 4 passi e pochi minuti.", migrationGuide: "Come fare", migrationLater: "Più tardi", diagEnvInstallLegacy: "Dashboard HACS 1.x — da passare all’integrazione",
  diagEnvRuntime: 'Runtime React', diagEnvRuntimeLocal: 'incluso nella dashboard', diagEnvRuntimeCdn: 'da CDN (unpkg) — vendor/ mancante, serve internet',
  diagEnvLang: 'Lingua rilevata', diagEnvAreas: 'Aree viste da discovery', diagEnvEntities: 'Entità viste da discovery',
  diagEnvRooms: 'Stanze risultanti', diagEnvCameras: 'Telecamere risultanti', diagEnvPrefsOutcome: 'Esito energy/get_prefs',
  diagEnvPrefsOk: 'ok', diagEnvPrefsFailed: 'fallito', diagEnvPrefsUnknown: 'non tentato',
  diagCopyButton: 'Copia diagnostica', diagCopyPrivacyNote: 'Contiene i nomi delle tue entità e stanze, nessuna password.',

  // v1.5.4 — camere/anello/allarme, static labels
  diagCameraHeading: 'Telecamere — live', diagCamNotOpened: 'non ancora aperta',
  diagCamFellBack: 'ripiego dopo errore di', diagCamLayerWebrtc: 'WebRTC', diagCamLayerNative: 'HLS nativo', diagCamLayerHlsjs: 'hls.js', diagCamLayerSnapshot: 'anteprime rapide',
  diagCamWsNotAttempted: 'camera/stream non disponibile su questo backend', diagCamWsOk: 'camera/stream ok', diagCamWsFailed: 'camera/stream fallito',
  diagRingHeading: 'Anello energia', diagRingInUse: 'In uso', diagRingNoEnergy: 'nessun anello (energia non configurata)',
  diagRingDoubleLabel: 'anello doppio', diagRingSingleGeneric: 'anello singolo',
  diagHourlyInUse: 'Striscia oraria', diagHourlyNoEnergy: 'nessuna (energia non configurata)',
  diagHourlyLoading: 'in caricamento…', diagHourlyMissing: 'nessuna statistica oraria trovata',
  diagHourlyFull: '24 ore disponibili',
  // v1.8.1 — azioni recenti (ring buffer di call()) e irrigazione
  diagActionsHeading: 'Ultime azioni', diagActionsEmpty: 'Nessuna azione in questa sessione.',
  diagActionOk: 'ok', diagActionTimeout: 'timeout', diagActionError: 'errore', diagActionPending: 'in corso',
  diagIrrigationHeading: 'Irrigazione',
  diagSourceDomain: 'trovata per dominio alarm_control_panel',
  diagAlarmHeading: 'Allarme', diagAlarmEntity: 'Entità', diagAlarmFoundVia: 'Trovata tramite',
  diagAlarmCapabilities: 'Capacità dichiarate', diagAlarmDisarmOnly: 'solo disinserimento',
  diagAlarmCodeRequired: 'Richiede un codice', diagVerdictYes: 'sì', diagVerdictNo: 'no',

  // Diagnostica — entità non mostrate (v1.7.1)
  diagReasonsHeading: 'Diagnostica',
  diagReasonNoArea: 'Nessuna area assegnata',
  diagReasonNoAreaBody: "Queste entità funzionano, ma non appartengono a nessuna stanza. Assegna un'area al dispositivo in Impostazioni → Dispositivi.",
  diagReasonUnknownArea: 'Area non riconosciuta',
  diagReasonUnknownAreaBody: "L'area assegnata a queste entità non è (più) nel registro di Home Assistant.",
  diagReasonNoRegistryEntry: "Definita in YAML — non eliminabile dall'interfaccia",
  diagReasonNoRegistryEntryBody: 'Si rimuove dal file di configurazione, poi Strumenti per sviluppatori → YAML → Ricarica.',
  diagReasonNoState: 'Nessuno stato disponibile',
  diagReasonClaimedByModule: 'Già usata da un altro modulo',
  diagReasonEmptyRoom: 'Stanza senza controlli',
  diagReasonHiddenBy: 'Nascosta in Home Assistant',
  diagReasonDisabledBy: 'Disabilitata in Home Assistant',
  diagReasonDiagnosticCategory: 'Entità di diagnostica',
  diagReasonConfigCategory: 'Entità di configurazione',
  diagDuplicateDevicesBody: 'Dopo un aggiornamento di Home Assistant, Matter può registrare di nuovo lo stesso dispositivo. La copia con i comandi non ha area e resta invisibile.',
  diagModuleWeatherStation: 'Stazione meteo', diagModuleWeather: 'Meteo', diagModulePeople: 'Persone',

  // dynamic strings, referenced via this.t('key', vars)
  'alarm.armedAway': 'Inserito · fuori', 'alarm.armedHome': 'Inserito · in casa', 'alarm.armedNight': 'Inserito · notte',
  'alarm.armedVacation': 'Inserito · vacanza', 'alarm.arming': 'In inserimento…',
  'alarm.btnAway': 'Fuori', 'alarm.btnHome': 'In casa', 'alarm.btnNight': 'Notte', 'alarm.btnVacation': 'Vacanza',
  'alarm.btnCustom': 'Personalizzato',
  'alarm.disarmed': 'Disinserito', 'alarm.pending': 'In attesa…', 'alarm.triggered': 'ALLARME IN CORSO',
  'alarm.codeRequired': 'Questa centrale richiede un codice: te lo chiederemo a ogni comando.',

  'appliance.energyToday': '{val} oggi',

  'cameras.motionDetected': 'Movimento rilevato · {name}', 'cameras.allQuiet': 'Tutto tranquillo',
  'cameras.tabSub': '{n} telecamere · anteprime aggiornate ogni {seconds} secondi',
  'cameras.moreCount': '+{n} altre', 'cameras.snapshotBadge': 'Anteprima aggiornata',

  'chart.hide': 'Nascondi andamento', 'chart.show': 'Vedi andamento', 'chart.show48h': 'Vedi andamento 48h',

  'common.off': 'spenta', 'common.on': 'accesa', 'common.unreachable': 'non raggiungibile',

  'cover.closed': 'chiusa', 'cover.fullyOpen': 'tutta aperta', 'cover.openAt': 'aperta al {pct}%',

  'energy.avgPerDay': 'Media prodotta al giorno', 'energy.consumptionNow': 'Consumo casa adesso',
  'energy.days': '{n} giorni', 'energy.fromGridShort': 'dalla rete', 'energy.gridCost': 'Costo del prelievo',
  'energy.gridImportNow': 'Prelievo dalla rete', 'energy.inverterProducing': 'inverter in produzione',
  'energy.inverterStandby': 'inverter in standby', 'energy.periodNote': 'prodotti negli ultimi {n} giorni · {grid} presi dalla rete',
  'energy.producedPeriod': 'Prodotti nel periodo', 'energy.producedShort': 'prodotti', 'energy.productionNow': 'Produzione adesso',
  'energy.takenFromGrid': 'Prelevati dalla rete', 'energy.selfConsumption': '{pct} di autoconsumo',
  'energy.selfConsumptionShort': 'autoconsumo',
  'energy.hourlyPeak': 'Picco alle {time}',
  'energy.gridNote': '{grid} dalla rete · {exportVal} immessi · {status}',
  'energy.selfConsumptionLabel': 'Autoconsumo', 'energy.feedIn': 'Immissione', 'energy.kwhConsumed': 'kWh consumati',
  'energy.selfShort': 'autocons.', 'energy.gridShort': 'dalla rete', 'energy.feedShort': 'immessi',
  'energy.compactSummary': 'kWh oggi · {pct} di autoconsumo',
  'energy.noHistory': 'Nessun dato storico per questo periodo',
  // v1.6.0 — consumo casa derivato (vedi CLAUDE.md). kwhConsumedDerived
  // sostituisce la parola invece di aggiungere testo: siede dentro l'anello,
  // uno spazio circolare fisso dove "kWh consumati · calcolato" (provato per
  // primo) usciva dal cerchio — vedi screenshot mobile che l'ha scoperto.
  'energy.consumptionNowDerived': 'Consumo casa adesso · calcolato',
  'energy.kwhConsumedDerived': 'kWh calcolati',

  // v1.6.0 — stato vuoto energia (caso b) e derivazione consumo/batteria
  'energyEmpty.more': '+{n} altri',
  energyEmptyBody: 'Non esistono più in Home Assistant — probabilmente rinominati o rimossi in un aggiornamento dell\'integrazione.',
  energyEmptyCta: 'Apri impostazioni',
  settingsBatterySignHeading: 'Potenza batteria',
  settingsBatterySignCharge: 'Positivo = in carica', settingsBatterySignDischarge: 'Positivo = in scarica',
  settingsBatterySignLive: 'Consumo casa derivato ora: {val}',
  settingsBatterySignSuspectTitle: 'La convenzione della batteria è probabilmente invertita',
  settingsBatterySignSuspectBody: 'Il consumo casa derivato è risultato negativo nella maggior parte degli ultimi campioni — quasi sempre significa che il segno scelto sopra è quello sbagliato.',
  settingsBatterySignInvert: 'Inverti',
  diagRoleBatteryChargePower: 'batteria (carica)', diagRoleBatteryDischargePower: 'batteria (scarica)',

  'greeting.afternoon': 'Buon pomeriggio', 'greeting.evening': 'Buonasera', 'greeting.morning': 'Buongiorno', 'greeting.night': 'Notte',

  'irrigation.defaultSummary': '{n} zone monitorate', 'irrigation.deficitShort': 'deficit', 'irrigation.effectiveRain': 'Pioggia efficace',
  'irrigation.et0Today': 'ET₀ oggi', 'irrigation.etcShort': 'ETc', 'irrigation.etcToday': 'ETc oggi',
  'irrigation.minutes': '{n} min', 'irrigation.needsWaterMatch': 'irrigare', 'irrigation.recommendedMin': 'consigliati {n} min',
  'irrigation.soilOf': 'Suolo {zone}', 'irrigation.lastRun': 'Ultima irrigazione · {when}',
  'irrigation.running': 'In corso', 'irrigation.runningFor': 'In corso · {n} min',
  'irrigation.diagEndsAt': 'chiusura prevista alle {time}', 'irrigation.diagClosedAt': 'scaduta, chiusa alle {time}',

  'light.brightnessSuffix': 'luminosità',

  'toast.timeout': 'nessuna risposta da Home Assistant (timeout)', 'toast.error': 'comando non riuscito',
  'toast.genericTarget': 'Comando',

  'lock.locked': 'bloccata', 'lock.unlocked': 'sbloccata',
  'lock.lockAction': 'Blocca', 'lock.unlockAction': 'Sblocca',

  'media.playing': 'in riproduzione', 'media.paused': 'in pausa',

  'people.away': 'fuori', 'people.home': 'in casa',

  // room card pills, keyed by binary_sensor device_class (see B2/discovery.js)
  'pill.door': 'aperta', 'pill.window': 'aperta', 'pill.opening': 'aperta', 'pill.garage_door': 'aperto',
  'pill.motion': 'movimento', 'pill.occupancy': 'presenza', 'pill.presence': 'presenza',
  'pill.moisture': 'allagamento', 'pill.smoke': 'fumo', 'pill.gas': 'gas',

  'quick.all': 'tutte', 'quick.alreadyOff': 'già spente', 'quick.coversDown': 'Tapparelle giù',
  'quick.coversUp': 'Tapparelle su', 'quick.lightsOff': 'Spegni tutte le luci', 'quick.onCount': '{n} accese',
  'quick.openFraction': '{open}/{total} aperte',

  'room.coverPct': 'tapparella {pct}%', 'room.coversClosed': 'tapparelle chiuse', 'room.coversOpenCount': '{open}/{total} tapparelle aperte',
  'room.lightsOff': 'luci spente', 'room.lightsOnCount': '{n} luci accese', 'room.nothingActive': 'niente di attivo',
  'room.switchRunning': '{name} in corso', 'room.tvOn': 'TV accesa', 'room.vacuumRunning': 'aspirapolvere in pulizia',

  'rooms.overflow': '+{n} stanze',

  'settings.entityCount': '{n} entità · {m} nascoste', 'settings.reasonDomain': 'dominio {domain}',
  'settings.reasonDeviceClass': 'device_class {dc}',

  'shared.sourceHa': "In Home Assistant — salvata da {who}, {when}.",
  'shared.sourceFile': "Dal file {path}.",
  'shared.saveFailed': "Salvataggio non riuscito: {error}",
  'shared.invalidJson': "JSON non valido: {detail}",
  'shared.notObject': "La configurazione deve essere un oggetto { … }, come window.CASA_CONFIG.",
  'diag.configFromHa': "Config in Home Assistant (condivisa), salvata da {who}, {when}.",
  'diag.configResolved': 'Config caricata da {path}.',
  'diag.ringMissing': 'anello singolo — manca {field}',
  'diag.hourlyPartial': '{n}/24 ore disponibili (parziale)',
  'diag.reasonsTotal': '{n} entità non mostrate',
  'diag.reasonClaimedByModule': 'già usata da {module}',
  'diag.duplicateDevicesTitle': '{n} dispositivi registrati due volte.',
  'diag.duplicateDeviceLine': "{from} → assegna l'area di {to}",

  'siren.sounding': 'in suono',

  'status.connected': 'Collegato', 'status.connecting': 'Connessione…', 'status.error': 'Non collegato',

  'switch.off': 'spenta', 'switch.running': 'in funzione', 'switch.active': 'attiva',

  'valve.open': 'aperta', 'valve.closed': 'chiusa',
  'valve.openAction': 'Apri', 'valve.closeAction': 'Chiudi',

  'tab.casa': 'Casa', 'tab.cameras': 'Sorveglianza', 'tab.energy': 'Energia', 'tab.irrigation': 'Irrigazione', 'tab.vehicle': 'Veicolo', 'tab.weather': 'Meteo',

  'hist.range24h': '24 ore', 'hist.range7d': '7 giorni', 'hist.min': 'Minima', 'hist.avg': 'Media', 'hist.max': 'Massima',
  'hist.loading': 'Carico lo storico…', 'hist.empty': 'Nessun dato registrato in questo periodo. Il Recorder di Home Assistant potrebbe escludere questo sensore.',
  'hist.error': 'Non riesco a leggere lo storico: {msg}', 'hist.noBackend': 'storico non disponibile in questa modalità',
  'hist.source.history': 'Dati dalla History di Home Assistant.',
  'hist.source.stats': 'Medie orarie dalle statistiche a lungo termine di Home Assistant; la fascia chiara va dalla minima alla massima di ogni ora.',
  'hist.source.historyFallback': 'Dati dalla History di Home Assistant: questo sensore non ha statistiche a lungo termine, quindi i giorni più vecchi del periodo di conservazione del Recorder mancano.',
  'hist.title': 'Storico',
  'irrigation.giWater': 'Da irrigare: {mm} mm', 'irrigation.giNoNeed': 'Non serve irrigare · deficit {deficit} di {raw} mm',
  'irrigation.giWaiting': 'In attesa dei primi dati meteo', 'irrigation.giWarnWet': 'il sensore dice suolo umido',
  'irrigation.giWarnDry': 'il sensore dice suolo secco', 'irrigation.giWarnRain': 'pioggia prevista {mm} mm',
  'irrigation.giWarnInterval': 'irrigata da poco', 'irrigation.giWarnCap': 'limite settimanale raggiunto',
  'irrigation.giWarnNoRate': 'portata della sorgente non impostata', 'irrigation.last7days': 'mm ultimi 7 giorni',
  'irrigation.et0Yesterday': 'ET₀ ieri', 'irrigation.rainYesterday': 'Pioggia ieri',
  'irrigation.giSoil.dry': 'secco', 'irrigation.giSoil.ok': 'tra le soglie', 'irrigation.giSoil.wet': 'umido',
  'irrigation.giSoil.no_thresholds': 'soglie non impostate', 'irrigation.giSoil.stale': 'non aggiornato', 'irrigation.giSoil.unavailable': 'non disponibile',
  'vacuum.robot': 'Robot', 'vacuum.activity.cleaning': 'In pulizia', 'vacuum.activity.docked': 'In base',
  'vacuum.activity.idle': 'Fermo', 'vacuum.activity.paused': 'In pausa', 'vacuum.activity.returning': 'Rientra alla base',
  'vacuum.activity.error': 'Errore', 'vacuum.start': 'Avvia', 'vacuum.resume': 'Riprendi', 'vacuum.pause': 'Pausa',
  'vacuum.stop': 'Stop', 'vacuum.base': 'Base', 'vacuum.locate': 'Trova', 'vacuum.tabRooms': 'Stanze',
  'vacuum.tabModes': 'Modalità', 'vacuum.tabCare': 'Manutenzione', 'vacuum.cleanRooms': 'Pulisci {n} stanze',
  'vacuum.pickRooms': 'Scegli le stanze', 'vacuum.allRooms': 'Tutte', 'vacuum.lastArea': 'm² ultima pulizia',
  'vacuum.lastTime': 'durata ultima pulizia', 'vacuum.cleanRoom': 'Pulisci questa stanza', 'vacuum.suction': 'Aspirazione',
  'vacuum.settings': 'Impostazioni', 'vacuum.consumables': 'Consumabili', 'vacuum.station': 'Base', 'vacuum.lastJob': 'Ultima pulizia',
  'vacuum.opt.quiet': 'Silenziosa', 'vacuum.opt.silent': 'Silenziosa', 'vacuum.opt.standard': 'Standard', 'vacuum.opt.normal': 'Normale',
  'vacuum.opt.strong': 'Forte', 'vacuum.opt.turbo': 'Turbo', 'vacuum.opt.max': 'Massima', 'vacuum.opt.max_plus': 'Massima+',
  'vacuum.opt.balanced': 'Bilanciata', 'vacuum.opt.vacuum': 'Aspira', 'vacuum.opt.mop': 'Lava', 'vacuum.opt.vacuum_and_mop': 'Aspira e lava',
  'vacuum.opt.mop_after_vacuum': 'Lava dopo aver aspirato', 'vacuum.opt.low': 'Bassa', 'vacuum.opt.medium': 'Media', 'vacuum.opt.high': 'Alta',
  'vacuum.opt.washing': 'Lavaggio mop', 'vacuum.opt.drying': 'Asciugatura mop', 'vacuum.opt.drying_mop': 'Asciugatura mop', 'vacuum.opt.emptying': 'Svuotamento',
  'vacuum.opt.charging': 'In carica',
  'module.onNow': 'Cose accese',

  'vacuum.cleaning': 'in pulizia', 'vacuum.name': 'Aspirapolvere', 'vacuum.returning': 'in rientro',

  'vehicle.check': 'da controllare', 'vehicle.meta': 'Autonomia {range} · {odometer} totali', 'vehicle.ok': 'ok',
  'vehicle.rangeLine': 'Autonomia {range}',

  'wx.airHumidity': 'Umidità aria', 'wx.cloudy': 'Nuvoloso', 'wx.irradiance': 'Irraggiamento',
  'wx.outdoorHumidity': 'Umidità esterna', 'wx.outdoorTemp': 'Temperatura esterna', 'wx.partlyCloudy': 'Poco nuvoloso',
  'wx.pouring': 'Pioggia forte', 'wx.rainToday': 'Pioggia oggi', 'wx.rainy': 'Pioggia', 'wx.sunny': 'Sereno',
  'wx.temperature': 'Temperatura', 'wx.wind': 'Vento', 'wx.windy': 'Ventoso', 'wx.detailLine': '{label} · {temp} fuori',
  'wx.humidityDetailLine': '{label} · umidità {humidity}',
  'wx.feelsLike': 'Percepita', 'wx.dewPoint': 'Punto di rugiada',

  'energy.summaryLine': '{status} · autoconsumo {pct}'
};
