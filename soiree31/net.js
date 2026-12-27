// Liaison en direct entre l'écran et les téléphones. Rien n'est enregistré : les messages passent puis disparaissent.
const Net = (() => {
  const HOST = 'rscyrnckhxuisvasnzwy.supabase.co', KEY = 'sb_publishable_fcL1QBqT1_2yintE7i3gPQ_DOcRIWc_';
  // Envoie un message, avec deux nouvelles tentatives si le réseau hésite.
  async function send(topic, payload, tries = 3) {
    for (let k = 0; k < tries; k++) {
      try {
        const r = await fetch(`https://${HOST}/realtime/v1/api/broadcast`, { method: 'POST',
          headers: { apikey: KEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: [{ topic, event: 'm', payload, private: false }] }), signal: AbortSignal.timeout?.(6000) });
        if (r.ok) return true;
        if (r.status >= 400 && r.status < 500 && r.status !== 429) return false;
      } catch (e) {}
      await new Promise(f => setTimeout(f, 300 + 700 * k));
    }
    return false;
  }
  // Écoute un canal et se reconnecte tout seul. status(true/false) dit si la liaison tient.
  function listen(topic, onMsg, status) {
    let ws, ref = 0, beat, wait = 500, pending = 0, dead = false, again;
    const tx = (t, event, payload) => ws.readyState === 1 && ws.send(JSON.stringify({ topic: t, event, payload, ref: String(++ref), join_ref: '1' }));
    const open = () => {
      clearTimeout(again); if (dead) return;
      const me = ws = new WebSocket(`wss://${HOST}/realtime/v1/websocket?apikey=${KEY}&vsn=1.0.0`);
      me.onopen = () => {
        pending = 0;
        tx('realtime:' + topic, 'phx_join', { config: { broadcast: { self: false, ack: false }, presence: { key: '' }, private: false } });
        clearInterval(beat);
        beat = setInterval(() => { if (pending++ > 1) return me.close(); tx('phoenix', 'heartbeat', {}); }, 15000);
      };
      me.onmessage = e => {
        const m = JSON.parse(e.data);
        if (m.topic === 'phoenix') { pending = 0; return; }
        if (m.event === 'phx_reply' && m.payload.status === 'ok') { wait = 500; status(true); }
        else if (m.event === 'phx_reply' || m.event === 'phx_error' || m.event === 'phx_close') me.close();
        else if (m.event === 'broadcast' && m.payload.event === 'm') onMsg(m.payload.payload);
      };
      me.onclose = () => { if (me !== ws) return; clearInterval(beat); status(false); if (!dead) again = setTimeout(open, wait = Math.min(8000, wait * 1.7)); };
    };
    open();
    // Au réveil du téléphone, on vérifie la liaison tout de suite.
    document.addEventListener('visibilitychange', () => { if (!document.hidden && ws.readyState > 1) open(); });
    addEventListener('online', () => { if (ws.readyState > 1) open(); });
    return () => { dead = true; ws.close(); };
  }
  return { send, listen };
})();
