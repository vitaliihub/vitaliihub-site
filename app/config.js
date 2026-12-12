// Настройки веб-приложения. Меняется только здесь.
window.BTCM_CONFIG = {
  // Откуда брать данные: папка в DigitalOcean Spaces, куда app_export.py выкладывает JSON.
  // Пример: "https://vitaliihub-data.ams3.digitaloceanspaces.com/app/v1/"
  // Пусто — приложение показывает демо-данные (для проверки вида).
  DATA_URL: "https://vitaliihub-data.ams3.digitaloceanspaces.com/app/v1/",
  // Публичный канал (витрина) и вход в закрытый канал через бота доступа
  TG_SHOWCASE: "https://t.me/btc_monitor_daily",
  TG_CLOSED: "https://t.me/+s2g0qEtauag0Njgy",
  TRIAL_DAYS: 14,
  REFRESH_SEC: 60
};
