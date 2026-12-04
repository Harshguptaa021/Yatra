window.YatraaAuth = (function () {
  const DEMO_USER = {
    name: 'Harsh Gupta',
    email: 'harsh.demo@yatraa.in',
    homeCity: 'Bhopal',
    favoriteStyle: 'Mountains & Heritage',
    isDemo: true
  };

  function loginDemo() {
    YatraaStorage.setSession(DEMO_USER);
    return DEMO_USER;
  }

  function signup(name, email, password, homeCity) {
    const users = YatraaStorage.getUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, error: 'An account with this email already exists in localStorage.' };
    }
    const newUser = {
      name: name.trim(),
      email: email.trim(),
      password, // Demo localStorage only
      homeCity: homeCity.trim() || 'Bhopal',
      favoriteStyle: 'Culture & Nature',
      isDemo: false
    };
    users.push(newUser);
    YatraaStorage.saveUsers(users);
    YatraaStorage.setSession({ name: newUser.name, email: newUser.email, homeCity: newUser.homeCity, favoriteStyle: newUser.favoriteStyle });
    return { ok: true, user: newUser };
  }

  function login(email, password) {
    if (email.toLowerCase() === DEMO_USER.email) {
      return { ok: true, user: loginDemo() };
    }
    const users = YatraaStorage.getUsers();
    const match = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!match) {
      return { ok: false, error: 'Invalid credentials. Try the one-click Demo Account or sign up first.' };
    }
    const session = { name: match.name, email: match.email, homeCity: match.homeCity, favoriteStyle: match.favoriteStyle };
    YatraaStorage.setSession(session);
    return { ok: true, user: session };
  }

  function logout() {
    YatraaStorage.setSession(null);
  }

  return {
    DEMO_USER,
    loginDemo,
    signup,
    login,
    logout
  };
})();
