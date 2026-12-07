export type AlbumId = 'matrimonio' | 'viaggio'

export interface AlbumConfig {
  id: AlbumId
  /** Etichetta della scheda */
  label: string
  /** Testo del pulsante che porta a questo album */
  ctaLabel: string
  /** Riga sotto il titolo dell'album */
  subtitle: string
  /** Cartella in public/images/foto/ con la selezione di foto mostrate sul sito */
  folder: string
  /**
   * Link condiviso all'album completo su Google Foto
   * (es. https://photos.app.goo.gl/...). Lascia vuoto per nascondere il pulsante.
   */
  googlePhotosUrl: string
  /**
   * Link opzionale a un secondo album Google con scatti extra della stessa
   * giornata: mostra un pulsante secondario sotto l'album completo.
   */
  extraPhotosUrl?: string
  /**
   * Immagine opzionale mostrata come banner in cima all'album
   * (es. la mappa dell'itinerario del viaggio).
   */
  mapImage?: string
  /**
   * true se l'album Google Foto è collaborativo: mostra l'invito
   * ad aggiungere le proprie foto.
   */
  guestsCanContribute: boolean
}

export const ALBUMS: AlbumConfig[] = [
  {
    id: 'matrimonio',
    label: 'Il matrimonio',
    ctaLabel: 'Guarda le foto del matrimonio',
    subtitle: '13 settembre 2026 · Villa Caiselli',
    folder: 'matrimonio',
    googlePhotosUrl: 'https://photos.app.goo.gl/evmPVhDgMRafaPFJA',
    extraPhotosUrl: 'https://photos.app.goo.gl/BsNUonbdaMGdpoHs5',
    guestsCanContribute: false,
  },
  {
    id: 'viaggio',
    label: 'Il viaggio di nozze',
    ctaLabel: 'Guarda le foto del viaggio di nozze',
    subtitle: 'Giappone',
    folder: 'viaggio',
    googlePhotosUrl: 'https://photos.app.goo.gl/XuYxrFTpEY1XKdWN9',
    mapImage: '/images/foto/viaggio-mappa.jpg',
    guestsCanContribute: false,
  },
]

export const DEFAULT_ALBUM: AlbumId = 'matrimonio'

export const THANK_YOU_TEXT =
  'Grazie per aver contribuito a rendere questa giornata indimenticabile, e per averci permesso di viaggiare in un Paese che ci ha regalato tantissimo: dalle lezioni di vita ai centimetri in vita!'
