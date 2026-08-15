const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;

async function loadCourses() {
    
    const res = await fetch(BACKEND_URI + "/users/me/subjects", {
        credentials: "include",
    });
    const data = await res.json();

    console.log(res.json());
    

    return data;
}

export default loadCourses;