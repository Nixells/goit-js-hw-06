const refs = {
  form: document.querySelector(".login-form"),
};

refs.form.addEventListener("submit", getValues);

function getValues(event) {
  event.preventDefault();
  const email = refs.form.elements.email.value;
  const password = refs.form.elements.password.value;

  if (email === "" || password === "") {
    alert("Поля повинні бути заповненіполя повинні бути заповнені");
  } else {
    console.log(email);
    console.log(password);
    refs.form.reset();
  }
}

// COMPLETE
