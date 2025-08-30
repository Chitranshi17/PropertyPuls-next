const apiDomain = process.env.NEXT_PUBLIC_API_DOMAIN;

async function fetchProperties() {
  try {
    // Handle the case where the domain is no available yet
    if (!apiDomain) {
      return [];
    }

    const response = await fetch(`${apiDomain}/properties`);

    if (!response.ok) {
      throw new Error("Failed To Fetch Data");
    }

    return response.json();
  } catch (error) {
    console.log(error);
    return [];
  }
}

async function fetchProperty(id) {
  try {
    // Handle the case where the domain is no available yet
    if (!apiDomain) {
      return [];
    }

    const response = await fetch(`${apiDomain}/properties/${id}`);

    if (!response.ok) {
      throw new Error("Failed To Fetch Data");
    }

    return response.json();
  } catch (error) {
    console.log(error);
    return [];
  }
}

export { fetchProperties, fetchProperty };
