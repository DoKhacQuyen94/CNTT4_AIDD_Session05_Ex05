import {useEffect, useState} from 'react';

const empty = {roomId: '', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({initialRoomId}) {
  const [rooms, setRooms] = useState([]);
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [roomsError, setRoomsError] = useState('');
  const [form, setForm] = useState({...empty});
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setRooms(data);
          setForm((current) => ({
            ...current,
            roomId: data.some((room) => String(room.id) === String(initialRoomId))
              ? String(initialRoomId)
              : String(data[0]?.id ?? ''),
          }));
          setLoadingRooms(false);
        }
      })
      .catch((err) => {
        if (active) {
          setRoomsError(err.message);
          setLoadingRooms(false);
        }
      });
    return () => {
      active = false;
    };
  }, [initialRoomId]);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Không thể đặt phòng');
      setMessage('Đã đặt phòng');
    } catch (err) {
      setMessage(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit}>
      {roomsError && <p className="error-text" role="alert">{roomsError}</p>}
      <label>Phòng <select {...field('roomId')} required disabled={loadingRooms || rooms.length === 0}>
        {rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}
      </select></label>
      <label>Nội dung <input {...field('title')} /></label>
      <label>Ngày <input type="date" {...field('date')} /></label>
      <label>Từ <input type="time" {...field('startTime')} /></label>
      <label>Đến <input type="time" {...field('endTime')} /></label>
      <button disabled={loadingRooms || rooms.length === 0 || saving}>{saving ? 'Đang đặt...' : 'Đặt phòng'}</button>
      {message && <p role="status">{message}</p>}
    </form>
  );
}
