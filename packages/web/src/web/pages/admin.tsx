import { useEffect, useState } from 'react';
import { authClient, captureToken, clearToken, getToken } from '@/lib/auth';
import {
  useGroupsAdmin,
  useTeam,
  useFounders,
  useGroupMutations,
  useTeamMutations,
  useFounderMutations,
} from '@/queries/community';

type Tab = 'groups' | 'team' | 'founders';

// ---------------------------------------------------------------------------
// Login
// ---------------------------------------------------------------------------
function Login({ onDone }: { onDone: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error } = await authClient.signIn.email(
      { email, password },
      { onSuccess: captureToken },
    );
    setLoading(false);
    if (error) {
      setError(error.message || 'Login fehlgeschlagen.');
      return;
    }
    onDone();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--brand-violet-1)] px-6">
      <form
        onSubmit={submit}
        className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-8 space-y-5"
      >
        <div className="text-center">
          <p className="font-heading text-xs tracking-[0.3em] uppercase text-[var(--brand-orange-2)]">
            Salty Sisters
          </p>
          <h1 className="font-poster text-3xl text-[var(--brand-violet-1)] mt-1">Admin</h1>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">E-Mail</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange-2)]"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Passwort</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange-2)]"
          />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-[var(--brand-orange-2)] text-white font-heading font-bold uppercase tracking-wide py-3 hover:bg-[var(--brand-orange-3)] transition-colors disabled:opacity-60"
        >
          {loading ? '…' : 'Anmelden'}
        </button>
      </form>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Small reusable field helpers
// ---------------------------------------------------------------------------
const inputCls =
  'w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--brand-orange-2)]';

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-xs font-medium text-gray-600 mb-1">{label}</span>
      {children}
    </label>
  );
}

// Save / delete feedback banner shown inside a form.
type Status = { type: 'ok' | 'err'; msg: string } | null;

function StatusBanner({ status }: { status: Status }) {
  if (!status) return null;
  return (
    <div
      role="status"
      className={`rounded-lg px-3 py-2 text-sm font-medium ${
        status.type === 'ok'
          ? 'bg-green-50 text-green-700 border border-green-200'
          : 'bg-red-50 text-red-700 border border-red-200'
      }`}
    >
      {status.type === 'ok' ? '✓ ' : '⚠ '}
      {status.msg}
    </div>
  );
}

function errMsg(e: unknown): string {
  if (e && typeof e === 'object' && 'message' in e && typeof (e as { message: unknown }).message === 'string') {
    return (e as { message: string }).message;
  }
  return 'Unbekannter Fehler. Bitte erneut versuchen.';
}

// ---------------------------------------------------------------------------
// Groups tab
// ---------------------------------------------------------------------------
type GroupForm = {
  id?: number;
  name: string;
  region: string;
  description: string;
  lat: string;
  lng: string;
  radiusMeters: string;
  contactEmail: string;
  sortOrder: string;
};

const emptyGroup: GroupForm = {
  name: '',
  region: '',
  description: '',
  lat: '',
  lng: '',
  radiusMeters: '6000',
  contactEmail: '',
  sortOrder: '0',
};

