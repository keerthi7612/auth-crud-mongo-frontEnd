export const isValidEmail = (email) => {
  const regex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*\.[A-Za-z]{2,}$/;
  return regex.test(email);
};

export const isValidPhone = (phone) => {
  return /^\d{10}$/.test(phone);
};

export const isValidPassword = (password) => {
  return password.length >= 6;
};

export const isDuplicateUser = (email, phone, users) => {
  return users.some((u) => u.email === email || u.phone === phone);
};
