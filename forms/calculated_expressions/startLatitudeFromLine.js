//-----------------------------------------------------------------
// This script extracts the starting latitude from the path of a polyline array.
// ASSUMES Web Mercator projection as the input.
//-----------------------------------------------------------------

var geom = Geometry($feature); // Get the feature geometry.
var radius = 6378137.0; // Earths radius in meters.
Console(geom);

var inletCoordinates = geom["paths"][0][0] // Extract the first coordinate from the paths array. Swap last digit to -1 to get the last coordinate pair.
Console(inletCoordinates)

var y = inletCoordinates.y; // Get the y-coordinate (Latitude) of the inlet coordinates.
Console(y)

// Convert to latitude using the inverse Gudermannian function.
var latitude = (2.0 * Atan(Exp(y / radius)) - (PI / 2.0)) * (180.0 / PI);
Console(latitude)

latitude = Round(latitude, 6) // Round the latitude to 6 decimal degrees. 
Console(latitude)

return latitude // Return the latitude to the trigger field.
