import { useState } from "react";

function FormStatus() {
  const [pending, setPending] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPending(true);
    await new Promise((res) => setTimeout(res, 2000));
    setPending(false);
  };

  return (
    <>
      <h1>Form with Pending State (React 18)</h1>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="enter your name" />
        <br />
        <input type="password" placeholder="enter your password" />
        <br />
        <button disabled={pending}>
          {pending ? "Submitting..." : "Submit"}
        </button>
      </form>
    </>
  );
}

export default FormStatus;
