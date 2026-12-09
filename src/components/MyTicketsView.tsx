import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  PauseCircle,
  Wrench,
} from 'lucide-react';
import { formatSwDate } from '../data/store';
import type { ServiceTicket, TicketStatus } from '../types';

interface MyTicketsViewProps {
  tickets: ServiceTicket[];
  onBrowseServices: () => void;
  onContactTicketSupport: (ticket: ServiceTicket) => void;
}

const STATUS_FILTERS: ('Yote' | TicketStatus)[] = [
  'Yote',
  'Inasubiri',
  'Inashughulikiwa',
  'Imekamilika',
  'Imesitishwa',
];

export function renderTicketStatus(status: TicketStatus) {
  switch (status) {
    case 'Inasubiri':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#b45309]">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span>Inasubiri</span>
        </span>
      );
    case 'Inashughulikiwa':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0284c7]">
          <Wrench className="w-3.5 h-3.5 shrink-0" />
          <span>Inashughulikiwa</span>
        </span>
      );
    case 'Imekamilika':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#16a34a]">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
          <span>Imekamilika</span>
        </span>
      );
    case 'Imesitishwa':
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-red-700">
          <PauseCircle className="w-3.5 h-3.5 shrink-0" />
          <span>Imesitishwa</span>
        </span>
      );
  }
}

export function MyTicketsView({
  tickets,
  onBrowseServices,
  onContactTicketSupport,
}: MyTicketsViewProps) {
  const [filter, setFilter] = useState<'Yote' | TicketStatus>('Yote');

  const filteredTickets = useMemo(() => {
    if (filter === 'Yote') return tickets;
    return tickets.filter((t) => t.status === filter);
  }, [tickets, filter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-gray-950">
            Maombi Yangu ya Huduma
          </h1>
          <p className="text-xs sm:text-sm font-medium text-gray-800">
            Fuatilia hatua za kila ombi na majibu ya mafundi wetu.
          </p>
        </div>
        <button
          type="button"
          onClick={onBrowseServices}
          className="px-4 py-2.5 rounded-xl bg-gray-900 text-[#fef08a] text-xs font-extrabold hover:bg-gray-800 transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap"
        >
          Tuma Ombi Jipya
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {STATUS_FILTERS.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={`px-3.5 py-2 rounded-lg text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
              filter === st
                ? 'bg-gray-900 text-[#fef08a]'
                : 'bg-[#fef9c3] border border-[#ca8a04] text-gray-900 hover:bg-[#fde047]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {filteredTickets.length === 0 ? (
        <div className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl p-8 text-center space-y-3">
          <p className="text-base font-extrabold text-gray-950">
            Bado huna maombi katika kundi hili.
          </p>
          <p className="text-xs font-medium text-gray-700">
            Chagua huduma kutoka kwenye orodha kuu ili kutuma ombi lako la kwanza.
          </p>
          <button
            type="button"
            onClick={onBrowseServices}
            className="px-4 py-2.5 rounded-xl bg-gray-900 text-[#fef08a] text-xs font-extrabold cursor-pointer"
          >
            Tazama Orodha ya Huduma
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTickets.map((ticket) => (
            <article
              key={ticket.id}
              className="bg-[#fef9c3] border-2 border-[#ca8a04] rounded-2xl p-5 shadow-[0_6px_16px_rgba(161,98,7,0.14)] space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-3 border-b border-[#ca8a04]/30">
                <div>
                  <p className="text-xs font-mono tabular-nums font-bold text-[#854d0e]">
                    {ticket.id} · {formatSwDate(ticket.createdAt)} · {ticket.urgency} ·{' '}
                    {ticket.tokenCost} Tokeni ({ticket.paymentMethod})
                  </p>
                  <h2 className="text-base font-extrabold text-gray-950 mt-1">
                    {ticket.serviceTitle}
                  </h2>
                  <p className="text-xs font-bold text-gray-800 mt-0.5">
                    Kifaa / Mada: {ticket.deviceOrSubject}
                  </p>
                </div>
                <div className="shrink-0">{renderTicketStatus(ticket.status)}</div>
              </div>

              <p className="text-xs sm:text-sm font-medium text-gray-900 leading-relaxed">
                {ticket.details}
              </p>

              {ticket.adminNote && (
                <div className="pt-2 border-t border-[#ca8a04]/25">
                  <p className="text-xs font-extrabold text-[#854d0e]">
                    Maelezo ya Fundi / Msimamizi:
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-gray-900 mt-0.5">
                    {ticket.adminNote}
                  </p>
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => onContactTicketSupport(ticket)}
                  className="px-3.5 py-2 rounded-xl border border-[#ca8a04] bg-[#fde047] hover:bg-[#facc15] text-xs font-extrabold text-gray-900 flex items-center gap-1.5 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#16a34a]" />
                  <span>Ulizia Ombi Hili WhatsApp</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
