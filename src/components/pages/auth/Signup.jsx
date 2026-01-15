import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/signup.css';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [isButtonActive, setIsButtonActive] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Validation logic
  useEffect(() => {
    const isValid = formData.name.length > 2 && 
                    formData.email.includes("@") && 
                    formData.phone.length >= 10;
    setIsButtonActive(isValid);
  }, [formData]);

  return (
    <div className="signup-overlay d-flex align-items-center justify-content-center position-fixed top-0 start-0 w-100 vh-100">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-11 col-sm-8 col-md-6 col-lg-4">
            
            {/* Glass Card */}
            <div className="card glass-card border-0 shadow-lg position-relative">
              
              {/* Close Button */}
              <button 
                className="btn-close btn-close-white position-absolute top-0 end-0 m-3" 
                onClick={() => navigate('/')}
                aria-label="Close"
              ></button>

              <div className="card-body p-4 p-md-5">
                <div className="text-center mb-4">
                  <h2 className="fw-bold text-white mb-1">Create Account</h2>
                  <p className="text-white-50 small">Join THREADDROP for exclusive drops</p>
                </div>

                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="mb-3">
                    <label className="form-label text-white small fw-semibold">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      className="form-control bg-transparent text-white border-secondary border-opacity-50 py-2" 
                      placeholder="Enter name"
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label text-white small fw-semibold">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      className="form-control bg-transparent text-white border-secondary border-opacity-50 py-2" 
                      placeholder="name@example.com"
                      onChange={handleChange}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label text-white small fw-semibold">Phone Number</label>
                    <input 
                      type="number" 
                      name="phone"
                      className="form-control bg-transparent text-white border-secondary border-opacity-50 py-2" 
                      placeholder="10 digit number"
                      onChange={handleChange}
                    />
                  </div>

                  <button 
                    className={`btn w-100 py-2 fw-bold rounded-pill transition-all ${
                      isButtonActive ? 'btn-light shadow' : 'btn-outline-light disabled opacity-50'
                    }`} 
                    type="submit"
                  >
                    Get Early Access
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;