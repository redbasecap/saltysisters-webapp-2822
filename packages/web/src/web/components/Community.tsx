import { motion, useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { t } from '@/lib/i18n';
import { useGroups } from '@/queries/community';
import AnimatedBackground from '@/components/AnimatedBackground';

type PublicGroup = {
  id: number;
  name: string;
  region: string;
  description: string;
  lat: number;
  lng: number;
  radiusMeters: number;
  contactEmail: string;
};

function LeafletMap({ groups }: { groups: PublicGroup[] }) {
  const [mapReady, setMapReady] = useState(false);
  const [activeGroup, setActiveGroup] = useState<PublicGroup | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const layerRef = useRef<any>(null);

  // init map once
  useEffect(() => {
    let cancelled = false;
    const loadMap = async () => {
      const L = (await import('leaflet')).default;
      if (cancelled || !mapRef.current || mapRef.current.querySelector('.leaflet-container')) return;

      const map = L.map(mapRef.current, {
        scrollWheelZoom: false,
        zoomControl: false,
      }).setView([48.5, 10.5], 5);
      L.control.zoom({ position: 'topright' }).addTo(map);
      L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(map);

      mapInstance.current = map;
      layerRef.current = L.layerGroup().addTo(map);
      setMapReady(true);
    };

    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(link);
    const tid = setTimeout(loadMap, 100);
    return () => {
      cancelled = true;
      clearTimeout(tid);
    };
  }, []);

  // (re)draw radius circles whenever groups change — NEVER an exact point/marker
  useEffect(() => {
    if (!mapReady || !mapInstance.current) return;
    let cancelled = false;
    (async () => {
      const L = (await import('leaflet')).default;
      if (cancelled) return;
      const layer = layerRef.current;
      layer.clearLayers();

      const iconHtml = `<div style="width:30px;height:30px;display:flex;align-items:center;justify-content:center;">
        <div style="width:26px;height:26px;border-radius:50%;background:#240046;border:3px solid #fff;box-shadow:0 3px 10px rgba(36,0,70,.35);display:flex;align-items:center;justify-content:center;">
          <span style="color:#ff8500;font-family:Anton,sans-serif;font-size:10px;letter-spacing:.5px;">SS</span>
        </div></div>`;
      const groupIcon = L.divIcon({ html: iconHtml, iconSize: [30, 30], iconAnchor: [15, 15], className: '' });

      groups.forEach((g) => {
        const circle = L.circle([g.lat, g.lng], {
          radius: g.radiusMeters,
          color: '#7b2cbf',
          weight: 2,
          fillColor: '#9d4edd',
          fillOpacity: 0.18,
        }).addTo(layer);
        const marker = L.marker([g.lat, g.lng], { icon: groupIcon }).addTo(layer);
        const open = () => {
          setActiveGroup(g);
          mapInstance.current.flyTo([g.lat, g.lng], 8, { duration: 0.8 });
          // keep the whole map (and the card that opens over it) fully in view
          wrapperRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        };
        circle.on('click', open);
        marker.on('click', open);
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [groups, mapReady]);

  return (
    <div ref={wrapperRef} className="relative">
      <div
        ref={mapRef}
        className="w-full h-[320px] sm:h-[400px] md:h-[520px] rounded-2xl overflow-hidden shadow-lg"
        style={{ background: '#ece3f5' }}
      />

      {/* dim the map while a group card is open */}
      {activeGroup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveGroup(null)}
          className="absolute inset-0 z-[400] rounded-2xl bg-dark/20 backdrop-blur-[1px] cursor-pointer"
        />
      )}

      {!mapReady && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-sage-50">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-sage-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="font-body text-sm text-sage-600">Karte wird geladen…</p>
          </div>
        </div>
      )}

      {activeGroup && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="absolute z-[500] bottom-4 left-4 right-4 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 sm:w-[360px] bg-white rounded-xl p-5 shadow-2xl border border-sand-200"
        >
          <button
            onClick={() => setActiveGroup(null)}
            aria-label="Schliessen"
            className="absolute top-3 right-3 text-dark-muted hover:text-dark transition-colors w-7 h-7 rounded-full hover:bg-sand-100 flex items-center justify-center"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-full bg-sage-100 flex items-center justify-center">
              <svg className="w-5 h-5 text-sage-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-heading text-lg font-bold text-dark">{activeGroup.name}</h4>
              <p className="font-body text-sm text-dark-muted">{activeGroup.region}</p>
            </div>
          </div>
          {activeGroup.description && (
            <p className="font-body text-sm text-dark-muted mb-4">{activeGroup.description}</p>
          )}
          <p className="font-body text-[11px] text-muted-foreground mb-4">
            {t('community.privacy')}
          </p>
          <a
            href={`mailto:${activeGroup.contactEmail}?subject=${encodeURIComponent('Community ' + activeGroup.name)}`}
            className="inline-flex items-center gap-2 bg-[var(--brand-violet-3)] hover:bg-[var(--brand-violet-2)] text-white font-heading text-sm tracking-wider uppercase px-5 py-2.5 rounded-full transition-colors w-full justify-center"
          >
            {t('community.contact')}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>
        </motion.div>
      )}
    </div>
  );
}

export default function Community() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '0px' });
  const howRef = useRef(null);
  const howInView = useInView(howRef, { once: true, margin: '0px' });
  const { data: groups = [], isLoading } = useGroups();

  return (
    <section id="community" className="relative bg-background overflow-hidden">
      <AnimatedBackground variant="mixed" />
      <div ref={ref} className="max-w-[1400px] mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-24 md:pb-36 relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-end mb-14 md:mb-20">
          <div>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="font-heading text-sm tracking-[0.3em] text-[var(--brand-orange-2)] uppercase mb-4"
            >
              {t('community.tagline')}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="headline-balloon text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.85] tracking-tight whitespace-pre-line"
            >
              {t('community.headline')}
            </motion.h2>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="h-1 w-24 bg-[var(--brand-orange-3)] rounded-full mt-6 origin-left"
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="font-body text-dark-muted text-lg md:text-xl leading-relaxed"
          >
            {t('community.desc')}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <LeafletMap groups={groups as PublicGroup[]} />
          <p className="text-center font-body text-xs text-muted-foreground mt-4">
            {isLoading
              ? 'Gruppen werden geladen…'
              : groups.length === 0
                ? t('community.empty')
                : t('community.maphint')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
        >
          <a
            href="mailto:hallo@saltysisters.eu?subject=Community%20finden"
            className="inline-flex items-center justify-center gap-2 bg-[var(--brand-violet-3)] hover:bg-[var(--brand-violet-2)] text-white font-heading text-sm md:text-base tracking-widest uppercase px-8 py-4 rounded-full transition-all duration-300 shadow-lg shadow-[var(--brand-violet-3)]/20"
          >
            {t('community.find')}
          </a>
          <a
            href="mailto:hallo@saltysisters.eu?subject=Eigene%20Gruppe%20starten"
            className="inline-flex items-center justify-center gap-2 border-2 border-[var(--brand-violet-3)] text-[var(--brand-violet-3)] hover:bg-[var(--brand-violet-3)] hover:text-white font-heading text-sm md:text-base tracking-widest uppercase px-8 py-4 rounded-full transition-all duration-300"
          >
            {t('community.start')}
          </a>
        </motion.div>
      </div>

      {/* How it works */}
      <div ref={howRef} className="max-w-[1400px] mx-auto px-6 md:px-10 pb-24 md:pb-32 relative">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={howInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-2xl p-6 md:p-8 shadow-xl border border-sand-200 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--brand-orange-1)] via-[var(--brand-orange-4)] to-[var(--brand-violet-5)]" />
            <div className="flex items-center gap-3 mb-5 pb-4 border-b border-sand-200">
              <div className="w-10 h-10 rounded-full bg-[var(--brand-violet-1)] flex items-center justify-center shadow-sm">
                <span className="text-[var(--brand-orange-3)] font-poster text-xs tracking-wider">SS</span>
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-dark">Salty Sisters Community</p>
                <p className="text-xs text-dark-muted font-body">Lokal · Echt · Aktiv</p>
              </div>
              <div className="ml-auto w-2 h-2 rounded-full bg-[var(--brand-orange-2)] animate-pulse" />
            </div>
            <div className="space-y-3">
              {[
                { from: 'Anna', text: 'Hey Mädels, nächsten Dienstag bei mir? 🏡', self: false },
                { from: 'Sarah', text: 'Bin dabei! Wer bringt Snacks? 😄', self: false },
                { from: null, text: 'Ich komme und bringe Kuchen mit! 🙌', self: true },
                { from: 'Miriam', text: 'So schön. Freu mich auf Worship & Gebet 💜', self: false },
              ].map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={howInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.15 }}
                  className={`flex ${msg.self ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`rounded-2xl px-4 py-2.5 max-w-[80%] ${msg.self ? 'bg-[var(--brand-orange-light)] rounded-br-sm' : 'bg-sage-50 rounded-bl-sm'}`}>
                    {msg.from && <p className="text-xs text-[var(--brand-violet-4)] font-medium mb-0.5 font-body">{msg.from}</p>}
                    <p className="text-sm text-dark font-body">{msg.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={howInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="font-poster text-3xl md:text-4xl text-dark tracking-wide mb-6">
              {t('community.how.title')}
            </h3>
            <p className="font-body text-dark-muted text-lg leading-relaxed mb-8">
              {t('community.how.text')}
            </p>
            <div className="space-y-5">
              {[t('community.whatsapp'), t('community.nobarrier')].map((text, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={howInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.12 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-[var(--brand-orange-light)] flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-[var(--brand-orange-2)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="font-body text-dark-muted">{text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
