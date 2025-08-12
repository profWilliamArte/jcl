// /pages/protexted/LoginForm.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useUser from '../../contexts/useUser'; // ✅ sin llaves
import logo from '../../assets/img/logo2.png';

const LoginForm = () => {
  const navigate = useNavigate();
  const { login } = useUser(); // ✅ login, no setUser

  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:3002/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          correo: formData.username,
          clave: formData.password,
        }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message || 'Credenciales inválidas');
      }

      // Asegúrate de que el backend devuelve: { usuario: { idusuario, nombre, email, rol, activo }, token }
      login({ ...data.usuario, token: data.token });

      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark">
      <div className="card shadow-lg w-100" style={{ maxWidth: '400px' }}>
        <div className="card-header text-center bg-dark text-white">
          <img src={logo} alt="Logo" style={{ width: '150px' }} />
        </div>
        <div className="card-body">
          <h3 className="card-title text-center mb-4">Iniciar Sesión</h3>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="username" className="form-label">Correo</label>
              <input
                type="email"
                className="form-control"
                id="username"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                placeholder="tu@correo.com"
              />
            </div>
            <div className="mb-3">
              <label htmlFor="password" className="form-label">Contraseña</label>
              <input
                type="password"
                className="form-control"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="••••••"
              />
            </div>

            {error && (
              <div className="alert alert-danger text-center small">
                {error}
              </div>
            )}

            <button type="submit" className="btn btn-primary w-100">
              Entrar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;