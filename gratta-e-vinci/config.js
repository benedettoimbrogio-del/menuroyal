/* =============================================================================
   GRATTA E VINCI ROYAL — Configurazione
   Modifica questo file per personalizzare locale, colori, premi e probabilità.
   NB: il premio lo decide il SERVER (urna a scorte annuali, tabella public.prizes).
   (Testo storico) I pesi sono relativi: la probabilità di un premio è peso / somma dei pesi.
   Con i valori predefiniti: premi piccoli = 75%, jackpot = 25%.
   Per abilitare "Ritenta" (nessun premio), alza il suo peso sopra 0
   (ricorda che così i percentuali degli altri premi scendono in proporzione).
   ============================================================================= */

window.CONFIG = {
  localeName: "Royal Randazzo",
  tagline: "Ristorante · Pizzeria · Randazzo",
  title: "Gratta e Vinci",
  subtitle: "Un biglietto ogni 15 € di spesa",
  logoUrl: "assets/logo_royal.png",
  codePrefix: "RYL",

  /* Backend monouso (Supabase, progetto "gratta e vinci").
     La chiave anon è PUBBLICA per natura: le tabelle sono chiuse (RLS senza policy)
     e la pagina può solo chiamare le RPC check_code / claim_code. */
  supabaseUrl: "https://ykggczyzvmlpuecffqlb.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlrZ2djenl6dm1scHVlY2ZmcWxiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU1NTczNTEsImV4cCI6MjExMTEzMzM1MX0.3RuIbrtCcyClLzLpAz8fjD3xJx03m93GLLp9u2Lalfk",

  colors: {
    background: "#FEF8EC",
    backgroundAlt: "#FCF5E5",
    burgundy: "#4A2C14",
    burgundyLight: "#6B4A2A",
    gold: "#C9A227",
    goldSoft: "#F3D58A",
    cream: "#4A2C14",
    creamDim: "#6B4A2A",
    card: "#FCF5E5"
  },

  /* Soglia di raschiatura (0–1): oltre questo valore il resto si scopre da solo.
     Consigliato: 0.50–0.60 */
  scratchThreshold: 0.55,

  validityText: "Valido sul prossimo ordine entro 30 giorni.",
  redeemText: "Mostra questa schermata alla cassa, oppure fai uno screenshot.",

  /* Testo per iPhone / PlayStation (al posto di validityText). */
  jackpotText: "Per il ritiro del premio rivolgiti al locale mostrando questa schermata.",

  /* "icon" = id dell'icona (il server la manda già nel campo icon; questo è il ripiego).
     SOLO etichette, descrizioni e icone di riserva. NESSUN peso: il premio lo decide
     il SERVER (tabella public.prizes, estrazione a urna sulle scorte annuali). */
  prizes: [
    { id: "iphone", label: "iPhone 18 o Bimby (a scelta del vincitore)", description: "Hai vinto un iPhone 18 o un Bimby, a scelta! Mostra questa schermata al locale per il ritiro.", isJackpot: true, icon: "iphone" },
    { id: "playstation", label: "PlayStation 5, TV 60\", Tineco, Dyson Airwrap o Buono da 1.000 € da spendere al Royal (a scelta del vincitore)", description: "Hai vinto un premio a scelta tra PlayStation 5, TV 60 pollici, Tineco, Dyson Airwrap o Buono da 1.000 € da spendere al Royal! Mostra questa schermata al locale per il ritiro.", isJackpot: true, icon: "grande_premio" },
    { id: "ps5_set", label: "PlayStation 5, TV 60\", Tineco, Dyson Airwrap o Buono da 1.000 € da spendere al Royal (a scelta del vincitore)", description: "Hai vinto un premio a scelta tra PlayStation 5, TV 60 pollici, Tineco, Dyson Airwrap o Buono da 1.000 € da spendere al Royal! Mostra questa schermata al locale per il ritiro.", isJackpot: true, icon: "grande_premio" },
    { id: "tv60", label: "PlayStation 5, TV 60\", Tineco, Dyson Airwrap o Buono da 1.000 € da spendere al Royal (a scelta del vincitore)", description: "Hai vinto un premio a scelta tra PlayStation 5, TV 60 pollici, Tineco, Dyson Airwrap o Buono da 1.000 € da spendere al Royal! Mostra questa schermata al locale per il ritiro.", isJackpot: true, icon: "grande_premio" },
    { id: "tv60_2", label: "PlayStation 5, TV 60\", Tineco, Dyson Airwrap o Buono da 1.000 € da spendere al Royal (a scelta del vincitore)", description: "Hai vinto un premio a scelta tra PlayStation 5, TV 60 pollici, Tineco, Dyson Airwrap o Buono da 1.000 € da spendere al Royal! Mostra questa schermata al locale per il ritiro.", isJackpot: true, icon: "grande_premio" },
    { id: "casa_beauty", label: "Friggitrice ad aria, Piastra ghd, Cofanetto Skincare, Macchina del caffè o Buono da 500 € da spendere al Royal (a scelta del vincitore)", description: "Hai vinto un premio a scelta tra friggitrice ad aria, piastra ghd, cofanetto skincare, macchina del caffè o Buono da 500 € da spendere al Royal! Mostra questa schermata al locale per il ritiro.", isJackpot: true, icon: "casa_beauty" },
    { id: "pizza", label: "Pizza Margherita gratis", description: "Una Pizza Margherita omaggio sul prossimo ordine.", isJackpot: false, icon: "pizza" },
    { id: "buono10", label: "Buono da 10 €", description: "Hai vinto un buono da 10 €! Valido dal lunedì al venerdì. Mostra questa schermata al locale.", isJackpot: false },
    { id: "buono5", label: "Buono da 5 €", description: "Hai vinto un buono da 5 € da usare al tuo prossimo ordine! Mostra questa schermata al locale.", isJackpot: false, icon: "buono5" },
    { id: "tazza", label: "Tazza bianca Royal", description: "Hai vinto una tazza bianca Royal! Mostra questa schermata al locale per il ritiro.", isJackpot: false, icon: "tazza" },
    { id: "bibita", label: "Bibita analcolica omaggio", description: "Una bibita analcolica omaggio sul prossimo ordine.", isJackpot: false },
    { id: "patatine", label: "Patatine omaggio", description: "Patatine omaggio sul prossimo ordine.", isJackpot: false },
    { id: "crocchette", label: "Crocchette di patate omaggio", description: "Crocchette di patate omaggio sul prossimo ordine.", isJackpot: false, icon: "crocchette" },
    { id: "petali", label: "Petali di patate omaggio", description: "Petali di patate omaggio sul prossimo ordine.", isJackpot: false, icon: "petali" },
    { id: "spirale", label: "Spirali di patate omaggio", description: "Spirali di patate omaggio sul prossimo ordine.", isJackpot: false, icon: "spirale" },
    { id: "arancinetti", label: "Arancinetti omaggio", description: "Arancinetti omaggio sul prossimo ordine.", isJackpot: false, icon: "arancinetti" },
    { id: "ritenta", label: "Ritenta", description: "Non hai vinto questa volta. Ritenta: un biglietto ogni 15 € di spesa!", isJackpot: false, isLosing: true }
  ]
};
