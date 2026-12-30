import { useState } from "react";
import "./registerationForm.scss";
const formInitialState = {
  userName: "",
  email: "",
  password: "",
  age: "",
  dob: "",
  gender: "",
  skills: [],
  country: "",
  aboutYourself: "",
  resume: "",
  terms: false,
};
const RegisterationForm = () => {
  const [formData, setFormData] = useState(formInitialState);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, checked, type, files } = e.target;

    setFormData((prev) => {
      //   skills
      if (type === "checkbox" && name === "skills") {
        return {
          ...prev,
          skills: checked
            ? [...prev.skills, value]
            : prev.skills.filter((skill) => skill !== value),
        };
      }

      //   file
      if (type === "file") {
        return {
          ...prev,
          [name]: files[0] || null,
        };
      }

      //   terms checkbox
      if (type === "checkbox") {
        return {
          ...prev,
          terms: checked,
        };
      }
      // common input change
      return {
        ...prev,
        [name]: value,
      };
    });

    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleErrors = () => {
    const newErrors = {};

    if (!formData.userName.trim()) {
      newErrors.userName = "Enter User name";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Enter email";
    }
    if (!formData.password.trim()) {
      newErrors.password = "Enter password";
    }
    if (!formData.age.trim()) {
      newErrors.age = "Enter age";
    }
    if (!formData.dob.trim()) {
      newErrors.dob = "Enter DOB";
    }
    if (!formData.gender.trim()) {
      newErrors.gender = "Enter Gender";
    }
    if (formData.skills.length === 0) {
      newErrors.skills = "select a skill";
    }
    if (!formData.country.trim()) {
      newErrors.country = "select a country";
    }
    if (!formData.aboutYourself.trim()) {
      newErrors.aboutYourself = "Enter something about your self";
    }
    if (!formData.resume) {
      newErrors.resume = "select your resume";
    }
    if (!formData.terms) {
      newErrors.terms = "agree to terms";
    }
    return newErrors;
  };

  const handleReset = () => {
    setFormData(formInitialState);
    setErrors({});
    setShowPassword(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validatedErrors = handleErrors();
    if (Object.keys(validatedErrors).length > 0) {
      setErrors(validatedErrors);
      return;
    }
    console.log(validatedErrors);

    alert("Form submitted successfull");
    handleReset();
  };
  return (
    <>
      <div className="registerationFormWrapper">
        <h3>Registeration Form</h3>
        <div className="formContainer">
          {/* form body */}
          <form onReset={handleReset} onSubmit={handleSubmit}>
            {/* user name */}
            <div>
              <label htmlFor="userName">Enter User Name: </label>
              <input
                type="text"
                name="userName"
                value={formData.userName}
                onChange={handleInputChange}
              />
              <p className="error">{errors.userName}</p>
            </div>

            {/* email */}
            <div>
              <label htmlFor="email">Enter email : </label>
              <input
                type="text"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
              />
              <p className="error">{errors.email}</p>
            </div>

            {/* password */}
            <div>
              <label htmlFor="password">Enter password : </label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ cursor: "pointer", marginLeft: "5px", padding: "2px" }}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
              <p className="error">{errors.password}</p>
            </div>

            {/* age */}
            <div>
              <label htmlFor="age">Enter age : </label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleInputChange}
              />
              <p className="error">{errors.age}</p>
            </div>

            {/* Dob */}
            <div>
              <label htmlFor="dob">DOB : </label>
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleInputChange}
              />
              <p className="error">{errors.dob}</p>
            </div>

            {/* gender */}
            <div>
              <label htmlFor="gender">Gender : </label>
              {["Male", "Female", "Others"].map((ele, index) => (
                <label key={index} style={{ marginLeft: "10px" }}>
                  <input
                    key={index}
                    type="radio"
                    name="gender"
                    value={ele}
                    checked={formData.gender === ele}
                    onChange={handleInputChange}
                  />
                  {ele}
                </label>
              ))}
              <p className="error">{errors.gender}</p>
            </div>

            {/* skills */}
            <div>
              <label htmlFor="skills">Skills : </label>
              {["HTML", "CSS", "JS", "React"].map((ele, index) => (
                <label key={index} style={{ marginLeft: "10px" }}>
                  <input
                    type="checkbox"
                    name="skills"
                    value={ele}
                    checked={formData.skills.includes(ele)}
                    onChange={handleInputChange}
                  />
                  {ele}
                </label>
              ))}
              <p className="error">{errors.skills}</p>
            </div>

            {/* Country */}
            <div>
              <label htmlFor="country">Country : </label>
              <select
                name="country"
                value={formData.country}
                onChange={handleInputChange}
              >
                <option value="">Select a country</option>
                <option value="India">India</option>
                <option value="America">America</option>
                <option value="Paris">Paris</option>
              </select>
              <p className="error">{errors.country}</p>
            </div>

            {/* about yourself */}
            <div>
              <label htmlFor="userName">Enter About Yourself: </label>
              <textarea
                name="aboutYourself"
                value={formData.aboutYourself}
                onChange={handleInputChange}
              ></textarea>
              <p className="error">{errors.aboutYourself}</p>
            </div>

            {/* Resume */}
            <div>
              <label htmlFor="resume">Resume : </label>
              <input type="file" name="resume" onChange={handleInputChange} />
              <p className="error">{errors.resume}</p>
            </div>

            {/* terms and condition */}
            <div>
              <input
                type="checkbox"
                name="terms"
                value={formData.terms}
                onChange={handleInputChange}
              />
              <label htmlFor="terms">I agree to terms and conditions</label>
              <p className="error">{errors.terms}</p>
            </div>

            <div className="submissionContainer">
              <button type="reset">Reset</button>
              <button type="submit">Submit</button>
            </div>
          </form>
          {/* form data display */}
          {formData !== formInitialState ? (
            <div className="displayContainer">
              <p>Form data</p>
              <pre>
                {JSON.stringify(
                  { ...formData, resume: formData?.resume?.name },
                  null,
                  2,
                )}
              </pre>
            </div>
          ) : (
            <></>
          )}
        </div>
      </div>
    </>
  );
};
export default RegisterationForm;
