//-----------------------------------------------------------------
// This script converts projected coordinates to WGS84 lat and long.
// ASSUMES Web Mercator projection as the input.
//-----------------------------------------------------------------

var geom = Geometry($feature); // Get the feature geometry.
var radius = 6378137.0; // Earths radius in meters.
Console(geom);

var y = geom.y; // Get the y-coordinate (Latitude).
Console(y)

// Convert to latitude using the inverse Gudermannian function.
var latitude = (2.0 * Atan(Exp(y / radius)) - (PI / 2.0)) * (180.0 / PI);
Console(latitude)

var latitude = Round(latitude, 6) // Round the latitude to 6 decimal degrees. 
Console(latitude)

return latitude // Return the latitude to the trigger field.