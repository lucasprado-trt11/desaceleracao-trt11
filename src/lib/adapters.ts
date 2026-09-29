/**
 * Adaptadores de integração (interfaces). No MVP só existem implementações locais/mockadas.
 * Para integrar sistemas reais do TRT11, implemente estas interfaces e troque a instância
 * exportada — nenhuma tela depende de detalhes do provedor. Ver docs/INTEGRACOES.md.
 */
import type { Booking, BookingSlot } from '@/data/types';
import { slotsFor } from '@/data/booking';
import { readStored, writeStored, KEYS } from './storage';

export interface AuthUser {
  id: string;
  name: string;
}

/** SSO institucional (OIDC/SAML) — futuro. */
export interface AuthAdapter {
  getUser(): Promise<AuthUser | null>;
  signIn(): Promise<void>;
  signOut(): Promise<void>;
}
export const authAdapter: AuthAdapter = {
  async getUser() {
    return null; // sem login no MVP
  },
  async signIn() {
    throw new Error('Login institucional ainda não integrado.');
  },
  async signOut() {},
};

/** Sistema de reserva de ambientes — futuro. */
export interface BookingService {
  listSlots(date: string, location: string, durationMinutes: number): Promise<BookingSlot[]>;
  list(): Booking[];
  create(input: Omit<Booking, 'id' | 'createdAt' | 'status' | 'isDemo'> & { status?: Booking['status'] }): Booking;
  cancel(id: string): void;
  remove(id: string): void;
}

const uid = () => `b${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export const bookingService: BookingService = {
  async listSlots(date, location, duration) {
    return slotsFor(date, location, duration);
  },
  list() {
    return readStored<Booking[]>(KEYS.bookings, []);
  },
  create(input) {
    const booking: Booking = {
      ...input,
      id: uid(),
      status: input.status ?? 'confirmed',
      createdAt: new Date().toISOString(),
      isDemo: true,
    };
    writeStored(KEYS.bookings, [...this.list(), booking]);
    return booking;
  },
  cancel(id) {
    writeStored(
      KEYS.bookings,
      this.list().map((b) => (b.id === id ? { ...b, status: 'cancelled' as const } : b)),
    );
  },
  remove(id) {
    writeStored(
      KEYS.bookings,
      this.list().filter((b) => b.id !== id),
    );
  },
};

/** Calendário corporativo (Outlook/Exchange/Microsoft 365) — futuro. */
export interface CalendarAdapter {
  addEvent(input: { title: string; startAt: string; endAt: string; location?: string }): Promise<void>;
}
export const calendarAdapter: CalendarAdapter = {
  async addEvent() {
    throw new Error('Integração com calendário corporativo ainda não configurada. Use o arquivo .ics.');
  },
};

/** E-mail institucional (confirmações) — futuro. */
export interface MailAdapter {
  send(to: string, subject: string, body: string): Promise<void>;
}
export const mailAdapter: MailAdapter = {
  async send() {
    throw new Error('Envio de e-mails não está habilitado no protótipo.');
  },
};

/** Confirmação de presença por QR Code — futuro. */
export interface CheckInAdapter {
  confirm(bookingId: string, token: string): Promise<boolean>;
}
export const checkInAdapter: CheckInAdapter = {
  async confirm() {
    return false;
  },
};

/** Analytics agregado e anonimizado — só após aprovação institucional. Nunca inclui texto do brain dump. */
export interface AnalyticsAdapter {
  track(event: 'page' | 'practice_start' | 'practice_end' | 'search' | 'filter' | 'a11y', meta?: Record<string, string | number>): void;
}
export const analyticsAdapter: AnalyticsAdapter = { track() {} };
