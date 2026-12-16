window.CasaStrings = window.CasaStrings || {}; window.CasaStrings.en = {
  // static labels, referenced in markup as {{ S.xxx }}
  alarm: 'Alarm', allOff: 'Everything off. Nothing to see here.', appliances: 'Appliances',
  closeCoversTitle: 'Close covers', covers: 'Covers', dayNight: 'Day / night',
  deficitAccumulated: 'Accumulated deficit', demoBadge: 'DEMO',
  demoTooltip: 'Demo — made-up data, no real installation connected',
  details: 'Details', down: 'Down', environment: 'Environment', fromGrid: 'From grid',
  goToIrrigation: 'Go to irrigation', kwhToday: 'kWh produced today', kwhTodayShort: 'kWh today', lighting: 'Lighting',
  lightsTitle: 'Lights', mmPerWeek: 'mm per week', multimedia: 'Multimedia', onNow: 'things on right now',
  open: 'Open', openCoversTitle: 'Open covers', other: 'Other', otherRooms: 'Other rooms',
  produced: 'Produced', production: 'Production', productionAndGrid: 'Production & grid',
  quickActions: 'Quick actions', resetWeek: 'Reset week', rooms: 'Rooms', soil: 'soil',
  soilMoisture48h: 'Soil moisture · 48h', solar: 'Solar', stop: 'Stop', switches: 'Switches',
  turnOff: 'Turn off', turnOn: 'Turn on', up: 'Up', warnings: 'Warnings', weatherStation: 'Weather station',
  houseMode: 'House mode', whoIsHome: "Who's home", lightsOffShort: 'Lights off', allOffShort: 'Everything off.',
  coversDown: 'Covers down', coversUp: 'Covers up', now: 'Now', producedToday: 'Produced today',
  consumption: 'House consumption', controls: 'Controls',
  surveillance: 'Surveillance', motion: 'Motion', live: 'Live', camConnecting: 'Connecting…', camAutoClose: 'Closes automatically in',
  noAreasTitle: 'No areas found', noAreasCta: 'Go to Areas',
  noAreasBody: "This dashboard builds itself from Home Assistant's areas: assign your entities to an area to see rooms here.",
  fromGridHint: 'Energy drawn from the grid today — not total house consumption',

  // settings panel (v1.5.0), static labels
  settings: 'Settings', settingsBack: 'Back', settingsCameras: 'Cameras', settingsSections: 'Sections',
  settingsExport: 'Export as config.js', settingsReset: 'Reset', settingsSavedHass: 'Saved to your Home Assistant account',
  settingsSavedLocal: 'Saved only on this device', settingsSectionsNote: "A section with nothing configured stays hidden either way.",
  settingsSectionOrder: 'Home section order', settingsSectionOrderReset: 'Reset to default order',
  settingsSectionOrderResetTitle: 'Reset to the default order?',
  settingsSectionOrderResetBody: 'Alarm, energy, and cameras will go back to their starting order.',
  settingsHideUntilTap: 'Icon until tapped', settingsDiffFromConfig: 'differs from config.js',
  settingsLongPressHide: 'Hide this', settingsExportCopied: 'Copied to clipboard',
  settingsExportSelect: 'Select and copy the text below', settingsExportOffer: 'Clear the overrides now that they’re in the file?',
  settingsExportKeep: 'Keep', settingsExportClear: 'Clear',

  // settings panel tabs + power unit (v1.5.3), static labels — tab labels
  // reuse rooms/settingsCameras/diagTitle rather than adding parallel keys
  settingsPowerUnitLabel: 'Instantaneous power unit', settingsPowerUnitAuto: 'Auto',
  settingsPowerUnitW: 'W', settingsPowerUnitKw: 'kW',
  settingsPowerUnitDailyNote: 'Daily totals stay in kWh.',
  settingsPlugThresholdLabel: 'Active-plug threshold',
  settingsPlugThresholdNote: 'Below this power, a switched-on plug reads as standby, not running.',

  // diagnostics panel (v1.5.1), static labels
  diagTitle: 'Diagnostics', diagConfigHeading: 'Config',
  diagConfigOutsideIframe: "This page isn't running inside the Home Assistant panel: the /local/ paths aren't even attempted, so your config.js can't be seen from here.",
  diagConfigNotFound: 'No config found.',
  diagConfigNotExecutedMsg: 'live_dashboard_config.js found but not executed. Either a syntax error in the file (a missing bracket or comma), or it\'s missing "window.CASA_CONFIG =" at the top. The dashboard is running on auto-discovery alone.',
  diagConfigVerdictMissing: 'missing (404)', diagConfigVerdictOk: 'found', diagConfigVerdictNotExecuted: 'found but not executed',
  diagEnergyInstantHeading: 'Energy — instantaneous values',
  diagRoleProduction: 'production', diagRoleConsumption: 'consumption', diagRoleGridImport: 'gridImport', diagRoleGridExport: 'gridExport',
  diagRoleBatteryPower: 'battery.power', diagRoleBatterySoc: 'battery.soc', diagRoleInverterStatus: 'inverterStatus',
  diagVerdictOk: 'ok', diagVerdictUnconfigured: 'not configured', diagVerdictMissing: 'entity does not exist', diagVerdictUnavailable: 'unavailable',
  diagUnitMismatch: 'This entity is in kWh (device_class energy): this role needs a power sensor (W/kW) — likely the wrong entity.',
  diagNotConfiguredLabel: '(not configured)',
  diagEnergyDailyHeading: 'Energy — daily totals',
  diagSourceConfig: 'from config.js', diagSourceHaPrefs: "from Home Assistant's Energy dashboard",
  diagSourceAuto: 'guessed from the sensor name', diagSourceNone: 'no source found',
  diagPrefsFailedMsg: 'energy/get_prefs failed: only what auto-discovery can guess from the sensor name shows up below.',
  diagCounterWarn: "This sensor is a lifetime total (state_class total_increasing) with no last_reset: it never resets at midnight, so it'll keep growing forever.",
  diagEnvVersion: 'Version', diagEnvVersionDev: 'dev/demo (no ?v=)',
  diagEnvBackend: 'Backend', diagEnvBackendPanel: 'panel', diagEnvBackendDemo: 'demo',
  diagEnvIframe: 'Inside HA panel', diagEnvIframeYes: 'yes', diagEnvIframeNo: 'no',
  diagEnvInstall: 'Installation', diagEnvInstallIntegration: 'integration (HACS)', diagEnvInstallPanelCustom: 'manual panel_custom (configuration.yaml)', diagEnvEmbedIframe: 'embed_iframe (panel_custom)', diagEnvEmbedIframeYes: 'yes', diagEnvEmbedIframeNo: 'no',
  diagEnvNotApplicableDemo: 'n/a (demo)', diagEnvUnknown: 'not known yet',
  pinTitle: 'Alarm code', pinCancel: 'Cancel', pinConfirm: 'Confirm', pinBackspace: 'Delete one digit', pinRejected: 'Code not accepted. Try again.',
  sharedTab: "Configuration", sharedSourceLabel: "Where the configuration comes from", sharedExplain: "A configuration stored in Home Assistant applies to every user and device and takes precedence over live_dashboard_config.js key by key: anything not stored in Home Assistant still comes from the file.", sharedNonAdmin: "Only a Home Assistant administrator can change it.", sharedSaving: "Saving…", sharedSourceNone: "No configuration: defaults and auto-discovery.", sharedImport: "Import the file into Home Assistant", sharedImportHint: "Copies live_dashboard_config.js as it is; from then on it applies to everyone.", sharedSavePanel: "Save the panel choices for everyone", sharedSavePanelHint: "The rooms, entities and cameras you hid here, and the orders you chose, become everyone’s.", sharedEdit: "Edit the JSON", sharedEditHint: "For everything else (energy, irrigation, vehicle…): same shape as the configuration file.", sharedReset: "Back to the file", sharedResetConfirm: "Tap again to confirm: deletes the configuration in Home Assistant", sharedResetHint: "Deletes the configuration stored in Home Assistant; live_dashboard_config.js applies again.", sharedEditorTitle: "Shared configuration", sharedEditorSave: "Save for everyone", migrationTitle: "Switch to the Live Dashboard integration", migrationBody: "This is still the 1.x install (HACS Dashboard). It works, but 2.0 installs as an integration: no more panel_custom in YAML, and a configuration shared in Home Assistant. It takes 4 steps and a few minutes.", migrationGuide: "How to", migrationLater: "Later", diagEnvInstallLegacy: "HACS Dashboard 1.x — switch to the integration",
  diagEnvRuntime: 'React runtime', diagEnvRuntimeLocal: 'bundled with the dashboard', diagEnvRuntimeCdn: 'from CDN (unpkg) — vendor/ missing, needs internet',
  diagEnvLang: 'Detected language', diagEnvAreas: 'Areas seen by discovery', diagEnvEntities: 'Entities seen by discovery',
  diagEnvRooms: 'Rooms resulting', diagEnvCameras: 'Cameras resulting', diagEnvPrefsOutcome: 'energy/get_prefs outcome',
  diagEnvPrefsOk: 'ok', diagEnvPrefsFailed: 'failed', diagEnvPrefsUnknown: 'not attempted',
  diagCopyButton: 'Copy diagnostics', diagCopyPrivacyNote: 'Contains the names of your entities and rooms, no passwords.',

  // v1.5.4 — cameras/ring/alarm, static labels
  diagCameraHeading: 'Cameras — live', diagCamNotOpened: 'not opened yet',
  diagCamFellBack: 'fell back after', diagCamLayerWebrtc: 'WebRTC', diagCamLayerNative: 'native HLS', diagCamLayerHlsjs: 'hls.js', diagCamLayerSnapshot: 'fast previews',
  diagCamWsNotAttempted: 'camera/stream unavailable on this backend', diagCamWsOk: 'camera/stream ok', diagCamWsFailed: 'camera/stream failed',
  diagRingHeading: 'Energy ring', diagRingInUse: 'In use', diagRingNoEnergy: 'no ring (energy not configured)',
  diagRingDoubleLabel: 'double ring', diagRingSingleGeneric: 'single ring',
  diagHourlyInUse: 'Hourly strip', diagHourlyNoEnergy: 'none (energy not configured)',
  diagHourlyLoading: 'loading…', diagHourlyMissing: 'no hourly statistics found',
  diagHourlyFull: '24 hours available',
  // v1.8.1 — recent actions (call() ring buffer) and irrigation
  diagActionsHeading: 'Recent actions', diagActionsEmpty: 'No actions this session.',
  diagActionOk: 'ok', diagActionTimeout: 'timeout', diagActionError: 'error', diagActionPending: 'pending',
  diagIrrigationHeading: 'Irrigation',
  diagSourceDomain: 'found via the alarm_control_panel domain',
  diagAlarmHeading: 'Alarm', diagAlarmEntity: 'Entity', diagAlarmFoundVia: 'Found via',
  diagAlarmCapabilities: 'Declared capabilities', diagAlarmDisarmOnly: 'disarm only',
  diagAlarmCodeRequired: 'Requires a code', diagVerdictYes: 'yes', diagVerdictNo: 'no',

  // Diagnostics — entities not shown (v1.7.1)
  diagReasonsHeading: 'Diagnostics',
  diagReasonNoArea: 'No area assigned',
  diagReasonNoAreaBody: "These entities work, but don't belong to any room. Assign an area to the device in Settings → Devices.",
  diagReasonUnknownArea: 'Unrecognized area',
  diagReasonUnknownAreaBody: "The area assigned to these entities is no longer in Home Assistant's registry.",
  diagReasonNoRegistryEntry: "Defined in YAML — can't be removed from the UI",
  diagReasonNoRegistryEntryBody: 'Remove it from the configuration file, then Developer Tools → YAML → Reload.',
  diagReasonNoState: 'No state available',
  diagReasonClaimedByModule: 'Already used by another module',
  diagReasonEmptyRoom: 'Room with no controls',
  diagReasonHiddenBy: 'Hidden in Home Assistant',
  diagReasonDisabledBy: 'Disabled in Home Assistant',
  diagReasonDiagnosticCategory: 'Diagnostic entity',
  diagReasonConfigCategory: 'Configuration entity',
  diagDuplicateDevicesBody: 'After a Home Assistant update, Matter can re-register the same device. The copy with the working commands has no area and stays invisible.',
  diagModuleWeatherStation: 'Weather station', diagModuleWeather: 'Weather', diagModulePeople: 'People',

  // dynamic strings, referenced via this.t('key', vars)
  'alarm.armedAway': 'Armed · away', 'alarm.armedHome': 'Armed · home', 'alarm.armedNight': 'Armed · night',
  'alarm.armedVacation': 'Armed · vacation', 'alarm.arming': 'Arming…',
  'alarm.btnAway': 'Away', 'alarm.btnHome': 'Home', 'alarm.btnNight': 'Night', 'alarm.btnVacation': 'Vacation',
  'alarm.btnCustom': 'Custom',
  'alarm.disarmed': 'Disarmed', 'alarm.pending': 'Pending…', 'alarm.triggered': 'ALARM TRIGGERED',
  'alarm.codeRequired': 'This panel requires a code: you will be asked for it on every command.',

  'appliance.energyToday': '{val} today',

  'cameras.motionDetected': 'Motion detected · {name}', 'cameras.allQuiet': 'All quiet',
  'cameras.tabSub': '{n} cameras · previews refresh every {seconds} seconds',
  'cameras.moreCount': '+{n} more', 'cameras.snapshotBadge': 'Preview refreshing',

  'chart.hide': 'Hide trend', 'chart.show': 'Show trend', 'chart.show48h': 'Show 48h trend',

  'common.off': 'off', 'common.on': 'on', 'common.unreachable': 'unreachable',

  'cover.closed': 'closed', 'cover.fullyOpen': 'fully open', 'cover.openAt': 'open at {pct}%',

  'energy.avgPerDay': 'Average produced per day', 'energy.consumptionNow': 'House consumption now',
  'energy.days': '{n} days', 'energy.fromGridShort': 'from grid', 'energy.gridCost': 'Cost of grid import',
  'energy.gridImportNow': 'Grid import now', 'energy.inverterProducing': 'inverter producing',
  'energy.inverterStandby': 'inverter on standby', 'energy.periodNote': 'produced over the last {n} days · {grid} taken from the grid',
  'energy.producedPeriod': 'Produced this period', 'energy.producedShort': 'produced', 'energy.productionNow': 'Production now',
  'energy.takenFromGrid': 'Taken from grid', 'energy.selfConsumption': '{pct} self-consumption',
  'energy.selfConsumptionShort': 'self-consumption',
  'energy.hourlyPeak': 'Peak at {time}',
  'energy.gridNote': '{grid} from grid · {exportVal} exported · {status}',
  'energy.selfConsumptionLabel': 'Self-consumption', 'energy.feedIn': 'Fed to grid', 'energy.kwhConsumed': 'kWh consumed',
  'energy.selfShort': 'self-cons.', 'energy.gridShort': 'from grid', 'energy.feedShort': 'fed in',
  'energy.compactSummary': 'kWh today · {pct} self-consumed',
  'energy.noHistory': 'No history for this period',
  // v1.6.0 — derived house consumption (see CLAUDE.md). kwhConsumedDerived
  // replaces the word instead of appending text: it sits inside the ring, a
  // fixed circular space where "kWh consumed · calculated" (tried first)
  // ran outside the circle — found via the mobile screenshot.
  'energy.consumptionNowDerived': 'House consumption now · calculated',
  'energy.kwhConsumedDerived': 'kWh calculated',

  // v1.6.0 — energy empty state (case b) and consumption/battery derivation
  'energyEmpty.more': '+{n} more',
  energyEmptyBody: "No longer exist in Home Assistant — probably renamed or removed by an integration update.",
  energyEmptyCta: 'Open settings',
  settingsBatterySignHeading: 'Battery power',
  settingsBatterySignCharge: 'Positive = charging', settingsBatterySignDischarge: 'Positive = discharging',
  settingsBatterySignLive: 'Derived house consumption now: {val}',
  settingsBatterySignSuspectTitle: 'The battery convention is probably inverted',
  settingsBatterySignSuspectBody: 'The derived house consumption has come out negative for most of the last few samples — that almost always means the sign chosen above is the wrong one.',
  settingsBatterySignInvert: 'Invert',
  diagRoleBatteryChargePower: 'battery (charge)', diagRoleBatteryDischargePower: 'battery (discharge)',

  'greeting.afternoon': 'Good afternoon', 'greeting.evening': 'Good evening', 'greeting.morning': 'Good morning', 'greeting.night': 'Night',

  'irrigation.defaultSummary': '{n} zones monitored', 'irrigation.deficitShort': 'deficit', 'irrigation.effectiveRain': 'Effective rain',
  'irrigation.et0Today': 'ET₀ today', 'irrigation.etcShort': 'ETc', 'irrigation.etcToday': 'ETc today',
  'irrigation.minutes': '{n} min', 'irrigation.needsWaterMatch': 'water', 'irrigation.recommendedMin': 'recommended {n} min',
  'irrigation.soilOf': '{zone} soil', 'irrigation.lastRun': 'Last watered · {when}',
  'irrigation.running': 'Running', 'irrigation.runningFor': 'Running · {n} min',
  'irrigation.diagEndsAt': 'closing at {time}', 'irrigation.diagClosedAt': 'expired, closed at {time}',

  'light.brightnessSuffix': 'brightness',

  'toast.timeout': 'no response from Home Assistant (timeout)', 'toast.error': 'command failed',
  'toast.genericTarget': 'Command',

  'lock.locked': 'locked', 'lock.unlocked': 'unlocked',
  'lock.lockAction': 'Lock', 'lock.unlockAction': 'Unlock',

  'media.playing': 'playing', 'media.paused': 'paused',

  'people.away': 'away', 'people.home': 'home',

  // room card pills, keyed by binary_sensor device_class (see B2/discovery.js)
  'pill.door': 'open', 'pill.window': 'open', 'pill.opening': 'open', 'pill.garage_door': 'open',
  'pill.motion': 'motion', 'pill.occupancy': 'occupied', 'pill.presence': 'presence',
  'pill.moisture': 'flooding', 'pill.smoke': 'smoke', 'pill.gas': 'gas',

  'quick.all': 'all', 'quick.alreadyOff': 'already off', 'quick.coversDown': 'Covers down',
  'quick.coversUp': 'Covers up', 'quick.lightsOff': 'Turn off all lights', 'quick.onCount': '{n} on',
  'quick.openFraction': '{open}/{total} open',

  'room.coverPct': 'cover {pct}%', 'room.coversClosed': 'covers closed', 'room.coversOpenCount': '{open}/{total} covers open',
  'room.lightsOff': 'lights off', 'room.lightsOnCount': '{n} lights on', 'room.nothingActive': 'nothing active',
  'room.switchRunning': '{name} running', 'room.tvOn': 'TV on', 'room.vacuumRunning': 'vacuum cleaning',

  'rooms.overflow': '+{n} rooms',

  'settings.entityCount': '{n} entities · {m} hidden', 'settings.reasonDomain': 'domain {domain}',
  'settings.reasonDeviceClass': 'device_class {dc}',

  'shared.sourceHa': "In Home Assistant — saved by {who}, {when}.",
  'shared.sourceFile': "From the file {path}.",
  'shared.saveFailed': "Saving failed: {error}",
  'shared.invalidJson': "Invalid JSON: {detail}",
  'shared.notObject': "The configuration must be an object { … }, like window.CASA_CONFIG.",
  'diag.configFromHa': "Config in Home Assistant (shared), saved by {who}, {when}.",
  'diag.configResolved': 'Config loaded from {path}.',
  'diag.ringMissing': 'single ring — missing {field}',
  'diag.hourlyPartial': '{n}/24 hours available (partial)',
  'diag.reasonsTotal': '{n} entities not shown',
  'diag.reasonClaimedByModule': 'already used by {module}',
  'diag.duplicateDevicesTitle': '{n} devices registered twice.',
  'diag.duplicateDeviceLine': '{from} → assign the area of {to}',

  'siren.sounding': 'sounding',

  'status.connected': 'Connected', 'status.connecting': 'Connecting…', 'status.error': 'Not connected',

  'switch.off': 'off', 'switch.running': 'running', 'switch.active': 'active',

  'valve.open': 'open', 'valve.closed': 'closed',
  'valve.openAction': 'Open', 'valve.closeAction': 'Close',

  'tab.casa': 'Home', 'tab.cameras': 'Surveillance', 'tab.energy': 'Energy', 'tab.irrigation': 'Irrigation', 'tab.vehicle': 'Vehicle', 'tab.weather': 'Weather',

  'hist.range24h': '24 hours', 'hist.range7d': '7 days', 'hist.min': 'Min', 'hist.avg': 'Average', 'hist.max': 'Max',
  'hist.loading': 'Loading history…', 'hist.empty': 'Nothing recorded in this period. Home Assistant\'s Recorder may be excluding this sensor.',
  'hist.error': 'Could not read the history: {msg}', 'hist.noBackend': 'history is not available in this mode',
  'hist.source.history': 'Data from Home Assistant\'s History.',
  'hist.source.stats': 'Hourly averages from Home Assistant\'s long-term statistics; the light band spans each hour\'s min to max.',
  'hist.source.historyFallback': 'Data from Home Assistant\'s History: this sensor has no long-term statistics, so days older than the Recorder\'s retention are missing.',
  'hist.title': 'History',
  'irrigation.giWater': 'Water now: {mm} mm', 'irrigation.giNoNeed': 'No need to water · deficit {deficit} of {raw} mm',
  'irrigation.giWaiting': 'Waiting for the first weather data', 'irrigation.giWarnWet': 'soil sensor says wet',
  'irrigation.giWarnDry': 'soil sensor says dry', 'irrigation.giWarnRain': '{mm} mm of rain forecast',
  'irrigation.giWarnInterval': 'watered recently', 'irrigation.giWarnCap': 'weekly cap reached',
  'irrigation.giWarnNoRate': 'water source rate not set', 'irrigation.last7days': 'mm last 7 days',
  'irrigation.et0Yesterday': 'ET₀ yesterday', 'irrigation.rainYesterday': 'Rain yesterday',
  'irrigation.giSoil.dry': 'dry', 'irrigation.giSoil.ok': 'within thresholds', 'irrigation.giSoil.wet': 'wet',
  'irrigation.giSoil.no_thresholds': 'no thresholds set', 'irrigation.giSoil.stale': 'not updated', 'irrigation.giSoil.unavailable': 'unavailable',
  'vacuum.robot': 'Robot', 'vacuum.activity.cleaning': 'Cleaning', 'vacuum.activity.docked': 'Docked',
  'vacuum.activity.idle': 'Idle', 'vacuum.activity.paused': 'Paused', 'vacuum.activity.returning': 'Returning to base',
  'vacuum.activity.error': 'Error', 'vacuum.start': 'Start', 'vacuum.resume': 'Resume', 'vacuum.pause': 'Pause',
  'vacuum.stop': 'Stop', 'vacuum.base': 'Dock', 'vacuum.locate': 'Locate', 'vacuum.tabRooms': 'Rooms',
  'vacuum.tabModes': 'Modes', 'vacuum.tabCare': 'Maintenance', 'vacuum.cleanRooms': 'Clean {n} rooms',
  'vacuum.pickRooms': 'Pick the rooms', 'vacuum.allRooms': 'All', 'vacuum.lastArea': 'm² last clean',
  'vacuum.lastTime': 'last clean duration', 'vacuum.cleanRoom': 'Clean this room', 'vacuum.suction': 'Suction',
  'vacuum.settings': 'Settings', 'vacuum.consumables': 'Consumables', 'vacuum.station': 'Dock', 'vacuum.lastJob': 'Last clean',
  'vacuum.opt.quiet': 'Quiet', 'vacuum.opt.silent': 'Silent', 'vacuum.opt.standard': 'Standard', 'vacuum.opt.normal': 'Normal',
  'vacuum.opt.strong': 'Strong', 'vacuum.opt.turbo': 'Turbo', 'vacuum.opt.max': 'Max', 'vacuum.opt.max_plus': 'Max+',
  'vacuum.opt.balanced': 'Balanced', 'vacuum.opt.vacuum': 'Vacuum', 'vacuum.opt.mop': 'Mop', 'vacuum.opt.vacuum_and_mop': 'Vacuum and mop',
  'vacuum.opt.mop_after_vacuum': 'Mop after vacuum', 'vacuum.opt.low': 'Low', 'vacuum.opt.medium': 'Medium', 'vacuum.opt.high': 'High',
  'vacuum.opt.washing': 'Washing mop', 'vacuum.opt.drying': 'Drying mop', 'vacuum.opt.drying_mop': 'Drying mop', 'vacuum.opt.emptying': 'Emptying',
  'vacuum.opt.charging': 'Charging',
  'energy.last24h': 'Last 24 hours',
  'vacuum.cleanOneRoom': 'Clean 1 room',
  'module.onNow': 'Things on now',

  'vacuum.cleaning': 'cleaning', 'vacuum.name': 'Vacuum', 'vacuum.returning': 'returning to base',

  'vehicle.check': 'check', 'vehicle.meta': 'Range {range} · {odometer} total', 'vehicle.ok': 'ok',
  'vehicle.rangeLine': 'Range {range}',

  'wx.airHumidity': 'Air humidity', 'wx.cloudy': 'Cloudy', 'wx.irradiance': 'Irradiance',
  'wx.outdoorHumidity': 'Outdoor humidity', 'wx.outdoorTemp': 'Outdoor temperature', 'wx.partlyCloudy': 'Partly cloudy',
  'wx.pouring': 'Heavy rain', 'wx.rainToday': 'Rain today', 'wx.rainy': 'Rainy', 'wx.sunny': 'Clear',
  'wx.temperature': 'Temperature', 'wx.wind': 'Wind', 'wx.windy': 'Windy', 'wx.detailLine': '{label} · {temp} outside',
  'wx.humidityDetailLine': '{label} · {humidity} humidity',
  'wx.feelsLike': 'Feels like', 'wx.dewPoint': 'Dew point',

  'energy.summaryLine': '{status} · {pct} self-consumption'
};
