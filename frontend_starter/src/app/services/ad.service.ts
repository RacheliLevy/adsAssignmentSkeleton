export class AdService {
  baseUrl = 'https://localhost:5001/api/ads'; // update if your backend uses another port

  async getAll(q?: string) {
    const res = await fetch(this.baseUrl);
    const data = await res.json();
    if (q) {
      return data.filter((d:any) => d.title.toLowerCase().includes(q.toLowerCase()));
    }
    return data;
  }

  async get(id:string) {
    const res = await fetch(`${this.baseUrl}/${id}`);
    return res.json();
  }

  async create(ad:any) {
    const res = await fetch(this.baseUrl, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(ad)
    });
    return res.json();
  }

  async update(id:string, ad:any) {
    await fetch(`${this.baseUrl}/${id}`, {
      method: 'PUT',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify(ad)
    });
    return this.get(id);
  }

  async delete(id:string) {
    await fetch(`${this.baseUrl}/${id}`, { method: 'DELETE' });
  }
}
