import { useForm } from "react-hook-form";

function SignUpForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onBlur" 
  });

  const onSubmit = (data) => {
    console.log("წარმატებით გაიგზავნა:", data);
    alert("კომპანია წარმატებით დარეგისტრირდა!");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="signup-form" noValidate>
   
      <div className="input-group">
        <input
          type="text"
          placeholder="First Name"
          className={errors.firstName ? "input-error" : ""}
          {...register("firstName", { required: "First Name cannot be empty" })}
        />
        {errors.firstName && <div className="error-icon">!</div>}
        {errors.firstName && <p className="error-text">{errors.firstName.message}</p>}
      </div>

      <div className="input-group">
        <input
          type="text"
          placeholder="Last Name"
          className={errors.lastName ? "input-error" : ""}
          {...register("lastName", { required: "Last Name cannot be empty" })}
        />
        {errors.lastName && <div className="error-icon">!</div>}
        {errors.lastName && <p className="error-text">{errors.lastName.message}</p>}
      </div>

  
      <div className="input-group">
        <input
          type="email"
          placeholder="Email Address"
          className={errors.email ? "input-error" : ""}
          {...register("email", {
            required: "Email cannot be empty",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
              message: "Looks like this is not an email",
            },
          })}
        />
        {errors.email && <div className="error-icon">!</div>}
        {errors.email && <p className="error-text">{errors.email.message}</p>}
      </div>

      <div className="input-group">
        <input
          type="password"
          placeholder="Password"
          className={errors.password ? "input-error" : ""}
          {...register("password", {
            required: "Password cannot be empty",
            minLength: {
              value: 8,
              message: "Password must contain 8 or more characters",
            },
          })}
        />
        {errors.password && <div className="error-icon">!</div>}
        {errors.password && <p className="error-text">{errors.password.message}</p>}
      </div>

      <button type="submit" className="btn-submit">
        CLAIM YOUR FREE TRIAL
      </button>

   
      <p className="terms-text">
        By clicking the button, you are agreeing to our{" "}
        <a href="#terms">Terms and Services</a>
      </p>
    </form>
  );
}

export default SignUpForm;