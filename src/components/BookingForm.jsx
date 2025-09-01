import React, { useState } from "react";

export default function BookingForm() {
  const [form, setForm] = useState({
    origin: "",
    destination: "",
    departDate: "",
    returnDate: "",
    passengers: 1
  });
  const [errors, setErrors] = useState({});

  function validate(values) {
    const e = {};
    if (!values.origin) e.origin = "Введите город отправления";
    if (!values.destination) e.destination = "Введите город прибытия";
    if (!values.departDate) e.departDate = "Укажите дату отправления";
    if (values.returnDate && values.returnDate < values.departDate)
      e.returnDate = "Дата возвращения не может быть раньше даты отправления";
    if (values.passengers < 1) e.passengers = "Неверное число пассажиров";
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const eErr = validate(form);
    setErrors(eErr);
    if (Object.keys(eErr).length === 0) {
      // здесь будет отправка на API
      alert("Форма валидна — отправляем запрос (имитируем).");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Откуда</label>
        <input name="origin" value={form.origin} onChange={handleChange} />
        {errors.origin && <div style={{color:'red'}}>{errors.origin}</div>}
      </div>

      <div>
        <label>Куда</label>
        <input name="destination" value={form.destination} onChange={handleChange}/>
        {errors.destination && <div style={{color:'red'}}>{errors.destination}</div>}
      </div>

      <div>
        <label>Дата отправления</label>
        <input type="date" name="departDate" value={form.departDate} onChange={handleChange}/>
        {errors.departDate && <div style={{color:'red'}}>{errors.departDate}</div>}
      </div>

      <div>
        <label>Дата возвращения (опционально)</label>
        <input type="date" name="returnDate" value={form.returnDate} onChange={handleChange}/>
        {errors.returnDate && <div style={{color:'red'}}>{errors.returnDate}</div>}
      </div>

      <div>
        <label>Пассажиры</label>
        <input type="number" name="passengers" min="1" value={form.passengers} onChange={handleChange}/>
        {errors.passengers && <div style={{color:'red'}}>{errors.passengers}</div>}
      </div>

      <button type="submit">Найти билеты</button>
    </form>
  );
}
