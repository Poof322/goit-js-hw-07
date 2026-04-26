const formElem = document.querySelector('.login-form');
formElem.addEventListener('submit', e => {
  e.preventDefault();
  const emailElem = formElem.elements.email.value.trim();
  const passElem = formElem.elements.password.value.trim();

  const values = {
    email: emailElem,
    password: passElem,
  };
  if (emailElem === '' || passElem === '') {
    return alert('All form fields must be filled in');
  }

  console.log(values);
  formElem.reset();
});
