import { useState, useReducer, useMemo, useCallback } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import { favouritesReducer } from "../reducer/favouritesReducer";
import PhotoCard from "./PhotoCard";
import SearchBar from "./SearchBar";

const Gallery = () => {

  const { photos, loading, error } = useFetchPhotos();

  const savedFavs = JSON.parse(localStorage.getItem("favourites")) || [];

  const [favourites, dispatch] = useReducer(favouritesReducer, savedFavs);

  const [search, setSearch] = useState("");

  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);

  const filteredPhotos = useMemo(() => {

    return photos.filter(photo =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );

  }, [photos, search]);

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  if (error) {
    return <p className="text-center text-red-500">{error}</p>;
  }

  return (

    <div className="max-w-6xl mx-auto p-6">

      <SearchBar search={search} setSearch={handleSearch} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {filteredPhotos.map(photo => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            dispatch={dispatch}
            favourites={favourites}
          />
        ))}

      </div>

    </div>

  );

};

export default Gallery;