function GroupsTab() {
  const { data: groups = [], isLoading } = useGroupsAdmin(true);
  const { create, update, remove } = useGroupMutations();
  const [form, setForm] = useState<GroupForm>(emptyGroup);
  const [status, setStatus] = useState<Status>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const editing = form.id != null;
  const saving = create.isPending || update.isPending;

  function edit(g: (typeof groups)[number]) {
    setStatus(null);
    setForm({
      id: g.id,
      name: g.name,
      region: g.region,
      description: g.description,
      lat: String(g.lat),
      lng: String(g.lng),
      radiusMeters: String(g.radiusMeters),
      contactEmail: g.contactEmail,
      sortOrder: String(g.sortOrder),
    });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const lat = Number(form.lat);
    const lng = Number(form.lng);
    if (Number.isNaN(lat) || Number.isNaN(lng)) {
      setStatus({ type: 'err', msg: 'Breitengrad und Längengrad müssen Zahlen sein.' });
      return;
    }
    const payload = {
      name: form.name.trim(),
      region: form.region.trim(),
      description: form.description,
      lat,
      lng,
      radiusMeters: Number(form.radiusMeters) || 6000,
      contactEmail: form.contactEmail.trim(),
      sortOrder: Number(form.sortOrder) || 0,
    };
    try {
      if (editing) {
        await update.mutateAsync({ id: form.id!, ...payload });
        setStatus({ type: 'ok', msg: `"${payload.name}" gespeichert.` });
      } else {
        await create.mutateAsync(payload);
        setStatus({ type: 'ok', msg: `"${payload.name}" angelegt.` });
      }
      setForm(emptyGroup);
    } catch (err) {
      setStatus({ type: 'err', msg: errMsg(err) });
    }
  }

  async function del(g: (typeof groups)[number]) {
    if (!confirm(`"${g.name}" löschen?`)) return;
    setStatus(null);
    setDeletingId(g.id);
    try {
      await remove.mutateAsync({ id: g.id });
      setStatus({ type: 'ok', msg: `"${g.name}" gelöscht.` });
      if (form.id === g.id) setForm(emptyGroup);
    } catch (err) {
      setStatus({ type: 'err', msg: errMsg(err) });
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div>
        <h3 className="font-heading font-bold text-lg mb-4 text-[var(--brand-violet-1)]">
          Gruppen ({groups.length})
        </h3>
        {isLoading && <p className="text-sm text-gray-500">Lädt…</p>}
        <div className="space-y-3">
          {groups.map((g) => (
            <div
              key={g.id}
              className="rounded-xl border border-gray-200 bg-white p-4 flex items-start justify-between gap-4"
            >
              <div>
                <p className="font-semibold">{g.name}</p>
                <p className="text-sm text-gray-500">{g.region}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {g.lat.toFixed(4)}, {g.lng.toFixed(4)} · {g.radiusMeters} m ·{' '}
                  {g.contactEmail}
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => edit(g)}
                  className="text-sm px-3 py-1 rounded-md bg-[var(--brand-violet-1)] text-white"
                >
                  Bearbeiten
                </button>
                <button
                  onClick={() => del(g)}
                  disabled={deletingId === g.id}
                  className="text-sm px-3 py-1 rounded-md bg-red-100 text-red-700 disabled:opacity-50"
                >
                  {deletingId === g.id ? 'Löscht…' : 'Löschen'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={save} className="rounded-xl border border-gray-200 bg-white p-5 space-y-3 h-fit sticky top-6">
        <h3 className="font-heading font-bold text-lg text-[var(--brand-violet-1)]">
          {editing ? 'Gruppe bearbeiten' : 'Neue Gruppe'}
        </h3>
        <Field label="Name">
          <input className={inputCls} value={form.name} required onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </Field>
        <Field label="Region (z.B. Zürich, Schweiz)">
          <input className={inputCls} value={form.region} required onChange={(e) => setForm({ ...form, region: e.target.value })} />
        </Field>
        <Field label="Beschreibung">
          <textarea className={inputCls} rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Breitengrad (lat)">
            <input className={inputCls} value={form.lat} required inputMode="decimal" onChange={(e) => setForm({ ...form, lat: e.target.value })} />
          </Field>
          <Field label="Längengrad (lng)">
            <input className={inputCls} value={form.lng} required inputMode="decimal" onChange={(e) => setForm({ ...form, lng: e.target.value })} />
          </Field>
        </div>
        <p className="text-xs text-gray-400 -mt-1">
          Tipp: Koordinaten aus Google Maps (Rechtsklick auf den Ort). Öffentlich wird die Position nur ungefähr als Kreis angezeigt.
        </p>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Radius (Meter)">
            <input className={inputCls} value={form.radiusMeters} inputMode="numeric" onChange={(e) => setForm({ ...form, radiusMeters: e.target.value })} />
          </Field>
          <Field label="Sortierung">
            <input className={inputCls} value={form.sortOrder} inputMode="numeric" onChange={(e) => setForm({ ...form, sortOrder: e.target.value })} />
          </Field>
        </div>
        <Field label="Kontakt E-Mail">
          <input className={inputCls} type="email" value={form.contactEmail} required onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} />
        </Field>
        <StatusBanner status={status} />
        <div className="flex gap-2 pt-1">
          <button type="submit" disabled={saving} className="flex-1 rounded-lg bg-[var(--brand-orange-2)] text-white font-bold py-2.5 hover:bg-[var(--brand-orange-3)] disabled:opacity-60">
            {saving ? 'Speichert…' : editing ? 'Speichern' : 'Anlegen'}
          </button>
          {editing && (
            <button type="button" onClick={() => { setForm(emptyGroup); setStatus(null); }} className="rounded-lg border border-gray-300 px-4 py-2.5">
              Abbrechen
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Person tab (shared by Team & Founders)
// ---------------------------------------------------------------------------
type PersonForm = {
  id?: number;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  sortOrder: string;
};
const emptyPerson: PersonForm = { name: '', role: '', bio: '', photoUrl: '', sortOrder: '0' };

function PersonTab({
  title,
  items,
  isLoading,
  mut,
}: {
  title: string;
  items: Array<{ id: number; name: string; role: string; bio: string; photoUrl: string | null; sortOrder: number }>;
  isLoading: boolean;
  mut: ReturnType<typeof useTeamMutations>;
}) {
  const [form, setForm] = useState<PersonForm>(emptyPerson);
  const [status, setStatus] = useState<Status>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const editing = form.id != null;
  const saving = mut.create.isPending || mut.update.isPending;

  function edit(p: (typeof items)[number]) {
    setStatus(null);
    setForm({ id: p.id, name: p.name, role: p.role, bio: p.bio, photoUrl: p.photoUrl ?? '', sortOrder: String(p.sortOrder) });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const payload = {
      name: form.name.trim(),
      role: form.role,
      bio: form.bio,
      photoUrl: form.photoUrl.trim() === '' ? null : form.photoUrl.trim(),
      sortOrder: Number(form.sortOrder) || 0,
    };
    try {
      if (editing) {
        await mut.update.mutateAsync({ id: form.id!, ...payload });
        setStatus({ type: 'ok', msg: `"${payload.name}" gespeichert.` });
      } else {
        await mut.create.mutateAsync(payload);
        setStatus({ type: 'ok', msg: `"${payload.name}" angelegt.` });
      }
      setForm(emptyPerson);
    } catch (err) {
      setStatus({ type: 'err', msg: errMsg(err) });
    }
  }

  async function del(p: (typeof items)[number]) {
    if (!confirm(`"${p.name}" löschen?`)) return;
    setStatus(null);
    setDeletingId(p.id);
    try {
      await mut.remove.mutateAsync({ id: p.id });
      setStatus({ type: 'ok', msg: `"${p.name}" gelöscht.` });
      if (form.id === p.id) setForm(emptyPerson);
    } catch (err) {
      setStatus({ type: 'err', msg: errMsg(err) });
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div>
        <h3 className="font-heading font-bold text-lg mb-4 text-[var(--brand-violet-1)]">
          {title} ({items.length})
        </h3>
        {isLoading && <p className="text-sm text-gray-500">Lädt…</p>}
        {!isLoading && items.length === 0 && <p className="text-sm text-gray-500">Noch keine Einträge.</p>}
        <div className="space-y-3">
          {items.map((p) => (
            <div key={p.id} className="rounded-xl border border-gray-200 bg-white p-4 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                {p.photoUrl ? (
                  <img src={p.photoUrl} alt={p.name} className="w-12 h-12 rounded-full object-cover" />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500">
                    {p.name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-sm text-gray-500">{p.role}</p>
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button onClick={() => edit(p)} className="text-sm px-3 py-1 rounded-md bg-[var(--brand-violet-1)] text-white">
                  Bearbeiten
                </button>
                <button
                  onClick={() => del(p)}
                  disabled={deletingId === p.id}
                  className="text-sm px-3 py-1 rounded-md bg-red-100 text-red-700 disabled:opacity-50"
                >
                  {deletingId === p.id ? 'Löscht…' : 'Löschen'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={save} className="rounded-xl border border-gray-200 bg-white p-5 space-y-3 h-fit sticky top-6">
        <h3 className="font-heading font-bold text-lg text-[var(--brand-violet-1)]">
          {editing ? 'Eintrag bearbeiten' : 'Neuer Eintrag'}
        </h3>
        <Field label="Name">
          <input className={inputCls} value={form.name} required onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </Field>
        <Field label="Rolle">
          <input className={inputCls} value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
        </Field>
        <Field label="Bio">
          <textarea className={inputCls} rows={4} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
        </Field>
        <Field label="Foto-URL (z.B. /photos/celina-solo.jpg)">
          <input className={inputCls} value={form.photoUrl} onChange={(e) => setForm({ ...form, photoUrl: e.target.value })} />
        </Field>
        <Field label="Sortierung">
          <input className={inputCls} value={form.sortOrder} inputMode="numeric" onChange={(e) => setForm({ ...form, sortOrder: e.target.value })} />
        </Field>
        <StatusBanner status={status} />
        <div className="flex gap-2 pt-1">
          <button type="submit" disabled={saving} className="flex-1 rounded-lg bg-[var(--brand-orange-2)] text-white font-bold py-2.5 hover:bg-[var(--brand-orange-3)] disabled:opacity-60">
            {saving ? 'Speichert…' : editing ? 'Speichern' : 'Anlegen'}
          </button>
          {editing && (
            <button type="button" onClick={() => { setForm(emptyPerson); setStatus(null); }} className="rounded-lg border border-gray-300 px-4 py-2.5">
              Abbrechen
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

function TeamTab() {
  const { data = [], isLoading } = useTeam();
  const mut = useTeamMutations();
  return <PersonTab title="Team" items={data} isLoading={isLoading} mut={mut} />;
}

function FoundersTab() {
  const { data = [], isLoading } = useFounders();
  const mut = useFounderMutations();
  return <PersonTab title="Founderinnen" items={data} isLoading={isLoading} mut={mut} />;
}

// ---------------------------------------------------------------------------
// Shell
// ---------------------------------------------------------------------------
export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [checked, setChecked] = useState(false);
  const [tab, setTab] = useState<Tab>('groups');

  useEffect(() => {
    async function check() {
      if (!getToken()) {
        setChecked(true);
        return;
      }
      const { data } = await authClient.getSession();
      setAuthed(!!data?.session);
      setChecked(true);
    }
    check();
  }, []);

  if (!checked) {
    return <div className="min-h-screen flex items-center justify-center bg-[var(--brand-violet-1)] text-white">…</div>;
  }

  if (!authed) return <Login onDone={() => setAuthed(true)} />;

  const tabs: { id: Tab; label: string }[] = [
    { id: 'groups', label: 'Gruppen' },
    { id: 'team', label: 'Team' },
    { id: 'founders', label: 'Founderinnen' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-[var(--brand-violet-1)] text-white">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <p className="font-heading text-xs tracking-[0.3em] uppercase text-[var(--brand-orange-2)]">Salty Sisters</p>
            <h1 className="font-poster text-2xl">Admin Panel</h1>
          </div>
          <button
            onClick={() => {
              clearToken();
              setAuthed(false);
            }}
            className="text-sm rounded-lg border border-white/30 px-4 py-2 hover:bg-white/10"
          >
            Abmelden
          </button>
        </div>
        <div className="max-w-6xl mx-auto px-6 flex gap-1">
          {tabs.map((tb) => (
            <button
              key={tb.id}
              onClick={() => setTab(tb.id)}
              className={`px-5 py-3 font-heading font-bold uppercase text-sm tracking-wide border-b-2 -mb-px transition-colors ${
                tab === tb.id ? 'border-[var(--brand-orange-2)] text-white' : 'border-transparent text-white/60 hover:text-white'
              }`}
            >
              {tb.label}
            </button>
          ))}
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-8">
        {tab === 'groups' && <GroupsTab />}
        {tab === 'team' && <TeamTab />}
        {tab === 'founders' && <FoundersTab />}
      </main>
    </div>
  );
}
