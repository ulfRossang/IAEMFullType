import { apiFetch } from '../../api';
import type { Debiteringsuppgift } from '../../types';

const BTN = 'bg-[#1565c0] text-white rounded-full px-4 py-1.5 text-sm cursor-pointer hover:bg-[#0d52a8] border-0';
const BTN_SEC = 'bg-white border border-gray-400 text-gray-700 rounded-full px-4 py-1.5 text-sm cursor-pointer hover:bg-gray-50';
const INPUT = 'border border-gray-300 rounded-md px-3 py-1.5 text-sm focus:outline-none focus:border-[#1565c0] w-full';
const PANEL = 'bg-white border border-gray-200 rounded shadow-sm';

class PageDebitering extends HTMLElement {
  private rows: Debiteringsuppgift[] = [];
  private selectedRow: Debiteringsuppgift | null = null;

  connectedCallback() {
    this.innerHTML = `
      <div>
        <h1>Debiteringsuppgifter</h1>
        <div class="flex gap-4 items-start">
          <div class="flex-1 space-y-4">
            <!-- Table -->
            <div class="${PANEL}">
              <div class="px-4 pt-4 pb-1">
                <h2 class="text-[#1565c0] font-bold text-base">Debiteringsuppgifter</h2>
                <div class="mt-3 border-t border-gray-100"></div>
              </div>
              <div class="px-4 pb-4 pt-3">
                <table class="hb-table">
                  <thead>
                    <tr>
                      <th class="w-10"></th>
                      <th>Produkt-ID</th>
                      <th>Medd-ID</th>
                      <th>Systembeteckning</th>
                      <th>ANTS-kod internet</th>
                      <th>ANTS-kod ej internet</th>
                      <th>Resultatställe</th>
                    </tr>
                  </thead>
                  <tbody id="deb-tbody"></tbody>
                </table>
                <div class="flex gap-3 mt-4">
                  <button id="btn-ta-bort" class="${BTN_SEC}">Ta bort markerade</button>
                </div>
              </div>
            </div>

            <!-- Form -->
            <div class="${PANEL}">
              <div class="px-4 pt-4 pb-1">
                <h2 class="text-[#1565c0] font-bold text-base">Redigera / Lägg till</h2>
                <div class="mt-3 border-t border-gray-100"></div>
              </div>
              <div class="px-4 pb-4 pt-3">
                <div class="grid grid-cols-3 gap-3 mb-4 max-w-2xl">
                  <div>
                    <label class="block text-xs text-gray-500 mb-1">Produkt-ID</label>
                    <input id="f-produktid" class="${INPUT}" />
                  </div>
                  <div>
                    <label class="block text-xs text-gray-500 mb-1">Medd-ID</label>
                    <input id="f-meddid" class="${INPUT}" />
                  </div>
                  <div>
                    <label class="block text-xs text-gray-500 mb-1">Systembeteckning</label>
                    <input id="f-sys" class="${INPUT}" />
                  </div>
                  <div>
                    <label class="block text-xs text-gray-500 mb-1">ANTS-kod internet</label>
                    <input id="f-ants-i" class="${INPUT}" />
                  </div>
                  <div>
                    <label class="block text-xs text-gray-500 mb-1">ANTS-kod ej internet</label>
                    <input id="f-ants-ej" class="${INPUT}" />
                  </div>
                  <div>
                    <label class="block text-xs text-gray-500 mb-1">Resultatställe</label>
                    <input id="f-res" class="${INPUT}" />
                  </div>
                </div>
                <div id="save-msg" class="hidden mb-3 text-green-700 text-sm font-medium">&#10003; Sparad</div>
                <div class="flex gap-3">
                  <button id="btn-spara" class="${BTN}">Spara ny</button>
                  <button id="btn-andra" class="${BTN}">Ändra</button>
                  <button id="btn-avbryt" class="${BTN_SEC}">Avbryt</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    this.init();
    this.loadRows();
  }

  private init() {
    this.querySelector('#btn-spara')!.addEventListener('click', async () => {
      const body = this.getFormBody();
      try {
        if (this.selectedRow) {
          await apiFetch<Debiteringsuppgift>(`/debiteringsuppgifter/${this.selectedRow.produktid}`, {
            method: 'PUT',
            body: JSON.stringify(body),
          });
        } else {
          await apiFetch<Debiteringsuppgift>('/debiteringsuppgifter', {
            method: 'POST',
            body: JSON.stringify(body),
          });
        }
        await this.loadRows();
        this.showMsg('✓ Sparad');
      } catch (err) {
        alert('Fel: ' + (err as Error).message);
      }
    });

    this.querySelector('#btn-andra')!.addEventListener('click', async () => {
      if (!this.selectedRow) return;
      const body = this.getFormBody();
      try {
        await apiFetch<Debiteringsuppgift>(`/debiteringsuppgifter/${this.selectedRow.produktid}`, {
          method: 'PUT',
          body: JSON.stringify(body),
        });
        await this.loadRows();
        this.showMsg('✓ Ändrad');
      } catch (err) {
        alert('Fel: ' + (err as Error).message);
      }
    });

    this.querySelector('#btn-avbryt')!.addEventListener('click', () => {
      this.selectedRow = null;
      ['f-produktid', 'f-meddid', 'f-sys', 'f-ants-i', 'f-ants-ej', 'f-res'].forEach(id => {
        (this.querySelector(`#${id}`) as HTMLInputElement).value = '';
      });
    });

    this.querySelector('#btn-ta-bort')!.addEventListener('click', async () => {
      const toDelete: string[] = [];
      this.querySelectorAll<HTMLInputElement>('#deb-tbody input[type="checkbox"]').forEach((cb, i) => {
        if (cb.checked) toDelete.push(this.rows[i].produktid);
      });
      try {
        for (const produktid of toDelete) {
          await apiFetch<null>(`/debiteringsuppgifter/${produktid}`, { method: 'DELETE' });
        }
        await this.loadRows();
      } catch (err) {
        alert('Fel: ' + (err as Error).message);
      }
    });
  }

  private getFormBody(): Debiteringsuppgift {
    return {
      produktid:         (this.querySelector('#f-produktid') as HTMLInputElement).value.trim(),
      meddelandeid:      (this.querySelector('#f-meddid') as HTMLInputElement).value.trim(),
      systembeteckning:  (this.querySelector('#f-sys') as HTMLInputElement).value.trim(),
      antsKodInternet:   (this.querySelector('#f-ants-i') as HTMLInputElement).value.trim(),
      antsKodEjInternet: (this.querySelector('#f-ants-ej') as HTMLInputElement).value.trim(),
      resultatstalle:    (this.querySelector('#f-res') as HTMLInputElement).value.trim(),
    };
  }

  private showMsg(text: string) {
    const msg = this.querySelector('#save-msg')!;
    msg.textContent = text;
    msg.classList.remove('hidden');
    setTimeout(() => { msg.classList.add('hidden'); msg.textContent = '✓ Sparad'; }, 2500);
  }

  private async loadRows() {
    try {
      this.rows = await apiFetch<Debiteringsuppgift[]>('/debiteringsuppgifter');
      this.selectedRow = null;
      this.renderRows();
    } catch (err) {
      alert('Fel: ' + (err as Error).message);
    }
  }

  private renderRows() {
    const tbody = this.querySelector('#deb-tbody')!;
    tbody.innerHTML = '';
    this.rows.forEach((r, i) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td style="text-align:center"><input type="checkbox" data-idx="${i}"></td>
        <td><button class="link">${r.produktid}</button></td>
        <td>${r.meddelandeid}</td>
        <td>${r.systembeteckning}</td>
        <td>${r.antsKodInternet}</td>
        <td>${r.antsKodEjInternet}</td>
        <td>${r.resultatstalle}</td>
      `;
      tr.querySelector('button.link')!.addEventListener('click', () => {
        this.selectedRow = r;
        (this.querySelector('#f-produktid') as HTMLInputElement).value = r.produktid;
        (this.querySelector('#f-meddid') as HTMLInputElement).value    = r.meddelandeid !== '-' ? r.meddelandeid : '';
        (this.querySelector('#f-sys') as HTMLInputElement).value       = r.systembeteckning;
        (this.querySelector('#f-ants-i') as HTMLInputElement).value    = r.antsKodInternet;
        (this.querySelector('#f-ants-ej') as HTMLInputElement).value   = r.antsKodEjInternet;
        (this.querySelector('#f-res') as HTMLInputElement).value       = r.resultatstalle;
      });
      tbody.appendChild(tr);
    });
  }
}

customElements.define('page-debitering', PageDebitering);
