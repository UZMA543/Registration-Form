import React, { useReducer } from "react";
import { formReducer, initialState } from "../reducer/formReducer";
import StepIndicator from "./StepIndicator";

const RegistrationForm = () => {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const { step, values, isSubmitted } = state;

  const handleChange = (e) => {
    dispatch({
      type: "UPDATE_FIELD",
      field: e.target.name,
      value: e.target.value
    });
  };

  if (isSubmitted) {
    return (
      <div>
        <h2>Registration Successful!</h2>
        <button onClick={() => dispatch({ type: "RESET_FORM" })}>
          Register Again
        </button>
      </div>
    );
  }

  return (
    <div>
      <StepIndicator step={step} />

      {/* Step 1: Personal Details */}
      {step === 1 && (
        <>
          <input
            name="name"
            placeholder="Name"
            value={values.name}
            onChange={handleChange}
          />
          <input
            name="email"
            placeholder="Email"
            value={values.email}
            onChange={handleChange}
          />
          <button onClick={() => dispatch({ type: "NEXT_STEP" })}>
            Next
          </button>
        </>
      )}

      {/* Step 2: Account Details */}
      {step === 2 && (
        <>
          <input
            name="username"
            placeholder="Username"
            value={values.username}
            onChange={handleChange}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={values.password}
            onChange={handleChange}
          />
          <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Previous
          </button>
          <button onClick={() => dispatch({ type: "NEXT_STEP" })}>
            Next
          </button>
        </>
      )}

      {/* Step 3: Review & Submit */}
      {step === 3 && (
        <>
          <h3>Review Your Details</h3>
          <p>Name: {values.name}</p>
          <p>Email: {values.email}</p>
          <p>Username: {values.username}</p>
          <p>Password: {values.password}</p>
          <button onClick={() => dispatch({ type: "PREVIOUS_STEP" })}>
            Previous
          </button>
          <button onClick={() => dispatch({ type: "SUBMIT_FORM" })}>
            Submit
          </button>
        </>
      )}
    </div>
  );
};

export default RegistrationForm;




