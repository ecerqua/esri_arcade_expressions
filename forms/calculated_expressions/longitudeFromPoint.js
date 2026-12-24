//-----------------------------------------------------------------
// This script converts projected coordinates to WGS84 longitude.
// ASSUMES Web Mercator projection as the input.
//-----------------------------------------------------------------

var geom = Geometry($feature); // Get the feature geometry.
var radius = 6378137.0; // Earths radius in meters.
Console(geom);

var x = geom.x; // Get the x-coordinate (Longitude).
Console(x)

// Convert to Longitude using the arc length formula.
var longitude = (x / radius) * (180 / PI);
Console(longitude)

longitude = Round(longitude, 6) // Round the longitude to 6 decimal degrees. 
Console(longitude)

return longitude // Return the longitude to the trigger field.