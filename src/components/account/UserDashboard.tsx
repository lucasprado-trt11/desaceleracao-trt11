'use client';

import Link from 'next/link';
import { longDate } from '@/data/booking';
import { places } from '@/data/places';
import { practices } from '@/data/practices';
import type { Booking } from '@/data/types';
import { useFavorites } from '@/lib/favorites';
import { KEYS, useStored } from '@/lib/storage';
import { Button, DemoNotice, EmptyState, Notice } from '@/components/ui/primitives';

const NONE: Booking[] = [];

export function UserDashboard() {
  const [bookings] = useStored<Booking[]>(KEYS.bookings, NONE);
  const { favorites } = useFavorites();
  const next = bookings.filter((b) => b.status !== 'cancelled').sort((a, b) => `${a.date}${a.startTime}`.localeCompare(`${b.date}${b.startTime}`))[0];
  const favPractices = practices.filter((p) => favorites.practice.includes(p.id)).slice(0, 3);
  const favPlaces = places.filter((p) => favorites.point.includes(p.id)).slice(0, 3);

  return (
    <div className="pg-stack" style={{ gap: 'var(--space-8)' }}>
      <Notice tone="info" title="Sem login nesta versão">
        Tudo aqui fica apenas neste navegador. Quando o login institucional for integrado, você poderá sincronizar favoritos e reservas entre dispositivos, se quiser.
      </Notice>
      <div className="ma-grid">
        <section className="dz-card ma-card" aria-labelledby="ritmo">
          <h2 id="ritmo" className="dz-card-title">Meu ritmo</h2>
          <p className="dz-card-text">Sua pausa continua disponível. Nada aqui mede ou compara o seu desempenho.</p>
          <div className="dz-controls" style={{ justifyContent: 'flex-start' }}>
            <Button variant="primary" size="sm" icon="timer" href="/pausar-agora/pausa-visual">Uma pausa de 1 min</Button>
            <Button variant="secondary" size="sm" icon="brain" href="/descarregar-a-mente">Descarregar a mente</Button>
          </div>
        </section>
        <section className="dz-card ma-card" aria-labelledby="fav">
          <h2 id="fav" className="dz-card-title">Práticas favoritas</h2>
          {favPractices.length ? (
            <ul className="pg-prose">{favPractices.map((p) => <li key={p.id}><Link className="dz-link" href={`/pausar-agora/${p.slug}`}>{p.title}</Link> · {p.durationLabel}</li>)}</ul>
          ) : (
            <EmptyState icon="bookmark">Você ainda não salvou práticas. Quando encontrar algo que faça sentido, guarde aqui para voltar depois.</EmptyState>
          )}
          <Link href="/minha-area/favoritos" className="pg-link">Ver todos os salvos</Link>
        </section>
        <section className="dz-card ma-card" aria-labelledby="lug">
          <h2 id="lug" className="dz-card-title">Lugares salvos</h2>
          {favPlaces.length ? (
            <ul className="pg-prose">{favPlaces.map((p) => <li key={p.id}><Link className="dz-link" href={`/mapa/${p.slug}`}>{p.name}</Link> · {p.city}</li>)}</ul>
          ) : (
            <EmptyState icon="map-pin">Nenhum lugar salvo por enquanto. Explore o mapa quando tiver vontade.</EmptyState>
          )}
          <Link href="/mapa" className="pg-link">Abrir o mapa</Link>
        </section>
        <section className="dz-card ma-card" aria-labelledby="res">
          <h2 id="res" className="dz-card-title">Minhas reservas</h2>
          {next ? (
            <p className="dz-card-text">Próxima: {longDate(next.date)}, {next.startTime}–{next.endTime} ({next.status === 'waitlist' ? 'lista de espera' : 'confirmada'}).</p>
          ) : (
            <EmptyState icon="calendar-days">Você não tem reservas futuras. Se quiser, escolha um horário para cuidar de você.</EmptyState>
          )}
          <Link href="/sala-de-bem-estar/minhas-reservas" className="pg-link">Abrir minhas reservas</Link>
        </section>
      </div>
      <DemoNotice compact>As reservas da Sala de Bem-Estar são simuladas.</DemoNotice>
    </div>
  );
}
