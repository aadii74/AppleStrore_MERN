import { Link } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';
import '../styles/registration.css';

export default function RegisterSuccess() {
  usePageTitle('Registration Successful');

  return (
    <div className="reg-banner" style={{ backgroundImage: 'url(/Images/login2.png)' }}>
      <div className="register-container">
        <h2>Registration Successful!</h2>
        <p>
          Thank you for registering. You can now <Link to="/login">login</Link> to your account.
        </p>
      </div>
    </div>
  );
}
