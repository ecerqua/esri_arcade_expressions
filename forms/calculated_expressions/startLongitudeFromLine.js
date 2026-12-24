//-----------------------------------------------------------------
// This script extracts the starting longitude from the path of a polyline array.
// ASSUMES Web Mercator projection as the input.
//-----------------------------------------------------------------

var geom = Geometry($feature); // Get the feature geometry.
var radius = 6378137.0; // Earths radius in meters.
Console(geom);

var inletCoordinates = geom["paths"][0][0] // Extract the first coordinate from the paths array. Swap last digit to -1 to get the last coordinate pair.
Console(inletCoordinates)

var x = inletCoordinates.x; // Get the x-coordinate (Longitude) of the inlet coordinates.
Console(x)

// Convert to Longitude using the arc length formula.
var longitude = (x / radius) * (180 / PI);
Console(longitude)

longitude = Round(longitude, 6) // Round the longitude to 6 decimal degrees. 
Console(longitude)

return longitude // Return the longitude to the trigger field.