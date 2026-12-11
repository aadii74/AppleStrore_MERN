import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import usePageTitle from '../hooks/usePageTitle';
import '../styles/registration.css';

const emptyForm = {
  full_name: '',
  email: '',
  mobile_number: '',
  shipping_address: '',
  gender: '',
  pincode: '',
  password: '',
  confirm_password: ''
};

export default function Register() {
  usePageTitle('Registration');
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      await api.post('/auth/register', form);
      navigate('/register/success');
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          'Unable to register right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="reg-banner" style={{ backgroundImage: 'url(/Images/login2.png)' }}>
      <Link to="/login">
        <i className="fa-solid fa-arrow-left"></i>
      </Link>

      <div className="register-container">
        <h2>Create Account</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="ab">
              <input
                type="text"
                name="full_name"
                placeholder="Full Name"
                value={form.full_name}
                onChange={updateField}
                required
              />
            </div>
            <div className="ab">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={updateField}
                required
              />
            </div>
            <div className="ab">
              <input
                type="text"
                name="mobile_number"
                placeholder="Enter Mobile Number"
                value={form.mobile_number}
                onChange={updateField}
                required
              />
            </div>
            <div className="ab">
              <textarea
                name="shipping_address"
                placeholder="Enter your full shipping address"
                value={form.shipping_address}
                onChange={updateField}
                required
              ></textarea>
            </div>
            <div className="ab">
              <select name="gender" value={form.gender} onChange={updateField} required>
                <option value="" disabled>
                  Gender
                </option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div className="ab">
              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={form.pincode}
                onChange={updateField}
                required
              />
            </div>
            <div className="ab">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={form.password}
                onChange={updateField}
                required
              />
            </div>
            <div className="ab">
              <input
                type="password"
                name="confirm_password"
                placeholder="Confirm Password"
                value={form.confirm_password}
                onChange={updateField}
                required
              />
            </div>
          </div>
          <input
            type="submit"
            className="sbtn"
            value={submitting ? 'Submitting...' : 'submit'}
            name="submit"
            id="submit"
            disabled={submitting}
          />
          {error && <p className="form-error">{error}</p>}
          <p>
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
