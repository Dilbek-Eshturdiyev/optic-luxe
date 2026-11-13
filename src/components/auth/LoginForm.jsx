import { useState } from 'react';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useAuth } from '../../context/AuthContext';

export default function LoginForm({ onSuccess }) {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({ email: '', password: '' });

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!form.email.trim()) newErrors.email = 'Email kiritilishi shart';
    if (!form.password.trim()) newErrors.password = 'Parol kiritilishi shart';

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    login({
      email: form.email,
      firstName: form.email.split('@')[0],
      lastName: '',
    });

    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Email"
        type="email"
        placeholder="email@example.com"
        icon={Mail}
        value={form.email}
        onChange={(e) => update('email', e.target.value)}
        error={errors.email}
      />

      <div className="relative">
        <Input
          label="Parol"
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          icon={Lock}
          value={form.password}
          onChange={(e) => update('password', e.target.value)}
          error={errors.password}
        />
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-3.5 top-[38px] text-brown-400 hover:text-brown-600 transition"
        >
          {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      <Button type="submit" variant="primary" size="lg" className="w-full mt-2">
        Kirish
      </Button>
    </form>
  );
}
