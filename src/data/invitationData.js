// Lee los parámetros de la URL (?nombre=...&pases=...&mesa=...)
const params = typeof window !== "undefined" ? new URLSearchParams(window.location.search) : null;

const guestNameFromUrl = params?.get("nombre");
const pasesFromUrl = params?.get("pases");
const mesaFromUrl = params?.get("mesa");

export const invitationData = {
  couple: {
    bride: 'Dana',
    groom: 'Mau',
    names: 'Mau & Dana',
    monogram: 'M & D',
  },
  guest: {
    name: guestNameFromUrl || 'Apreciable Invitado',
    invitationType: pasesFromUrl
      ? (pasesFromUrl === '1' ? '1 Pase Personal' : `${pasesFromUrl} Pases Asignados`)
      : 'Pase Personal',
    tableNumber: mesaFromUrl ? `Mesa ${mesaFromUrl}` : 'Por asignar',
    seatNumber: 'Por asignar',
    status: 'Pendiente',
    qrCodeId: guestNameFromUrl
      ? `MD-${guestNameFromUrl.replace(/\s+/g, '').toUpperCase().slice(0, 6)}-2027`
      : 'MAU-DANA-2027',
  },
  event: {
    dateLabel: 'Sábado, 7 de agosto de 2027',
    timeLabel: '7:30 PM',
    deadline: 'Favor de confirmar antes del 15 de julio de 2027',
    targetDate: "2027-08-07T19:30:00",
    qrUrl: `https://mauryd1125-pixel.github.io/blue-wedding-rsvp-react/${typeof window !== "undefined" ? window.location.search : ""}`,
    whatsappLink: 'https://wa.me/5615011129?text=Hola%20necesito%20ayuda%20con%20mi%20invitaci%C3%B3n%20de%20boda',
  },
  hero: {
    title: 'Invitación',
    subtitle: 'Dos corazones, una promesa, una vida para el amor.',
  },
  invitationMessage: [
    'Hay momentos en la vida que son especiales por sí solos, pero compartirlos con quienes más queremos los vuelve inolvidables. Con inmensa alegría, Mau & Dana tienen el honor de invitarte a celebrar el inicio de su historia para siempre.',
    'Después de caminar juntos y construir tantos recuerdos, ha llegado el momento de unir nuestras vidas. Nos hará inmensamente felices contar con tu presencia, tu cariño y tus mejores deseos en el día más importante de nuestras vidas.',
  ],
  schedule: [
    {
      id: 1,
      date: 'Sábado, 7 de agosto de 2027',
      time: '4:00 p.m.',
      title: 'Ceremonia',
      location: 'Por confirmar (Agrega aquí la iglesia o lugar)',
    },
    {
      id: 2,
      date: 'Sábado, 7 de agosto de 2027',
      time: '7:30 p.m.',
      title: 'Recepción / Fiesta',
      location: 'Por confirmar (Agrega aquí el salón o jardín)',
    },
  ],
  drinks: {
    nonAlcoholic: ['Refresco de cola', 'Refresco de limón', 'Agua mineral', 'Agua natural', 'Limonada'],
    alcoholic: ['Tequila', 'Whisky', 'Cerveza', 'Vino tinto', 'Vino blanco', 'Cócteles'],
  },
  stats: [
    { label: 'Confirmados', value: 0, type: 'confirmed' },
    { label: 'Pendientes', value: 100, type: 'hold' },
    { label: 'Cancelados', value: 0, type: 'cancelled' },
  ],
};
