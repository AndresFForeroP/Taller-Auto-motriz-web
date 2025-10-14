export async function getToken(email, password, rol) {
  if (!email || !password || !rol) {
    throw new Error('Email, contraseña y rol son requeridos');
  }

  try {
    const response = await fetch("http://localhost:5001/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email,
        password: password,
        rol: rol
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Error al iniciar sesión');
    }

    const token = data.token || data.accessToken || data.value;
    
    if (!token) {
      throw new Error('No se recibió token en la respuesta');
    }

    localStorage.setItem('token', token);
    localStorage.setItem('userId', data.id || data.userId || '');
    localStorage.setItem('userRole', rol);
    
    return {
      token: token,
      id: data.id || data.userId,
      rol: rol
    };

  } catch (error) {
    console.error('Error:', error.message);
    throw error;
  }
}