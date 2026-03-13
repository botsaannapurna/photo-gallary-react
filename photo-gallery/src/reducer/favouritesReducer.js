export const favouritesReducer = (state, action) => {

  switch (action.type) {

    case "TOGGLE_FAV":

      const exists = state.find(photo => photo.id === action.payload.id);

      if (exists) {

        const updated = state.filter(photo => photo.id !== action.payload.id);
        localStorage.setItem("favourites", JSON.stringify(updated));
        return updated;

      } else {

        const updated = [...state, action.payload];
        localStorage.setItem("favourites", JSON.stringify(updated));
        return updated;

      }

    default:
      return state;
  }

};