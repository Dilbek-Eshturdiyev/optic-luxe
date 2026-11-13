import { useState } from 'react';
import { User, Mail, Lock, Phone } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useAuth } from '../../context/AuthContext';

export default function RegisterForm({ onSuccess }) {
  const { login } = useAuth();
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    phone: '+998 ',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handlePhoneChange = (e) => {
    let val = e.target.value;
    if (!val.startsWith('+998')) val = '+998 ';
    // Allow only digits after +998
    const digits = val.slice(4).replace(/\D/g, '');
    // Format: +998 XX XXX XX XX
    let formatted = '+998';
    if (digits.length > 0) formatted += ' ' + digits.slice(0, 2);
    if (digits.length > 2) formatted += ' ' + digits.slice(2, 5);
    if (digits.length > 5) formatted += ' ' + digits.slice(5, 7);
    if (digits.length > 7) formatted += ' ' + digits.slice(7, 9);
    update('phone', formatted);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!form.firstName.trim()) newErrors.firstName = 'Ism kiritilishi shart';
    if (!form.lastName.trim()) newErrors.lastName = 'Familiya kiritilishi shart';
    if (!form.email.trim()) newErrors.email = 'Email kiritilishi shart';
    if (!form.password.trim()) newErrors.password = 'Parol kiritilishi shart';
    if (form.password.length < 6)
      newErrors.password = 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak';
    if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = 'Parollar mos kelmaydi';

    const phoneDigits = form.phone.replace(/\D/g, '');
    if (phoneDigits.length !== 12)
      newErrors.phone = 'Telefon raqam to\'liq kiritilishi shart';

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    login({
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone,
      avatar: form.firstName[0] + form.lastName[0],
    });

    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Ism"
          placeholder="Ism"
          icon={User}
          value={form.firstName}
          onChange={(e) => update('firstName', e.target.value)}
          error={errors.firstName}
        />
        <Input
          label="Familiya"
          placeholder="Familiya"
          icon={User}
          value={form.lastName}
          onChange={(e) => update('lastName', e.target.value)}
          error={errors.lastName}
        />
      </div>

      <Input
        label="Telefon"
        type="tel"
        placeholder="+998 XX XXX XX XX"
        icon={Phone}
        value={form.phone}
        onChange={handlePhoneChange}
        error={errors.phone}
      />

      <Input
        label="Email"
        type="email"
        placeholder="email@example.com"
        icon={Mail}
        value={form.email}
        onChange={(e) => update('email', e.target.value)}
        error={errors.email}
      />

      <Input
        label="Parol"
        type="password"
        placeholder="Kamida 6 ta belgi"
        icon={Lock}
        value={form.password}
        onChange={(e) => update('password', e.target.value)}
        error={errors.password}
      />

      <Input
        label="Parolni tasdiqlash"
        type="password"
        placeholder="Parolni qayta kiriting"
        icon={Lock}
        value={form.confirmPassword}
        onChange={(e) => update('confirmPassword', e.target.value)}
        error={errors.confirmPassword}
      />

      <Button type="submit" variant="primary" size="lg" className="w-full mt-2">
        Ro'yxatdan o'tish
      </Button>
    </form>
  );
}
