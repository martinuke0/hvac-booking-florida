// Simple in-memory store for demo. In production use Postgres/Supabase.
let bookings = [
  {
    id: 'demo-1',
    name: 'Jane Doe',
    phone: '555-123-4567',
    zip: '33301',
    issue: 'AC not cooling',
    urgency: 'same-day',
    status: 'open',
    createdAt: new Date().toISOString()
  }
]

export async function GET() {
  return Response.json(bookings.filter(b => b.status === 'open' || true)) // show all for demo
}

export async function POST(request) {
  try {
    const body = await request.json()
    if (!body.name || !body.phone || !body.zip) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 })
    }
    const newBooking = {
      id: Date.now().toString(),
      ...body,
      status: 'open',
      createdAt: new Date().toISOString()
    }
    bookings.push(newBooking)
    return Response.json(newBooking, { status: 201 })
  } catch (e) {
    return Response.json({ error: 'Invalid request' }, { status: 400 })
  }
}

export async function PATCH(request) {
  try {
    const { id, status, claimedBy } = await request.json()
    const booking = bookings.find(b => b.id === id)
    if (!booking) return Response.json({ error: 'Not found' }, { status: 404 })
    booking.status = status || booking.status
    if (claimedBy) booking.claimedBy = claimedBy
    return Response.json(booking)
  } catch (e) {
    return Response.json({ error: 'Invalid' }, { status: 400 })
  }
}
