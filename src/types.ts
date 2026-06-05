export interface Kund { kundnr: string; kundnamn: string; land: string; }
export interface Meddelande { id: string; kundnr: string; kundnamn: string; avsandare: string; mottagare: string; datum: string; kategori: string; amne: string; las: boolean; borttaget: boolean; arkiverat: boolean; status: string; kontor: string; }
export interface MeddelandeDetail extends Meddelande { innehall: string; bilagor: Bilaga[]; }
export interface Bilaga { filnamn: string; storlek?: number; url: string; }
export interface Utskick { id: string; kundnr: string; kundnamn: string; avsandare: string; mottagare: string; datum: string; kategori: string; amne: string; las: boolean; borttaget: boolean; arkiverat: boolean; visasTill: string; }
export interface UtskickDetail extends Utskick { innehall: string; bilagor: { filnamn: string; url: string; }[]; }
export interface Dokument { dokumentnamn: string; forbindelse: string; dokumentdatum: string; utskicksdatum: string; skickatsTill: string; visasTill: string; last: boolean; borttaget: boolean; arkiverat: boolean; }
export interface Kuvert { kuvertId: string; kundnr: string; kundnamn: string; datum: string; mall: string; kanal: string; status: string; }
export interface UtskickInstallning { kategori: string; avser: string; forbindelse: string; papper: boolean; internet: boolean; }
export interface Informationssamband { id: string; systembeteckning: string; informationsId: string; publiceraAutomatiskt: boolean; }
export interface PubliceringJobb { jobbId: string; systembeteckning: string; informationsId: string; leveranstidpunkt: string; status: string; }
export interface Informationsprodukt { id: string; namn: string; land: string; status: string; }
export interface Debiteringsuppgift { produktid: string; meddelandeid: string; systembeteckning: string; antsKodInternet: string; antsKodEjInternet: string; resultatstalle: string; }
export interface MassutskickItem { meddId: string; land: string; avsandare: string; amne: string; utskicksdatum: string; notifieringskategori: string; meddelande: string; status: string; }
export interface PagedResult<T> { total: number; items: T[]; }
