import React, { useEffect, useState } from 'react';

function App() {
  const [pendentes, setPendentes] = useState([]);
  const [classificados, setClassificados] = useState([]);
  const [form, setForm] = useState({ titulo: '', descricao: '', tipo_cliente: 'GRATUITO' });
  const API = import.meta.env.VITE_API_BASE || 'http://localhost:3000';

  const fetchLists = async () => {
    const p = await fetch(`${API}/tickets?status=PENDENTE`).then(r=>r.json());
    setPendentes(p);
    const c = await fetch(`${API}/tickets?status=CLASSIFICADO`).then(r=>r.json());
    setClassificados(c);
  };
  useEffect(()=>{ fetchLists(); }, []);

  const createTicket = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API}/tickets`, {
      method: 'POST',
      headers: {'content-type':'application/json'},
      body: JSON.stringify(form)
    });
    if (!res.ok) {
      const err = await res.json().catch(()=>({}));
      alert('Erro ao criar ticket: ' + (err.error || res.statusText));
      return;
    }
    setForm({ titulo:'', descricao:'', tipo_cliente:'GRATUITO' });
    fetchLists();
  };

  const processQueue = async () => {
    const res = await fetch(`${API}/tickets/process`, { method: 'POST' });
    if (!res.ok) return alert('Erro ao processar fila.');
    await fetchLists();
    alert('Processamento concluído.');
  };

  return (
    <div style={{ padding:20, fontFamily:'Arial, sans-serif' }}>
      <h1>Gestor de Prioridade</h1>
      <div style={{ display:'flex', gap:20 }}>
        <form onSubmit={createTicket} style={{ minWidth:320 }}>
          <h2>Criar Ticket</h2>
          <input placeholder="Título" value={form.titulo} onChange={e=>setForm({...form,titulo:e.target.value})} required/>
          <textarea placeholder="Descrição" value={form.descricao} onChange={e=>setForm({...form,descricao:e.target.value})}/>
          <select value={form.tipo_cliente} onChange={e=>setForm({...form,tipo_cliente:e.target.value})}>
            <option value="GRATUITO">GRATUITO</option>
            <option value="BASICO">BASICO</option>
            <option value="PREMIUM">PREMIUM</option>
          </select>
          <button type="submit">Criar</button>
          <hr/>
          <button type="button" onClick={processQueue}>Processar Fila Pendente</button>
        </form>

        <div style={{flex:1}}>
          <h2>Fila Pendente</h2>
          <ul>{pendentes.map(t => <li key={t.id}><b>{t.titulo}</b> - {t.tipo_cliente}</li>)}</ul>
          <h2>Fila Classificada</h2>
          <ul>{classificados.map(t => <li key={t.id}><b>{t.titulo}</b> - {t.urgencia_calculada} ({t.tipo_cliente})</li>)}</ul>
        </div>
      </div>
    </div>
  );
}

export default App;
