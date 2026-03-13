const PhotoCard = ({ photo, dispatch, favourites }) => {

  const isFav = favourites.some(p => p.id === photo.id);

  return (

    <div className="bg-white rounded-xl overflow-hidden shadow-md
                    transform transition duration-300
                    hover:scale-105 hover:shadow-2xl">

      <div className="overflow-hidden">

        <img
          src={`https://picsum.photos/id/${photo.id}/400/300`}
          alt={photo.author}
          className="w-full h-60 object-cover
                     transition duration-500
                     hover:scale-110"
        />

      </div>

      <div className="flex justify-between items-center p-4 text-gray-700">

        <p className="font-semibold text-sm">
          {photo.author}
        </p>

        <button
          onClick={() =>
            dispatch({
              type: "TOGGLE_FAV",
              payload: photo
            })
          }
          className="text-xl transform transition hover:scale-125"
        >
          {isFav ? "❤️" : "🤍"}
        </button>

      </div>

    </div>

  );
};

export default PhotoCard;