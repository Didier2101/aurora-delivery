// src/lib/utils/index.ts

// Image utils
export {
    processImageToWebP,
    uploadImageToSupabase,
    validateImageFile,
    handleRestaurantImageUpload
} from '../../utils/imageUtils';

// Slug utils
export {
    generateSlug,
    generateUniqueSlug,
    validateSlug,
    generateRestaurantSlug
} from '../../utils/slugUtils';

// Location utils
export {
    getCoordinatesFromAddress,
    getAddressSuggestions,
    getPlaceDetails,
    // getRestaurantLocation no existe, exportamos getCoordinatesFromAddress en su lugar
    type LocationCoordinates,
    type LocationSuggestions
} from '../../utils/locationUtils';

// Alias para getRestaurantLocation (usa getCoordinatesFromAddress)
export { getCoordinatesFromAddress as getRestaurantLocation } from '../../utils/locationUtils';