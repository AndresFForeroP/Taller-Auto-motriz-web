const URL_API = "http://localhost:5001/api/";

const getToken = () => {
  return localStorage.getItem('token'); // nombre: 'token' (ajusta si usas otro)
};

const getHeaders = () => {
  const headers = new Headers({
    "Content-Type": "application/json"
  });
  const token = getToken();
  if (token) {
    headers.append("Authorization", `Bearer ${token}`);
  }
  return headers;
};

const GetJson = async (categoria) => {
  try {
    const respuesta = await fetch(`${URL_API}${categoria}`, {
      method: "GET",
      headers: getHeaders()
    });
    if (respuesta.status === 200) {
      return await respuesta.json();
    } else if (respuesta.status === 401) {
      console.log("No autorizado (401). Redirigir a login o pedir token.");
      // opcional: window.location = '/login.html';
      return null;
    } else if (respuesta.status === 404) {
      console.log(`${categoria} no existe`);
      return null;
    } else {
      console.log("Se presentó un error en la petición", respuesta.status);
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
};

const PostJson = async (datos, categoria) => {
  try {
    return await fetch(`${URL_API}${categoria}`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(datos)
    });
  } catch (error) {
    console.error("Error en la solicitud POST", error.message);
  }
};

const PatchJson = async (datos, categoria, id) => {
  try {
    return await fetch(`${URL_API}${categoria}/${id}`, {
      method: "PATCH",
      headers: getHeaders(),
      body: JSON.stringify(datos)
    });
  } catch (error) {
    console.error("Error en la solicitud PATCH", error.message);
  }
};

const DeleteJson = async (categoria, id) => {
  try {
    return await fetch(`${URL_API}${categoria}/${id}`, {
      method: "DELETE",
      headers: getHeaders()
    });
  } catch (error) {
    console.error("Error en la solicitud DELETE", error.message);
  }
};

export {
  GetJson,
  PostJson,
  PatchJson,
  DeleteJson
};